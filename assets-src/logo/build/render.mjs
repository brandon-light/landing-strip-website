// Renders SVG files to transparent PNGs with headless Chrome. Usage: node render.mjs <svgdir> <pngdir>
import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
const [svgdir, pngdir] = process.argv.slice(2).map((p) => resolve(p));
mkdirSync(pngdir, { recursive: true });
const sizes = JSON.parse(readFileSync(join(svgdir, 'sizes.json'), 'utf8'));
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'lsr-'))}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
async function connect() { for (let i = 0; i < 40; i++) { try { const j = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const t = j.find((x) => x.type === 'page'); if (t) return t.webSocketDebuggerUrl; } catch (e) {} await sleep(250); } throw new Error('no chrome'); }
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
ws = new WebSocket(await connect());
await new Promise((r) => ws.addEventListener('open', r));
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d.result || d); pending.delete(d.id); } });
await send('Page.enable');
await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
for (const [name, [w, h]] of Object.entries(sizes)) {
  const W = name.includes('horizontal') ? 3000 : 2400, H = Math.round(W * h / w);
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: 'file://' + join(svgdir, name) });
  await sleep(name.match(/color|gray/) ? 2500 : 900);
  const s = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: H, scale: 1 } });
  writeFileSync(join(pngdir, name.replace('.svg', '.png')), Buffer.from(s.data, 'base64'));
  console.log(name, W, H);
}
ws.close(); chrome.kill(); process.exit(0);
