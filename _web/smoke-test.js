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
  const entry = assets.find(name => /^index-.*\.js$/.test(name));
  const bundle = await readFile(join('dist-pages/assets', entry), 'utf8');
  assert.doesNotMatch(bundle, /\/api\/site|\/ws\/chat/);
  console.log('Local website, admin login, saved content, chat and Pages bundle passed.');
} finally {
  await server.close();
  await rm(dir, { recursive: true, force: true });
}
