import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4173/';
const OUT = '/tmp/shots-speed';
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
page.on('pageerror', (e) => console.log('PAGE ERROR:', e.message));

await page.goto(BASE, { waitUntil: 'networkidle0' });

// Open the first ready-made lesson in the reader.
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button.script-open')][0];
  b.click();
});
await page.waitForSelector('.speed-row', { timeout: 5000 });
await page.screenshot({ path: `${OUT}/1-reader-speed.png` });

const label = () => page.$eval('.speed-label', (el) => el.textContent);
const meta = () => page.$eval('.reader-meta', (el) => el.textContent);
console.log('label before:', await label());
console.log('meta before:', await meta());

// Tap Faster twice: 130 -> 140 wpm.
await page.click('button[aria-label="Faster"]');
await page.click('button[aria-label="Faster"]');
console.log('label after +2:', await label());
console.log('meta after +2:', await meta());

// Tap Slower once: back to 135.
await page.click('button[aria-label="Slower"]');
console.log('label after -1:', await label());

// Drag the slider via keyboard focus to 60, check disabled state of Slower.
await page.$eval('.speed-controls input[type=range]', (el) => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(el, '60');
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
const slowerDisabled = await page.$eval('button[aria-label="Slower"]', (el) => el.disabled);
console.log('label at min:', await label(), '| slower disabled:', slowerDisabled);

// Set speed back up and confirm the scroll actually speeds up live.
await page.$eval('.speed-controls input[type=range]', (el) => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(el, '220');
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
console.log('label at max:', await label());

// Start reading, measure transform movement over 2s at 220 wpm.
await page.evaluate(() => {
  const btns = [...document.querySelectorAll('.controls button')];
  btns.find((b) => b.textContent === 'Start')?.click();
});
await page.waitForFunction(() => !document.querySelector('.countdown'), { timeout: 8000 });
const y1 = await page.$eval('.content', (el) => el.style.transform);
await new Promise((r) => setTimeout(r, 2000));
const y2 = await page.$eval('.content', (el) => el.style.transform);
console.log('transform t0:', y1, '-> t+2s:', y2);

// Live change while playing: drop to 60 wpm, movement should visibly slow.
await page.$eval('.speed-controls input[type=range]', (el) => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(el, '60');
  el.dispatchEvent(new Event('input', { bubbles: true }));
});
await page.waitForFunction(() => !document.querySelector('.countdown'), { timeout: 8000 });
const y3 = await page.$eval('.content', (el) => el.style.transform);
await new Promise((r) => setTimeout(r, 2000));
const y4 = await page.$eval('.content', (el) => el.style.transform);
console.log('transform after slow t0:', y3, '-> t+2s:', y4);

// Persistence: reload, open lesson again, wpm should still be 60.
await page.reload({ waitUntil: 'networkidle0' });
await page.evaluate(() => {
  [...document.querySelectorAll('button.script-open')][0].click();
});
await page.waitForSelector('.speed-row', { timeout: 5000 });
console.log('label after reload:', await label());

await page.screenshot({ path: `${OUT}/2-reader-speed-playing.png` });
await browser.close();
console.log('DONE');
