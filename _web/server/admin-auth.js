import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.MAGNETO_DATA_DIR
  ? path.resolve(process.env.MAGNETO_DATA_DIR)
  : path.join(SERVER_DIR, 'data');
const AUDIT_FILE = path.join(DATA_DIR, 'admin-audit.json');
const PASSWORD_FILE = path.join(DATA_DIR, 'admin-password.json');
const SESSION_COOKIE = 'magneto_admin_session';
const SESSION_TTL = 8 * 60 * 60 * 1000;
const sessions = new Map();
let storedPassword = null;
let audit = [];
let auditQueue = Promise.resolve();

function purgeSessions() {
  const now = Date.now();
  for (const [token, session] of sessions) {
    if (now - session.lastSeen > SESSION_TTL) sessions.delete(token);
  }
}

function parseCookies(header = '') {
  return Object.fromEntries(header.split(';').map(part => part.trim().split('='))
    .filter(([key, value]) => key && value)
    .map(([key, value]) => [key, decodeURIComponent(value)]));
}

function sameSecret(candidate, expected) {
  const a = Buffer.from(String(candidate || ''));
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  return {
    algorithm: 'scrypt',
    salt,
    hash: scryptSync(String(password), salt, 64).toString('hex')
  };
}

function verifyHash(password, record) {
  if (!record?.salt || !record?.hash) return false;
  const candidate = scryptSync(String(password || ''), record.salt, 64);
  const expected = Buffer.from(record.hash, 'hex');
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

function writeAudit() {
  auditQueue = auditQueue.catch(() => {})
    .then(() => fs.writeFile(AUDIT_FILE, JSON.stringify(audit.slice(-200), null, 2), 'utf8'));
  return auditQueue;
}

export async function initAdminStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const parsed = JSON.parse(await fs.readFile(AUDIT_FILE, 'utf8'));
    audit = Array.isArray(parsed) ? parsed.slice(-200) : [];
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn('[admin] audit log reset:', error.message);
    audit = [];
  }
  try {
    const parsed = JSON.parse(await fs.readFile(PASSWORD_FILE, 'utf8'));
    storedPassword = parsed?.algorithm === 'scrypt' ? parsed : null;
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn('[admin] password file reset:', error.message);
    storedPassword = null;
  }
}

export function isValidPassword(candidate) {
  if (storedPassword) return verifyHash(candidate, storedPassword);
  return Boolean(process.env.ADMIN_PASSWORD) && sameSecret(candidate, process.env.ADMIN_PASSWORD);
}

export function isUsingDefaultPassword() {
  return !storedPassword && !process.env.ADMIN_PASSWORD;
}

export async function changePassword(currentPassword, nextPassword) {
  if (!isValidPassword(currentPassword)) throw new Error('Current password is incorrect');
  if (String(nextPassword || '').length < 6) throw new Error('New password must be at least 6 characters');
  storedPassword = hashPassword(nextPassword);
  await fs.writeFile(PASSWORD_FILE, JSON.stringify(storedPassword, null, 2), 'utf8');
}

export function destroyOtherSessions(currentToken) {
  for (const token of sessions.keys()) {
    if (token !== currentToken) sessions.delete(token);
  }
}

export function createSession(ip, userAgent) {
  purgeSessions();
  const token = randomUUID();
  sessions.set(token, {
    createdAt: Date.now(),
    lastSeen: Date.now(),
    ip: String(ip || ''),
    userAgent: String(userAgent || '').slice(0, 240)
  });
  return token;
}

export function getSession(req) {
  purgeSessions();
  const token = parseCookies(req.headers.cookie || '')[SESSION_COOKIE];
  if (!token || !sessions.has(token)) return null;
  const session = sessions.get(token);
  session.lastSeen = Date.now();
  return { token, ...session };
}

export function destroySession(req) {
  const token = parseCookies(req.headers.cookie || '')[SESSION_COOKIE];
  if (token) sessions.delete(token);
}

export function sessionCookie(token, maxAge = SESSION_TTL / 1000) {
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${Math.floor(maxAge)}`;
}

export function clearSessionCookie() {
  return `${SESSION_COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`;
}

export async function recordAudit(entry) {
  audit.push({
    id: randomUUID(),
    at: new Date().toISOString(),
    actor: 'admin',
    action: String(entry.action || 'unknown').slice(0, 100),
    target: String(entry.target || '').slice(0, 160),
    detail: String(entry.detail || '').slice(0, 300)
  });
  audit = audit.slice(-200);
  await writeAudit();
}

export function getAudit(limit = 50) {
  return audit.slice(-Math.max(1, Math.min(Number(limit) || 50, 200))).reverse();
}
