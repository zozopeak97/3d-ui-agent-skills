'use strict';
const assert = require('node:assert/strict');
const { before, after, test } = require('node:test');
const { preview } = require('vite');
const { chromium, firefox } = require('playwright');
let site, browser, url;

before(async () => {
  site = await preview({ preview: { host: '127.0.0.1', port: 0 } });
  url = `http://127.0.0.1:${site.httpServer.address().port}/examples/spatial-studio/`;
  browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
});
after(async () => {
  try { await browser?.close(); }
  finally { await new Promise(resolve => site?.httpServer ? site.httpServer.close(resolve) : resolve()); }
});

test('built studio renders WebGL, changes finish and camera, and falls back after context loss', async () => {
  const page = await browser.newPage({ viewport: { width: 1180, height: 900 } });
  const errors = [];
  const external = [];
  const scripts = [];
  page.on('request', req => {
    if (!req.url().startsWith('http://127.0.0.1:')) external.push(req.url());
    if (req.resourceType() === 'script') scripts.push(req.url());
  });
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(url);
    const cover = page.locator('.cover');
    await cover.evaluate(image => image.decode());
    assert.equal(await cover.evaluate(image => image.naturalWidth), 1520);
    assert.equal(await cover.evaluate(image => Number.parseFloat(getComputedStyle(image).animationDuration) > 0), true);
    const canvas = page.locator('#scene');
    const toggle = page.getByRole('button', { name: '3D view', exact: true });
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    assert.equal(scripts.some(url => /\/assets\/scene-/.test(url)), false, 'WebGL is not loaded in flat view');
    await toggle.press('Enter');
    await canvas.waitFor({ state: 'visible' });
    assert.equal(scripts.some(url => /\/assets\/scene-/.test(url)), true);
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    assert.ok(await canvas.evaluate(c => c.getContext('webgl2') && c.width > 320));
    const before = await canvas.screenshot();
    await page.getByRole('radio', { name: 'Violet ceramic' }).check();
    await page.getByText('3D preview. Violet ceramic selected.', { exact: true }).waitFor();
    const afterMaterial = await canvas.screenshot();
    assert.notDeepEqual(afterMaterial, before, 'material updates the drawn scene');
    const left = page.getByRole('button', { name: 'Rotate left' });
    await left.focus();
    await page.keyboard.press('Enter');
    await page.getByText(/View rotated left/).waitFor();
    assert.notDeepEqual(await canvas.screenshot(), afterMaterial, 'camera rotation changes rendering');
    await page.getByRole('button', { name: 'Reset view' }).click();
    await page.getByText(/Camera reset/).waitFor();
    if (process.env.STUDIO_CAPTURE) await page.screenshot({ path: `${process.env.STUDIO_CAPTURE}/studio-desktop.png`, fullPage: true });
    await canvas.evaluate(c => c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
    await page.getByText(/Graphics connection lost/).waitFor();
    assert.equal(await toggle.isDisabled(), true);
    assert.equal(await page.getByRole('radio', { name: 'Violet ceramic' }).isChecked(), true);
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
  } finally { await page.close(); }
});

test('320 px reduced-motion layout starts flat and keeps the finish while switching', async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 840 }, reducedMotion: 'reduce' });
  try {
    await page.goto(url);
    const toggle = page.getByRole('button', { name: '3D view', exact: true });
    assert.equal(await toggle.getAttribute('aria-pressed'), 'false');
    assert.equal(await page.locator('.cover').evaluate(image => getComputedStyle(image).animationName), 'none');
    await page.getByRole('radio', { name: 'Copper glass' }).focus();
    await page.keyboard.press('Space');
    await page.getByText('Flat preview. Copper glass selected.', { exact: true }).waitFor();
    const finish = page.locator('.finish-copper');
    await finish.evaluate(image => image.decode());
    assert.equal(await finish.evaluate(image => image.naturalWidth), 407);
    assert.equal(await finish.evaluate(image => getComputedStyle(image).opacity), '1');
    assert.equal(await finish.evaluate(image => Number.parseFloat(getComputedStyle(image).transitionDuration)), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    await toggle.press('Space');
    await page.getByText('3D preview. Copper glass selected.', { exact: true }).waitFor();
    assert.equal(await toggle.evaluate(e => e === document.activeElement), true);
    await toggle.press('Space');
    await page.getByText('Flat preview. Copper glass selected.', { exact: true }).waitFor();
    if (process.env.STUDIO_CAPTURE) await page.screenshot({ path: `${process.env.STUDIO_CAPTURE}/studio-mobile.png`, fullPage: true });
  } finally { await page.close(); }
});


test('touch-enabled Chromium activates scene and finish without keyboard input', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    await page.goto(url);
    const toggle = page.getByRole('button', { name: '3D view', exact: true });
    await toggle.tap();
    await page.getByText('3D preview. Mint alloy selected.', { exact: true }).waitFor();
    await page.getByText('Violet ceramic', { exact: true }).tap();
    await page.getByText('3D preview. Violet ceramic selected.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Rotate right' }).tap();
    await page.getByText(/View rotated right/).waitFor();
  } finally { await page.close(); }
});

test('Firefox flat controls remain usable with WebGL disabled', { skip: process.env.STUDIO_FIREFOX !== '1' }, async () => {
  const secondBrowser = await firefox.launch({ firefoxUserPrefs: { 'webgl.disabled': true } });
  try {
    const page = await secondBrowser.newPage({ viewport: { width: 320, height: 800 } });
    await page.goto(url);
    const toggle = page.getByRole('button', { name: '3D view', exact: true });
    await toggle.press('Enter');
    await page.getByText(/3D is unavailable/).waitFor();
    await page.getByRole('radio', { name: 'Violet ceramic' }).check();
    await page.getByText('Flat preview. Violet ceramic selected.', { exact: true }).waitFor();
    assert.ok(await toggle.isDisabled());
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  } finally { await secondBrowser.close(); }
});
