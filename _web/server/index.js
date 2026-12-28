import { createReadStream, promises as fs, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import path from 'node:path';
import * as os from 'node:os';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { randomUUID } from 'node:crypto';
import { WebSocketServer, WebSocket } from 'ws';
import {
  getContent,
  getContentFilePath,
  getContentMeta,
  initContentStore,
  mutateCollection,
  normalizeContent,
  saveContent
} from './content-store.js';
import {
  changePassword,
  clearSessionCookie,
  createSession,
  destroyOtherSessions,
  destroySession,
  getAudit,
  getSession,
  initAdminStore,
  isUsingDefaultPassword,
  isValidPassword,
  recordAudit,
  sessionCookie
} from './admin-auth.js';

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(SERVER_DIR, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const ADMIN_DIR = path.join(ROOT_DIR, 'admin');
const DATA_DIR = process.env.MAGNETO_DATA_DIR
  ? path.resolve(process.env.MAGNETO_DATA_DIR)
  : path.join(SERVER_DIR, 'data');
const HISTORY_FILE = path.join(DATA_DIR, 'chat-history.json');

const DEFAULT_HOST = process.env.HOST || '127.0.0.1';
const DEFAULT_PORT = Number(process.env.PORT || 8787);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const MAX_HISTORY = 100;
const MAX_MESSAGE_LENGTH = 240;
const MAX_NAME_LENGTH = 24;
const RATE_WINDOW_MS = 10_000;
const RATE_LIMIT = 6;
const PALETTE = ['#7c8bff', '#27e0ff', '#b388ff', '#6df0c8', '#ff8a5c', '#ff79b0'];
const execFileAsync = promisify(execFile);
const APP_VERSION = (() => {
  try {
    return JSON.parse(readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8')).version || '0.0.0';
  } catch {
    return '0.0.0';
  }
})();

let activePort = DEFAULT_PORT;
let activeHost = DEFAULT_HOST;
let activeDesktop = process.env.MAGNETO_DESKTOP === '1';
let activeAppVersion = process.env.MAGNETO_APP_VERSION || APP_VERSION;
let serverOptions = {};
let httpServer = null;
let wss = null;
let metricTimer = null;
let heartbeatTimer = null;
let serverStarted = false;

let history = [];
let writeQueue = Promise.resolve();
const peers = new Map();
const previewDrafts = new Map();
const PREVIEW_TTL_MS = 15 * 60 * 1000;
const METRIC_HISTORY_LIMIT = 360;
const CPU_COUNT = Math.max(1, os.cpus().length);
const TOTAL_MEMORY = os.totalmem();
const metricHistory = [];
let previousCpuUsage = process.cpuUsage();
let previousCpuAt = process.hrtime.bigint();

function collectMetrics() {
  const now = Date.now();
  const currentCpuUsage = process.cpuUsage();
  const currentCpuAt = process.hrtime.bigint();
  const elapsedMicros = Math.max(1, Number(currentCpuAt - previousCpuAt) / 1000);
  const cpuMicros = (currentCpuUsage.user - previousCpuUsage.user) + (currentCpuUsage.system - previousCpuUsage.system);
  const cpu = Math.min(100, Math.max(0, (cpuMicros / (elapsedMicros * CPU_COUNT)) * 100));
  const memoryUsage = process.memoryUsage();
  const freeMemory = os.freemem();
  const memory = Math.min(100, Math.max(0, ((TOTAL_MEMORY - freeMemory) / TOTAL_MEMORY) * 100));
  const heap = memoryUsage.heapTotal ? Math.min(100, (memoryUsage.heapUsed / memoryUsage.heapTotal) * 100) : 0;
  const rss = Math.min(100, (memoryUsage.rss / TOTAL_MEMORY) * 100);
  const pressure = Math.max(cpu, memory);
  const sample = {
    timestamp: new Date(now).toISOString(),
    cpu: Number(cpu.toFixed(2)),
    memory: Number(memory.toFixed(2)),
    heap: Number(heap.toFixed(2)),
    rss: Number(rss.toFixed(2)),
    pressure: Number(pressure.toFixed(2)),
    online: peers.size
  };
  previousCpuUsage = currentCpuUsage;
  previousCpuAt = currentCpuAt;
  metricHistory.push(sample);
  if (metricHistory.length > METRIC_HISTORY_LIMIT) metricHistory.splice(0, metricHistory.length - METRIC_HISTORY_LIMIT);
  return sample;
}

// The metrics sampler is started inside startMagnetoServer() so importing this
// module (for example from Electron) has no side effects.

function createPreviewDraft(value) {
  const token = randomUUID();
  previewDrafts.set(token, { content: normalizeContent(value), expiresAt: Date.now() + PREVIEW_TTL_MS });
  setTimeout(() => previewDrafts.delete(token), PREVIEW_TTL_MS + 1000).unref?.();
  return token;
}

function getPreviewDraft(token) {
  const draft = previewDrafts.get(token);
  if (!draft || draft.expiresAt <= Date.now()) {
    previewDrafts.delete(token);
    return null;
  }
  return draft.content;
}

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function limitText(value, maxLength) {
  return Array.from(String(value ?? ''))
    .slice(0, maxLength)
    .join('');
}

function cleanText(value, maxLength) {
  return limitText(value, maxLength)
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanName(value) {
  return cleanText(value, MAX_NAME_LENGTH).replace(/^guest[-_ ]*/i, 'Guest-');
}

function pickColor(value, fallbackIndex = 0) {
  return /^#[0-9a-f]{6}$/i.test(String(value || ''))
    ? String(value).toLowerCase()
    : PALETTE[fallbackIndex % PALETTE.length];
}

function normalizeMessage(value, fallbackIndex = 0) {
  if (!value || typeof value !== 'object') return null;
  const text = cleanText(value.text, MAX_MESSAGE_LENGTH);
  if (!text) return null;
  const timestamp = new Date(value.timestamp || Date.now());
  return {
    id: cleanText(value.id, 80) || randomUUID(),
    clientId: cleanText(value.clientId, 80),
    name: cleanName(value.name) || 'Visitor',
    color: pickColor(value.color, fallbackIndex),
    text,
    timestamp: Number.isNaN(timestamp.getTime()) ? new Date().toISOString() : timestamp.toISOString()
  };
}

async function loadHistory() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(HISTORY_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    history = Array.isArray(parsed)
      ? parsed.map((item, index) => normalizeMessage(item, index)).filter(Boolean).slice(-MAX_HISTORY)
      : [];
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn('[chat] history load skipped:', error.message);
    history = [];
  }
}

function persistHistory() {
  const snapshot = JSON.stringify(history, null, 2);
  writeQueue = writeQueue
    .catch(() => {})
    .then(() => fs.writeFile(HISTORY_FILE, snapshot, 'utf8'))
    .catch(error => console.error('[chat] history save failed:', error.message));
  return writeQueue;
}

function setCors(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGIN === '*' || !origin || origin === ALLOWED_ORIGIN) {
    res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN === '*' ? '*' : origin || ALLOWED_ORIGIN);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(req, res, statusCode, payload) {
  setCors(req, res);
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
    'Content-Type': 'application/json; charset=utf-8'
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 2 * 1024 * 1024) {
  let raw = '';
  for await (const chunk of req) {
    raw += chunk.toString();
    if (Buffer.byteLength(raw) > maxBytes) throw new Error('Request body too large');
  }
  if (!raw.trim()) return {};
  return JSON.parse(raw);
}

function getClientIp(req) {
  const remote = String(req.socket.remoteAddress || '').replace(/^::ffff:/, '');
  const trustedProxy = remote === '127.0.0.1' || remote === '::1';
  const forwarded = process.env.TRUST_PROXY === 'true' && trustedProxy ? req.headers['x-forwarded-for'] : '';
  return String(forwarded || remote || 'unknown').split(',')[0].trim().replace(/^::ffff:/, '');
}

async function findProjectProcessIds() {
  const projectPorts = new Set([activePort, 3000]);
  const targets = new Set([process.pid]);
  if (process.platform !== 'win32') return targets;
  try {
    const listeners = new Map();
    const { stdout: netstat } = await execFileAsync('netstat.exe', ['-ano', '-p', 'tcp'], { windowsHide: true });
    netstat.split(/\r?\n/).forEach(line => {
      const parts = line.trim().split(/\s+/);
      if (parts.length < 5 || parts[3] !== 'LISTENING') return;
      const local = parts[1] || '';
      const port = Number(local.slice(local.lastIndexOf(':') + 1).replace(/[^0-9]/g, ''));
      const pid = Number(parts.at(-1));
      if (projectPorts.has(port) && Number.isInteger(pid) && pid > 0) listeners.set(pid, port);
    });

    const script = 'Get-CimInstance Win32_Process | Select-Object ProcessId,ParentProcessId,Name,CommandLine,ExecutablePath | ConvertTo-Json -Compress';
    const { stdout: processJson } = await execFileAsync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { windowsHide: true, maxBuffer: 8 * 1024 * 1024 });
    const listed = JSON.parse(processJson || '[]');
    const processes = new Map((Array.isArray(listed) ? listed : [listed]).map(item => [Number(item.ProcessId), item]));
    const root = ROOT_DIR.toLowerCase();
    for (const [pid, port] of listeners) {
      const item = processes.get(pid);
      const command = `${item?.CommandLine || ''} ${item?.ExecutablePath || ''}`.toLowerCase().replaceAll('\\\\', '/');
      if (pid === process.pid || port === activePort || command.includes(root.replaceAll('\\\\', '/'))) targets.add(pid);
    }
    for (const initialPid of [...targets]) {
      let currentPid = initialPid;
      for (let depth = 0; depth < 8; depth += 1) {
        const current = processes.get(currentPid);
        const parentPid = Number(current?.ParentProcessId);
        const parent = processes.get(parentPid);
        if (!parent || !parentPid || parentPid === currentPid) break;
        const name = String(parent.Name || '').toLowerCase();
        if (!['cmd.exe', 'node.exe', 'npm.cmd', 'npm.exe'].includes(name)) break;
        targets.add(parentPid);
        currentPid = parentPid;
        if (name === 'cmd.exe') break;
      }
    }
  } catch (error) {
    console.warn('[shutdown] process discovery fallback:', error.message);
  }
  return targets;
}

async function shutdownProjectProcesses() {
  const targets = await findProjectProcessIds();
  if (process.platform === 'win32') {
    const ordered = [...targets].sort((a, b) => Number(a === process.pid) - Number(b === process.pid));
    for (const pid of ordered) {
      try { await execFileAsync('taskkill.exe', ['/PID', String(pid), '/T', '/F'], { windowsHide: true }); } catch (_) {}
    }
  }
  setTimeout(() => process.exit(0), 250);
}

function maskIp(ip) {
  const value = String(ip || 'unknown');
  if (value.includes('.')) {
    const parts = value.split('.');
    return parts.length === 4 ? `${parts.slice(0, 3).join('.')}.x` : 'masked';
  }
  if (value.includes(':')) return `${value.split(':').slice(0, 4).join(':')}:…/64`;
  return 'unknown';
}

function classifyAddress(ip) {
  const value = String(ip || '');
  if (value === '127.0.0.1' || value === '::1') return { scope: 'loopback', location: 'Local machine' };
  if (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(value) || value.startsWith('fc') || value.startsWith('fd')) {
    return { scope: 'private', location: 'Private network' };
  }
  if (value.startsWith('169.254.') || value.startsWith('fe80:')) return { scope: 'link-local', location: 'Link-local network' };
  return { scope: 'public', location: 'Public network · location not resolved' };
}

function adminVisitorSnapshot() {
  return [...peers.values()].map(peer => {
    const address = classifyAddress(peer.ip);
    return {
      id: peer.clientId,
      name: peer.name,
      ip: maskIp(peer.ip),
      scope: address.scope,
      location: address.location,
      connectedAt: peer.connectedAt,
      lastSeen: peer.lastSeen,
      pagePath: peer.pagePath || '/',
      userAgent: peer.userAgent
    };
  });
}

function requireAdmin(req, res) {
  const session = getSession(req);
  if (!session) {
    sendJson(req, res, 401, { ok: false, error: 'Admin authentication required' });
    return null;
  }
  return session;
}

function sendSocket(ws, payload) {
  if (ws.readyState !== WebSocket.OPEN) return;
  try {
    ws.send(JSON.stringify(payload));
  } catch (error) {
    console.warn('[chat] send failed:', error.message);
  }
}

function broadcast(payload) {
  const data = JSON.stringify(payload);
  for (const peer of peers.values()) {
    if (peer.ws.readyState !== WebSocket.OPEN) continue;
    try {
      peer.ws.send(data);
    } catch (error) {
      console.warn('[chat] broadcast failed:', error.message);
    }
  }
}

function broadcastPresence() {
  broadcast({ type: 'presence:update', online: peers.size });
}

function defaultName() {
  return `Guest-${Math.floor(1000 + Math.random() * 9000)}`;
}

function createPeer(ws, req) {
  const index = peers.size;
  return {
    ws,
    clientId: randomUUID(),
    name: defaultName(),
    color: PALETTE[index % PALETTE.length],
    ip: getClientIp(req),
    userAgent: String(req.headers['user-agent'] || 'Unknown browser').slice(0, 240),
    connectedAt: new Date().toISOString(),
    lastSeen: new Date().toISOString(),
    pagePath: '/',
    joined: false,
    isAlive: true,
    messageTimes: []
  };
}

function sendError(peer, code, message, extra = {}) {
  sendSocket(peer.ws, { type: 'error', code, message, ...extra });
}

function joinPeer(peer, payload) {
  const requestedName = cleanName(payload?.name);
  if (requestedName) peer.name = requestedName;
  const requestedPath = cleanText(payload?.path, 200);
  if (requestedPath.startsWith('/')) peer.pagePath = requestedPath;
  peer.joined = true;
  sendSocket(peer.ws, {
    type: 'welcome',
    clientId: peer.clientId,
    name: peer.name,
    color: peer.color,
    maxMessageLength: MAX_MESSAGE_LENGTH
  });
  sendSocket(peer.ws, { type: 'history', messages: history, online: peers.size });
  broadcastPresence();
}

function handleChatMessage(peer, payload) {
  if (!peer.joined) {
    sendError(peer, 'NOT_JOINED', 'Join the room before sending a message.');
    return;
  }

  const text = cleanText(payload?.text, MAX_MESSAGE_LENGTH);
  if (!text) {
    sendError(peer, 'EMPTY_MESSAGE', 'Message cannot be empty.');
    return;
  }

  const now = Date.now();
  peer.messageTimes = peer.messageTimes.filter(timestamp => now - timestamp < RATE_WINDOW_MS);
  if (peer.messageTimes.length >= RATE_LIMIT) {
    const retryAfter = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - peer.messageTimes[0])) / 1000));
    sendError(peer, 'RATE_LIMIT', `Please wait ${retryAfter}s before sending again.`, { retryAfter });
    return;
  }
  peer.messageTimes.push(now);

  const message = {
    id: randomUUID(),
    clientId: peer.clientId,
    name: peer.name,
    color: peer.color,
    text,
    timestamp: new Date(now).toISOString()
  };
  history = [...history, message].slice(-MAX_HISTORY);
  persistHistory();
  broadcast({ type: 'message:new', message });
}

function handleSocketPayload(peer, raw) {
  peer.lastSeen = new Date().toISOString();
  let payload;
  try {
    payload = JSON.parse(raw.toString());
  } catch {
    sendError(peer, 'INVALID_JSON', 'Invalid message format.');
    return;
  }

  if (!payload || typeof payload.type !== 'string') {
    sendError(peer, 'INVALID_EVENT', 'Message type is required.');
    return;
  }

  if (payload.type === 'join') {
    joinPeer(peer, payload);
    return;
  }
  if (payload.type === 'message') {
    handleChatMessage(peer, payload);
    return;
  }
  if (payload.type === 'ping') {
    sendSocket(peer.ws, { type: 'pong', timestamp: new Date().toISOString() });
    return;
  }
  sendError(peer, 'UNKNOWN_EVENT', 'Unsupported message type.');
}

function handleUpgrade(req, socket, head) {
  let pathname;
  try {
    pathname = new URL(req.url || '/', 'http://localhost').pathname;
  } catch {
    socket.destroy();
    return;
  }
  if (pathname !== '/ws/chat') {
    socket.destroy();
    return;
  }

  wss.handleUpgrade(req, socket, head, ws => {
    wss.emit('connection', ws, req);
  });
}

async function serveAdminStatic(req, res, pathname) {
  if (!['GET', 'HEAD'].includes(req.method)) return false;
  const relative = pathname === '/admin' || pathname === '/admin/' ? 'index.html' : pathname.replace(/^\/admin\//, '');
  let decoded;
  try { decoded = decodeURIComponent(relative); } catch { return false; }
  const filePath = path.resolve(ADMIN_DIR, decoded);
  const safeRoot = ADMIN_DIR.endsWith(path.sep) ? ADMIN_DIR : `${ADMIN_DIR}${path.sep}`;
  if (!filePath.startsWith(safeRoot)) return false;
  let stat;
  try { stat = await fs.stat(filePath); } catch { return false; }
  if (!stat.isFile()) return false;
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Cache-Control': 'no-cache',
    'Content-Length': stat.size,
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
  });
  if (req.method === 'HEAD') res.end();
  else createReadStream(filePath).pipe(res);
  return true;
}

async function serveStatic(req, res, pathname) {
  if (!['GET', 'HEAD'].includes(req.method)) return false;

  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return false;
  }
  if (decoded === '/') decoded = '/index.html';
  const requestedPath = decoded;
  const filePath = path.resolve(DIST_DIR, `.${requestedPath}`);
  const safeRoot = DIST_DIR.endsWith(path.sep) ? DIST_DIR : `${DIST_DIR}${path.sep}`;
  if (filePath !== DIST_DIR && !filePath.startsWith(safeRoot)) return false;

  let stat;
  try {
    stat = await fs.stat(filePath);
  } catch {
    if (path.extname(requestedPath)) return false;
    try {
      stat = await fs.stat(path.join(DIST_DIR, 'index.html'));
      decoded = '/index.html';
    } catch {
      return false;
    }
  }
  if (!stat.isFile()) return false;

  const ext = path.extname(decoded).toLowerCase();
  res.writeHead(200, {
    'Cache-Control': decoded.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    'Content-Length': stat.size,
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
  });
  if (req.method === 'HEAD') {
    res.end();
  } else {
    createReadStream(decoded === '/index.html' && requestedPath !== '/index.html' ? path.join(DIST_DIR, 'index.html') : filePath).pipe(res);
  }
  return true;
}

async function handleAdminApi(req, res, url) {
  if (url.pathname === '/api/admin/login') {
    if (req.method !== 'POST') { sendJson(req, res, 405, { ok: false, error: 'Method not allowed' }); return true; }
    const body = await readJsonBody(req, 32 * 1024);
    if (!isValidPassword(body.password)) {
      await recordAudit({ action: 'login.failed', target: 'admin', detail: `ip=${maskIp(getClientIp(req))}` });
      sendJson(req, res, 401, { ok: false, error: 'Invalid admin password' });
      return true;
    }
    const token = createSession(getClientIp(req), req.headers['user-agent']);
    res.setHeader('Set-Cookie', sessionCookie(token));
    await recordAudit({ action: 'login.success', target: 'admin', detail: `ip=${maskIp(getClientIp(req))}` });
    sendJson(req, res, 200, { ok: true, defaultPassword: isUsingDefaultPassword() });
    return true;
  }

  if (url.pathname === '/api/admin/logout') {
    if (req.method === 'POST') await recordAudit({ action: 'logout', target: 'admin' });
    destroySession(req);
    res.setHeader('Set-Cookie', clearSessionCookie());
    sendJson(req, res, 200, { ok: true });
    return true;
  }

  if (!url.pathname.startsWith('/api/admin/')) return false;
  const session = requireAdmin(req, res);
  if (!session) return true;

  if (url.pathname === '/api/admin/me') {
    sendJson(req, res, 200, {
      ok: true,
      user: { role: 'admin', createdAt: session.createdAt, defaultPassword: isUsingDefaultPassword() }
    });
    return true;
  }
  if (url.pathname === '/api/admin/health') {
    const desktop = activeDesktop || process.env.MAGNETO_DESKTOP === '1';
    sendJson(req, res, 200, {
      ok: true,
      desktop,
      appVersion: activeAppVersion,
      platform: process.platform,
      node: process.version,
      dataDir: DATA_DIR,
      online: peers.size,
      contentRevision: getContentMeta().revision,
      contentFile: getContentFilePath(),
      defaultPassword: isUsingDefaultPassword()
    });
    return true;
  }
  if (url.pathname === '/api/admin/system' && req.method === 'GET') {
    const desktop = activeDesktop || process.env.MAGNETO_DESKTOP === '1';
    sendJson(req, res, 200, {
      ok: true,
      desktop,
      appVersion: activeAppVersion,
      platform: process.platform,
      node: process.version,
      dataDir: DATA_DIR,
      contentFile: getContentFilePath(),
      contentRevision: getContentMeta().revision,
      online: peers.size,
      defaultPassword: isUsingDefaultPassword()
    });
    return true;
  }
  if (url.pathname === '/api/admin/chat') {
    if (req.method === 'GET') {
      sendJson(req, res, 200, {
        ok: true,
        messages: [...history],
        online: peers.size,
        limits: { maxHistory: MAX_HISTORY, maxMessageLength: MAX_MESSAGE_LENGTH }
      });
      return true;
    }
    if (req.method === 'DELETE') {
      const cleared = history.length;
      history = [];
      await persistHistory();
      await recordAudit({ action: 'chat.clear', target: 'chat-history', detail: `cleared=${cleared}` });
      broadcast({ type: 'chat:sync', messages: history, online: peers.size });
      sendJson(req, res, 200, { ok: true, cleared, messages: [] });
      return true;
    }
    sendJson(req, res, 405, { ok: false, error: 'Method not allowed' });
    return true;
  }
  const chatDeleteMatch = url.pathname.match(/^\/api\/admin\/chat\/([^/]+)$/);
  if (chatDeleteMatch) {
    if (req.method !== 'DELETE') {
      sendJson(req, res, 405, { ok: false, error: 'Method not allowed' });
      return true;
    }
    let id;
    try { id = decodeURIComponent(chatDeleteMatch[1]); } catch { id = chatDeleteMatch[1]; }
    const index = history.findIndex(message => message.id === id);
    if (index < 0) {
      sendJson(req, res, 404, { ok: false, deleted: false, error: 'Chat message not found' });
      return true;
    }
    const [removed] = history.splice(index, 1);
    await persistHistory();
    await recordAudit({
      action: 'chat.delete',
      target: `chat/${id}`,
      detail: `name=${removed?.name || 'unknown'} length=${String(removed?.text || '').length}`
    });
    broadcast({ type: 'chat:sync', messages: history, online: peers.size });
    sendJson(req, res, 200, { ok: true, deleted: true, id, messages: history });
    return true;
  }
  if (url.pathname === '/api/admin/password' && req.method === 'POST') {
    const body = await readJsonBody(req, 32 * 1024);
    if (String(body.newPassword || '') !== String(body.confirmPassword || '')) {
      sendJson(req, res, 400, { ok: false, error: 'New password confirmation does not match' });
      return true;
    }
    try {
      await changePassword(body.currentPassword, body.newPassword);
      destroyOtherSessions(session.token);
      await recordAudit({ action: 'password.change', target: 'admin' });
      sendJson(req, res, 200, { ok: true, defaultPassword: false });
    } catch (error) {
      sendJson(req, res, 400, { ok: false, error: error.message });
    }
    return true;
  }
  if (url.pathname === '/api/admin/preview' && req.method === 'POST') {
    const body = await readJsonBody(req);
    const token = createPreviewDraft(body.content || body);
    await recordAudit({ action: 'content.preview', target: 'draft', detail: 'in-memory preview created' });
    sendJson(req, res, 200, { ok: true, token, expiresInMs: PREVIEW_TTL_MS });
    return true;
  }
  if (url.pathname === '/api/admin/content') {
    if (req.method === 'GET') {
      sendJson(req, res, 200, { ok: true, content: getContent(), meta: getContentMeta() });
      return true;
    }
    if (req.method === 'PUT') {
      const body = await readJsonBody(req);
      const saved = await saveContent(body.content || body);
      await recordAudit({ action: 'content.save', target: 'site-content', detail: `revision=${saved.meta.revision}` });
      sendJson(req, res, 200, { ok: true, ...saved });
      return true;
    }
    sendJson(req, res, 405, { ok: false, error: 'Method not allowed' });
    return true;
  }

  const collectionMatch = url.pathname.match(/^\/api\/admin\/content\/(projects|portfolio|navLinks|socials)(?:\/([^/]+))?$/);
  if (collectionMatch) {
    const collection = collectionMatch[1];
    const id = collectionMatch[2] ? decodeURIComponent(collectionMatch[2]) : null;
    const body = req.method === 'DELETE' ? {} : await readJsonBody(req);
    const action = req.method === 'POST' ? 'create' : req.method === 'PUT' ? 'update' : req.method === 'DELETE' ? 'delete' : '';
    if (!action || (action !== 'create' && !id)) {
      sendJson(req, res, 405, { ok: false, error: 'Method not allowed' });
      return true;
    }
    const saved = await mutateCollection(collection, action, id, body);
    await recordAudit({ action: `content.${action}`, target: `${collection}/${id || saved.content[collection].at(-1)?.id || ''}` });
    sendJson(req, res, 200, { ok: true, ...saved });
    return true;
  }

  if (url.pathname === '/api/admin/visitors' && req.method === 'GET') {
    sendJson(req, res, 200, { ok: true, online: peers.size, visitors: adminVisitorSnapshot() });
    return true;
  }
  if (url.pathname === '/api/admin/metrics' && req.method === 'GET') {
    const current = metricHistory.at(-1) || collectMetrics();
    sendJson(req, res, 200, {
      ok: true,
      intervalMs: 500,
      server: {
        platform: process.platform,
        node: process.version,
        cores: CPU_COUNT,
        totalMemory: TOTAL_MEMORY,
        uptime: process.uptime(),
        current
      },
      history: metricHistory.slice(-METRIC_HISTORY_LIMIT)
    });
    return true;
  }
  if (url.pathname === '/api/admin/shutdown' && req.method === 'POST') {
    const body = await readJsonBody(req, 16 * 1024);
    if (body.confirmPhrase !== 'EXIT MAGNETO') {
      sendJson(req, res, 400, { ok: false, error: 'Shutdown confirmation phrase is required' });
      return true;
    }
    await recordAudit({ action: 'project.shutdown', target: 'project-processes', detail: 'requested by admin' });
    sendJson(req, res, 200, { ok: true, message: 'Project shutdown scheduled' });
    setTimeout(() => {
      try {
        if (typeof serverOptions.onShutdownRequest === 'function') {
          Promise.resolve(serverOptions.onShutdownRequest()).catch(error => console.error('[shutdown] callback failed:', error));
          return;
        }
        if (activeDesktop || process.env.MAGNETO_DESKTOP === '1') {
          closeMagnetoServer()
            .catch(error => console.error('[shutdown] desktop stop failed:', error))
            .finally(() => process.exit(0));
          return;
        }
        shutdownProjectProcesses().catch(error => console.error('[shutdown] failed:', error));
      } catch (error) {
        console.error('[shutdown] request failed:', error);
      }
    }, 250);
    return true;
  }
  if (url.pathname === '/api/admin/audit' && req.method === 'GET') {
    sendJson(req, res, 200, { ok: true, entries: getAudit(url.searchParams.get('limit') || 50) });
    return true;
  }

  sendJson(req, res, 404, { ok: false, error: 'Admin endpoint not found' });
  return true;
}

function createHttpServer() {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://localhost');
      if (req.method === 'OPTIONS') {
        setCors(req, res);
        res.writeHead(204);
        res.end();
        return;
      }

      if (await handleAdminApi(req, res, url)) return;

      if (url.pathname === '/api/health') {
        sendJson(req, res, 200, {
          ok: true,
          service: 'magneto-chat',
          online: peers.size,
          messages: history.length,
          contentRevision: getContentMeta().revision,
          desktop: activeDesktop || process.env.MAGNETO_DESKTOP === '1',
          appVersion: activeAppVersion,
          timestamp: new Date().toISOString()
        });
        return;
      }
      if (url.pathname === '/api/site') {
        sendJson(req, res, 200, getContent());
        return;
      }
      if (url.pathname === '/api/chat/history') {
        sendJson(req, res, 200, { messages: history, online: peers.size });
        return;
      }
      const previewMatch = url.pathname.match(/^\/api\/preview\/([a-f0-9-]+)$/i);
      if (previewMatch) {
        const draft = getPreviewDraft(previewMatch[1]);
        if (!draft) { sendJson(req, res, 404, { ok: false, error: 'Preview expired' }); return; }
        sendJson(req, res, 200, draft);
        return;
      }
      if (url.pathname.startsWith('/api/')) {
        sendJson(req, res, 404, { ok: false, error: 'Not found' });
        return;
      }

      if (await serveAdminStatic(req, res, url.pathname)) return;
      if (await serveStatic(req, res, url.pathname)) return;
      sendJson(req, res, 404, { ok: false, error: 'Not found' });
    } catch (error) {
      console.error('[http] request failed:', error);
      if (!res.headersSent) sendJson(req, res, 500, { ok: false, error: 'Internal server error' });
      else res.end();
    }
  });
}

function attachChatSocket(server) {
  wss = new WebSocketServer({ noServer: true, maxPayload: 32 * 1024 });

  wss.on('connection', (ws, req) => {
    const peer = createPeer(ws, req);
    peers.set(peer.clientId, peer);

    const joinTimeout = setTimeout(() => {
      if (!peer.joined) ws.close(1008, 'Join timeout');
    }, 5000);

    ws.on('pong', () => {
      peer.isAlive = true;
      peer.lastSeen = new Date().toISOString();
    });
    ws.on('message', raw => handleSocketPayload(peer, raw));
    ws.on('error', error => console.warn('[chat] client error:', error.message));
    ws.on('close', () => {
      clearTimeout(joinTimeout);
      peers.delete(peer.clientId);
      broadcastPresence();
    });
  });

  server.on('upgrade', handleUpgrade);
}

export async function closeMagnetoServer() {
  if (heartbeatTimer) {
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
  if (metricTimer) {
    clearInterval(metricTimer);
    metricTimer = null;
  }
  for (const peer of peers.values()) {
    try { peer.ws.terminate(); } catch (_) {}
  }
  peers.clear();

  const currentWss = wss;
  wss = null;
  if (currentWss) {
    await new Promise(resolve => {
      try { currentWss.close(() => resolve()); } catch (_) { resolve(); }
    });
  }

  const currentServer = httpServer;
  httpServer = null;
  if (currentServer) {
    await new Promise(resolve => {
      try {
        currentServer.close(() => resolve());
        currentServer.closeAllConnections?.();
      } catch (_) {
        resolve();
      }
    });
  }

  await writeQueue.catch(() => {});
  serverStarted = false;
}

export async function startMagnetoServer(options = {}) {
  if (serverStarted) throw new Error('MAGNETO server is already running');
  serverOptions = { ...options };
  activeHost = options.host || process.env.HOST || DEFAULT_HOST;
  activePort = options.port !== undefined ? Number(options.port) : Number(process.env.PORT || DEFAULT_PORT);
  if (!Number.isInteger(activePort) || activePort < 0 || activePort > 65535) {
    throw new Error(`Invalid server port: ${activePort}`);
  }
  activeDesktop = options.desktop ?? process.env.MAGNETO_DESKTOP === '1';
  activeAppVersion = options.appVersion || process.env.MAGNETO_APP_VERSION || APP_VERSION;

  await Promise.all([loadHistory(), initContentStore(), initAdminStore()]);

  const server = createHttpServer();
  httpServer = server;
  attachChatSocket(server);

  metricTimer = setInterval(collectMetrics, 500);
  metricTimer.unref?.();
  collectMetrics();

  heartbeatTimer = setInterval(() => {
    for (const peer of peers.values()) {
      if (!peer.isAlive) {
        peer.ws.terminate();
        continue;
      }
      peer.isAlive = false;
      peer.ws.ping();
    }
  }, 30_000);
  heartbeatTimer.unref?.();

  try {
    await new Promise((resolve, reject) => {
      const onError = error => {
        server.off('listening', onListening);
        reject(error);
      };
      const onListening = () => {
        server.off('error', onError);
        resolve();
      };
      server.once('error', onError);
      server.once('listening', onListening);
      server.listen(activePort, activeHost);
    });
  } catch (error) {
    if (heartbeatTimer) { clearInterval(heartbeatTimer); heartbeatTimer = null; }
    if (metricTimer) { clearInterval(metricTimer); metricTimer = null; }
    const failedWss = wss;
    wss = null;
    if (failedWss) { try { failedWss.close(); } catch (_) {} }
    httpServer = null;
    try { server.close(); } catch (_) {}
    throw error;
  }

  const address = server.address();
  if (address && typeof address === 'object') activePort = address.port;
  serverStarted = true;

  const clientHost = activeHost === '0.0.0.0' || activeHost === '::' ? '127.0.0.1' : activeHost;
  const url = `http://${clientHost}:${activePort}`;
  console.log(`[server] MAGNETO backend listening at ${url}`);
  console.log(`[server] WebSocket endpoint: ws://${clientHost}:${activePort}/ws/chat`);
  console.log(`[server] Chat history: ${HISTORY_FILE}`);
  console.log(`[server] Content store: ${getContentFilePath()}`);
  console.log(`[server] Admin panel: ${url}/admin/`);
  if (activeDesktop) console.log('[server] Desktop mode enabled');
  if (isUsingDefaultPassword()) console.warn('[admin] Login disabled. Set ADMIN_PASSWORD and restart to enable the admin panel.');

  return {
    port: activePort,
    host: activeHost,
    url,
    desktop: activeDesktop,
    close: closeMagnetoServer,
    httpServer: server
  };
}

function isCliEntry() {
  if (!process.argv[1]) return false;
  try {
    const entry = path.resolve(process.argv[1]);
    const self = fileURLToPath(import.meta.url);
    return process.platform === 'win32'
      ? entry.toLowerCase() === self.toLowerCase()
      : entry === self;
  } catch {
    return false;
  }
}

if (isCliEntry()) {
  startMagnetoServer()
    .then(handle => {
      let stopping = false;
      const stop = async signal => {
        if (stopping) return;
        stopping = true;
        console.log(`\n[server] ${signal} received, shutting down...`);
        try {
          await handle.close();
        } finally {
          process.exit(0);
        }
      };
      process.once('SIGINT', () => { stop('SIGINT'); });
      process.once('SIGTERM', () => { stop('SIGTERM'); });
    })
    .catch(error => {
      console.error('[server] failed to start:', error);
      process.exitCode = 1;
    });
}
