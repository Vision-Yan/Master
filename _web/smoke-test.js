import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import snapshot from './src/content.json' with { type: 'json' };

const dir = await mkdtemp(join(tmpdir(), 'vision-test-'));
process.env.MAGNETO_DATA_DIR = dir;
process.env.ADMIN_PASSWORD = randomUUID();
const { startMagnetoServer } = await import('./server/index.js');
const server = await startMagnetoServer({ port: 0, host: '127.0.0.1' });
try {
  for (const path of ['/', '/admin/', '/api/health', '/fonts/Geist.ttf']) {
    const response = await fetch(server.url + path);
    assert.equal(response.status, 200, path);
    await response.arrayBuffer();
  }
  const data = await (await fetch(server.url + '/api/site')).json();
  assert.deepEqual(data, snapshot.content);
  const login = await fetch(server.url + '/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: process.env.ADMIN_PASSWORD })
  });
  assert.equal(login.status, 200);
  const socket = new WebSocket(server.url.replace('http:', 'ws:') + '/ws/chat');
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('WebSocket timeout')), 5000);
    socket.onopen = () => socket.send(JSON.stringify({ type: 'join', name: 'Test' }));
    socket.onmessage = event => {
      const data = JSON.parse(event.data);
      if (data.type === 'welcome') socket.send(JSON.stringify({ type: 'message', text: 'test' }));
      if (data.type === 'message:new' && data.message.text === 'test') {
        clearTimeout(timer);
        socket.close();
        resolve();
      }
    };
  });
  const assets = await readdir('dist-pages/assets');
  const html = await readFile('dist-pages/index.html', 'utf8');
  // Both the site entry and the Index edition are named index-[hash].js.
  const entry = html.match(/<script[^>]+src="\.\/assets\/([^"]+\.js)"/)?.[1];
  assert.ok(entry && assets.includes(entry), 'Pages HTML must reference the built app');
  assert.match(html, /<html[^>]+lang="en"[^>]+translate="no"/);
  assert.match(html, /<meta name="google" content="notranslate"/);
  assert.doesNotMatch(html, /id="menuBtn"[^>]*data-magnetic/);
  const solstice = assets.find(name => name.startsWith('cinema-') && name.endsWith('.js'));
  assert.doesNotMatch(await readFile(join('dist-pages/assets',solstice), 'utf8'),
    /film__transport|film__slate|film-credit|film__tag/);
  for (const layer of ['water','skiff']) {
    assert(assets.some(name => name.startsWith('sumi-' + layer + '-') && name.endsWith('.webp')), layer);
  }
  assert.match(html, /id="openStyles"[^>]*aria-controls="stylePanel"/);
  assert.match(html, /id="stylePanel"[^>]*hidden/);
  assert.match(html, /id="stylesBack"/);
  assert.match(html, /id="styleList"/);
  assert.doesNotMatch(html.slice(html.indexOf('id="menu"'), html.indexOf('id="scrollContent"')), /[\u4e00-\u9fff]/);
  for (const id of ['orbit', 'helix', 'index', 'cinema', 'sumi']) {
    for (const prefix of [id, id + '-wide']) {
      assert(assets.some(file => file.startsWith(prefix + '-') && file.endsWith('.jpg')
        && (prefix !== id || !file.startsWith(id + '-wide-'))), prefix + ' preview');
    }
    if (id === 'orbit') continue;
    for (const ext of ['.js', '.css']) {
      const file = assets.find(name => name !== entry && name.startsWith(id + '-') && name.endsWith(ext));
      assert.ok(file, id + ext);
    }
  }
  for (const [id, sizes] of Object.entries({
    cinema: [[5376,2560], [2100,1000]],
    sumi: [[4096,3200], [1600,1250]]
  })) {
    for (const [i, expected] of sizes.entries()) {
      const prefix = id + '-art-' + (i ? 'small-' : '');
      const file = assets.find(name => name.startsWith(prefix) && name.endsWith('.webp')
        && (i || !name.startsWith(prefix + 'small-')));
      assert.ok(file, prefix);
      const data = await readFile(join('dist-pages/assets', file));
      assert.equal(data.toString('ascii', 8, 12), 'WEBP');
      const dimensions = data.toString('ascii', 12, 16) === 'VP8X'
        ? [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1]
        : [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
      assert.deepEqual(dimensions, expected, file);
    }
  }
  for (const file of ['Anton-Regular.ttf', 'Anton-OFL.txt']) {
    assert((await readFile(join('dist-pages/fonts',file))).length > 0, file);
  }
  const bundle = await readFile(join('dist-pages/assets', entry), 'utf8');
  assert.doesNotMatch(bundle, /\/api\/site|\/ws\/chat/);
  console.log('Local website, admin login, saved content, chat and Pages bundle passed.');
} finally {
  await server.close();
  await rm(dir, { recursive: true, force: true });
}
