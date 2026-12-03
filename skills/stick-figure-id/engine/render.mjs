#!/usr/bin/env node
// Render the reel: Playwright draws web/index.html frame by frame into ffmpeg.
// Usage: node render.mjs <reel-folder> <out.mp4>
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const dir = path.resolve(process.argv[2] || '.');
const out = path.resolve(process.argv[3] || path.join(dir, 'silent.mp4'));
const fps = 30;

const exe = process.env.CHROME || [
  '/data/home/.hermes/tools/chromium-1208/chrome-linux64/chrome',
].find((p) => fs.existsSync(p));

const browser = await chromium.launch({
  executablePath: exe || undefined,
  args: ['--no-sandbox', '--allow-file-access-from-files'],
});
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto('file://' + path.join(dir, 'web', 'index.html'));
await page.waitForFunction(() => typeof window.DUR === 'number', null, { timeout: 15000 });
const total = await page.evaluate(() => Math.ceil(window.DUR * 30));
console.log('frames', total);

const ff = spawn('ffmpeg', [
  '-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), out,
], { stdio: ['pipe', 'inherit', 'inherit'] });

let last = null;
for (let f = 0; f < total; f++) {
  let data;
  try {
    data = await page.evaluate((t) => { window.renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, f / fps);
    last = data;
  } catch (e) {
    console.log('frame', f, 'failed:', e.message);
    data = last;
    try { await page.reload(); await page.waitForFunction(() => typeof window.DUR === 'number'); } catch {}
  }
  if (!data) continue;
  const buf = Buffer.from(data.split(',')[1], 'base64');
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (f % 150 === 0) console.log('frame', f, '/', total);
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
await browser.close();
console.log('done', out);
