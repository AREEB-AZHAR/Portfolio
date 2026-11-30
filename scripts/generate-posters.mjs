// Captures crisp 1280x800 WebP wall posters for all 6 3D gallery editions from a running preview server.
import { spawn } from 'node:child_process';
import { mkdir, stat } from 'node:fs/promises';
import sharp from 'sharp';

const BASE = process.env.PREVIEW_URL || 'http://localhost:4177';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9337;

const EDITIONS = [
  { id: 'ed-01', path: '/designs/original-neon/', waitMs: 4600 },
  { id: 'ed-02', path: '/designs/glass-systems/' },
  { id: 'ed-03', path: '/designs/project-showcase/' },
  { id: 'ed-04', path: '/projects/?preview=1' },
  { id: 'ed-05', path: '/designs/cinematic-sculpture/' },
  { id: 'ed-06', path: '/portfolio/?preview=1' },
];

await mkdir('public/posters', { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--window-size=1280,800',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank',
], { stdio: 'ignore' });

async function waitForChrome() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return;
    } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('Chrome CDP did not start');
}

function cdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    ws.addEventListener('open', () => resolve({
      send(method, params = {}) {
        return new Promise((res, rej) => {
          const cid = ++id;
          pending.set(cid, { res, rej });
          ws.send(JSON.stringify({ id: cid, method, params }));
        });
      },
      close() { ws.close(); }
    }));
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });
    ws.addEventListener('error', reject);
  });
}

try {
  await waitForChrome();
  const targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
  const pageTarget = targets.find(t => t.type === 'page') || targets[0];
  const client = await cdpClient(pageTarget.webSocketDebuggerUrl);
  await client.send('Page.enable');
  await client.send('Emulation.setDeviceMetricsOverride', {
    width: 1280, height: 800, deviceScaleFactor: 1, mobile: false,
  });

  for (const ed of EDITIONS) {
    const url = BASE + ed.path;
    await client.send('Page.navigate', { url });
    await new Promise(r => setTimeout(r, ed.waitMs || 2200));
    const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
    const outPath = `public/posters/${ed.id}.webp`;
    await sharp(Buffer.from(data, 'base64'))
      .resize(1024, 640, { fit: 'cover' })
      .webp({ quality: 82, effort: 5 })
      .toFile(outPath);
    const sz = (await stat(outPath)).size;
    console.log(`poster ${outPath}  ${(sz / 1024) | 0}KB`);
  }
  client.close();
} finally {
  chrome.kill();
}
