// Run after building Pages. Playwright + Chrome, or Playwright + WebKit with --webkit.
const assert = require('node:assert/strict');
const { join } = require('node:path');
const { chromium, webkit } = require('playwright');

async function check(browser, touch) {
  const page = await browser.newPage({
    viewport: touch ? {width:390, height:844} : {width:1440, height:900},
    hasTouch:touch, isMobile:touch, deviceScaleFactor:touch ? 2 : 1,
    locale:'zh-CN', reducedMotion:'no-preference'
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(15000);
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.host !== 'portfolio.test' || !url.pathname.startsWith('/Master/')) return route.abort();
    return route.fulfill({ path:join(__dirname,'dist-pages',url.pathname.slice(8) || 'index.html') });
  });
  const ready = async id => {
    await page.locator('html[data-edition="'+id+'"] body:not(.is-loading):not(.menu-active)').waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('#home h1:visible').count(), 1);
    assert.doesNotMatch(await page.locator('body').innerText(), /[\u4e00-\u9fff]/);
    assert(await page.evaluate(() => document.documentElement.scrollWidth === innerWidth));
  };
  const geometry = () => page.evaluate(() => [
    scrollY, ...['#logo','#menuBtn','.tool__dots'].flatMap(selector => {
      const r = document.querySelector(selector).getBoundingClientRect();
      return [r.left,r.top,r.width,r.height];
    })
  ]);
  const menu = page.locator('#menuBtn');
  async function open() {
    const initial = await geometry();
    await menu.click();
    assert.deepEqual(await geometry(), initial);
    await page.locator('html.menu-covered').waitFor();
    assert.deepEqual(await geometry(), initial);
    assert(!await page.locator('#stylePanel').isVisible());
    return initial;
  }
  async function switchTo(id) {
    const initial = await open();
    await page.keyboard.press('Escape');
    await page.locator('body:not(.menu-active)').waitFor();
    assert.deepEqual(await geometry(), initial);
    await open();
    await page.locator('#openStyles').click();
    await page.locator('#menu:not(.switching) .styles:not([hidden])').waitFor();
    await page.locator('button[data-style="'+id+'"]').click();
    await ready(id);
  }
  async function checkTitle() {
    await page.locator('#heroTitle.is-mask-off').waitFor();
    const title = page.locator('#heroTitle');
    assert.equal(await title.getAttribute('aria-label'), 'I craft immersive worlds');
    assert.equal(await page.locator('#about h2').getAttribute('aria-label'), 'Where design meets real-time.');
    assert.equal(await page.locator('#aboutTitleText em .char').count(), 15);
    const firstLetters = title.locator('.line .hchar:first-child');
    const positions = () => firstLetters.evaluateAll(list => list.map(el => {
      const css = getComputedStyle(el);
      if (!css.backgroundImage.includes('gradient') || css.backgroundClip !== 'text') throw Error('Missing gradient');
      return css.backgroundPosition;
    }));
    const a = await positions();
    assert.equal(a.length, 3);
    await page.waitForTimeout(450);
    const b = await positions();
    assert(a.every((position,i) => position !== b[i]), 'Every line should animate');
    for (let i = 0; i < 3; i++) {
      // Italic glyphs have overlapping side bearings. Move to the physical
      // centre and verify that the intended glyph responds to that position.
      const char = title.locator('.line').nth(i).locator('.hchar').nth(2);
      const box = await char.boundingBox();
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      if (touch) await char.dispatchEvent('pointerdown', {pointerType:'touch', isPrimary:true, clientX:x, clientY:y});
      else await page.mouse.move(x,y);
      await page.waitForFunction(el => {
        const t = getComputedStyle(el).transform;
        return t !== 'none' && new DOMMatrix(t).m42 < -2;
      }, await char.elementHandle());
      if (touch) await char.dispatchEvent('pointerup', {pointerType:'touch'});
      else await page.mouse.move(4,4);
      await page.waitForFunction(el => {
        const t = getComputedStyle(el).transform;
        return t === 'none' || Math.abs(new DOMMatrix(t).m42) < .01;
      }, await char.elementHandle());
    }
  }
  try {
    await page.goto('http://portfolio.test/Master/?style=orbit');
    await ready('orbit');
    await checkTitle();
    await switchTo('cinema');
    assert.equal(await page.locator('.film h1').getAttribute('aria-label'), 'immersive worlds');
    assert.equal(await page.locator('.film input,.film__transport,.film__tag,.film-credit,.film__slate').count(), 0);
    await switchTo('sumi');
    const art = page.locator('.ink__art');
    const boat = page.locator('.ink__boat');
    await boat.waitFor();
    const box = await art.boundingBox();
    const before = (await boat.boundingBox()).x;
    const point = fraction => [box.x+box.width*fraction, box.y+box.height*.86];
    await page.mouse.move(...point(.33));
    await page.mouse.down();
    await page.mouse.move(...point(.86),{steps:6});
    await page.mouse.up();
    await page.waitForFunction(({x}) => document.querySelector('.ink__boat').getBoundingClientRect().x > x,
      {x:before + box.width*.04});
    assert(!await page.locator('.ink-viewer').isVisible());
    await page.locator('.ink__expand').click();
    await page.locator('.ink-viewer__zoom').click();
    await page.locator('.ink-viewer__surface.is-zoomed').waitFor();
    await page.keyboard.press('Escape');
    await switchTo('orbit');
    await checkTitle();
    assert.deepEqual(errors, []);
    console.log(touch ? 'Phone' : 'Desktop', 'typography, menu, editions and artwork passed.');
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = process.argv.includes('--webkit') ? await webkit.launch()
    : await chromium.launch({channel:'chrome', args:['--enable-unsafe-swiftshader']});
  try {
    await check(browser, false);
    await check(browser, true);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
