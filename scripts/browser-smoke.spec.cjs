'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
const {chromium}=require('playwright');
const uri=pathToFileURL(resolve(__dirname, '../examples/spatial-card/index.html')).href;
const widthOk = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
test('keyboard, desktop, mobile and reduced motion', async () => {
  const browser=await chromium.launch();
  try {
    for (const [width,height,reduced] of [[1000,850,'no-preference'],[320,680,'reduce']]) {
      const page=await browser.newPage({viewport:{width,height},reducedMotion:reduced,offline:true});
      const net = [], errors = [];
      page.on('request', req => { if (!req.url().startsWith('file:')) net.push(req.url()); });
      page.on('pageerror', err => errors.push(err.message));
      await page.goto(uri);
      const button=page.getByRole('button',{name:'3D view'});
      const pressed=String(reduced==='no-preference');
      assert.equal(await button.getAttribute('aria-pressed'),pressed);
      assert.equal(await button.evaluate(e => getComputedStyle(e).minBlockSize),'44px');
      assert.equal(await button.evaluate(e => getComputedStyle(e).backgroundColor),'rgb(175, 247, 223)');
      assert.equal(await page.locator('.z3d-panel').evaluate(e => getComputedStyle(e).borderTopLeftRadius),'16px');
      assert.equal(await widthOk(page),true);
      await page.keyboard.press('Tab');
      assert.equal(await button.evaluate(e=>e.matches(':focus-visible')),true);
      await page.keyboard.press('Space');
      assert.notEqual(await button.getAttribute('aria-pressed'),pressed);
      if (reduced==='reduce') assert.equal(await page.locator('.object').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
      await page.keyboard.press('Enter');
      assert.equal(await button.getAttribute('aria-pressed'),pressed);
      assert.equal(await button.evaluate(e=>e===document.activeElement),true);
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.getByText('Flat preview',{exact:true}).waitFor({state:'visible'});
      assert.deepEqual(net,[]);
      assert.deepEqual(errors,[]);
      await page.close();
    }
    const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:320,height:680}});
    await page.goto(uri);
    assert.equal(await page.getByRole('button',{name:'3D view'}).count(),0);
    assert.equal(await page.getByText(/flat preview is shown/i).isVisible(),true);
    assert.equal(await widthOk(page),true);
    await page.close();
  } finally { await browser.close(); }
});
