/* Optional browser verification: npm install --no-save playwright, then run this file. */
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}) });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const url = pathToFileURL(path.join(__dirname, '../skills/cinematic-presentation/assets/starter/index.html')).href;
    await page.goto(url);
    const active = () => page.locator('[data-slide]:visible').getAttribute('id');
    assert.equal(await active(), 'intro');
    const opening = page.locator('#opening');
    const video = page.locator('[data-cover-video]');
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    assert.equal(await page.locator('#theme-toggle').textContent(), '밝은 테마');
    const timing = selector => page.locator(selector).evaluate(el => {
      const timing = el.getAnimations()[0].effect.getTiming();
      return [timing.delay, timing.duration];
    });
    assert.deepEqual(await timing('#reel'), [1400, 2824]);
    assert.deepEqual(await timing('.shutter:first-child'), [6424, 2600]);
    assert.ok(await opening.isVisible());
    assert.equal(await video.getAttribute('src'), null);
    assert.equal(await page.locator('#reel span:last-child').textContent(), '한 장에 한 가지 생각.');
    await page.keyboard.press('Escape');
    assert.equal(await active(), 'intro');
    assert.ok(!await opening.isVisible());
    await page.waitForFunction(() => document.querySelector('video').currentTime > 0);
    await page.locator('#cover-toggle').click();
    assert.ok(await video.evaluate(el => el.paused));
    await page.locator('#cover-toggle').click();
    await page.locator('#intro-title').focus();
    await page.keyboard.press('ArrowLeft');
    assert.equal(await active(), 'intro');
    await page.keyboard.press('ArrowRight');
    assert.equal(await active(), 'problem');
    assert.ok(await video.evaluate(el => el.paused));
    await page.goBack();
    await page.waitForFunction(() => !document.querySelector('#intro').hidden);
    assert.equal(await active(), 'intro');
    assert.ok(!await opening.isVisible());
    await page.locator('#notes-toggle').click();
    assert.equal(await page.locator('#notes').evaluate(el => el.open), true);
    await page.keyboard.press('ArrowRight');
    assert.equal(await active(), 'intro');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#notes-toggle').evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('Space');
    assert.equal(await page.locator('#notes').evaluate(el => el.open), true);
    assert.equal(await active(), 'intro');
    await page.keyboard.press('Escape');
    await page.locator('#theme-toggle').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    await page.locator('#theme-toggle').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
    await page.locator('#timer-toggle').click();
    await page.waitForFunction(() => document.querySelector('#timer-toggle').textContent !== '00:00');
    assert.equal(await active(), 'intro');
    await page.locator('#timer-toggle').click();
    await page.locator('#timer-reset').click();
    assert.equal(await page.locator('#timer-toggle').textContent(), '00:00');
    await page.locator('#intro h1').focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('#story-title').evaluate(el => el.getAnimations().length), 0);
    assert.deepEqual(await timing('.story-list li:last-child'), [165, 630]);
    await page.keyboard.press('ArrowRight');
    assert.deepEqual(await timing('.pipeline div:last-child'), [1050, 350]);
    await page.keyboard.press('ArrowRight');
    assert.ok(Number(await page.locator('[data-count]').first().textContent()) < 170);
    await page.keyboard.press('End');
    assert.deepEqual(await page.locator('[data-count]').allTextContents(), ['170', '10']);
    await page.keyboard.press('ArrowRight');
    assert.equal(await active(), 'close');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.keyboard.press('Home');
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    assert.ok(await video.evaluate(el => el.paused));
    // Native form behavior, selection, and drag gestures must survive background navigation.
    await page.locator('#intro').evaluate(el => {
      const input = document.createElement('input'); input.id = 'test-input'; el.append(input);
    });
    await page.locator('#test-input').fill('editable');
    await page.keyboard.press('ArrowRight');
    assert.equal(await active(), 'intro');
    await page.locator('#test-input').evaluate(el => el.remove());
    await page.mouse.move(80, 180); await page.mouse.down(); await page.mouse.move(230, 180); await page.mouse.up();
    assert.equal(await active(), 'intro');
    await page.evaluate(() => getSelection().removeAllRanges());
    await page.mouse.click(1100, 150);
    assert.equal(await active(), 'problem');
    // Every slide is reachable without overflow on the two intended laptop sizes.
    for (const size of [{ width: 1280, height: 720 }, { width: 1366, height: 768 }]) {
      await page.setViewportSize(size);
      for (const id of ['intro', 'problem', 'story', 'mechanism', 'budget', 'close']) {
        await page.goto(`${url}#${id}`);
        const dimensions = await page.locator(`#${id}`).evaluate(el => ({ w: el.clientWidth, sw: el.scrollWidth, h: el.clientHeight, sh: el.scrollHeight }));
        assert.ok(dimensions.sw <= dimensions.w + 1, `${id}: horizontal overflow at ${size.width}`);
        assert.ok(dimensions.sh <= dimensions.h + 1, `${id}: vertical overflow at ${size.height}`);
      }
    }
    await page.setViewportSize({ width: 390, height: 844 });
    for (const id of ['intro', 'problem', 'story', 'mechanism', 'budget', 'close']) {
      await page.goto(`${url}#${id}`);
      assert.ok(await page.locator(`#${id}`).evaluate(el => el.scrollWidth <= el.clientWidth + 1), `${id}: mobile overflow`);
    }
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme), 'light');
    assert.equal(await page.locator('[data-slide]:visible').count(), 6);
    assert.equal(await page.locator('.controls').isVisible(), false);
    await page.emulateMedia({ media: 'screen' });
    await page.setViewportSize({ width: 1280, height: 720 });
    // Reload after print emulation to obtain a fresh screen-rendered preview.
    await page.goto(`${url}#intro`);
    await page.reload();
    assert.ok(!await opening.isVisible());
    assert.equal(await video.getAttribute('src'), null);
    assert.ok(await page.locator('[data-cover-poster]').evaluate(el => el.naturalWidth > 0));
    fs.mkdirSync(path.join(__dirname, '../docs'), { recursive: true });
    if (process.env.UPDATE_PREVIEW === '1') await page.screenshot({ path: path.join(__dirname, '../docs/preview.png') });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.reload();
    assert.ok(await opening.isVisible());
    await page.waitForFunction(() => document.querySelector('video').currentTime > 0);
    assert.ok(await opening.isVisible());
    await opening.waitFor({ state: 'hidden', timeout: 4500 });
    assert.deepEqual(await page.locator('#opening').evaluate(el => el.getAnimations({subtree:true}).length), 0);
    assert.equal(await active(), 'intro');
    await page.goto(url + '#story');
    await page.reload();
    assert.ok(!await opening.isVisible());
    assert.equal(await video.getAttribute('src'), null);
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'presentation-'));
    try {
      fs.cpSync(path.join(__dirname, '../skills/cinematic-presentation/assets/starter'), temp, { recursive: true });
      const index = path.join(temp, 'index.html');
      fs.unlinkSync(path.join(temp, 'media/cover.mp4'));
      await page.goto(pathToFileURL(index).href);
      await page.keyboard.press('Space');
      await page.waitForFunction(() => document.querySelector('video').error !== null);
      assert.equal(await active(), 'intro');
      assert.ok(!await page.locator('#cover-toggle').isVisible());
      assert.ok(await page.locator('[data-cover-poster]').isVisible());
      const still = fs.readFileSync(index, 'utf8').replace(/<video .*?<\/video>/, '');
      fs.writeFileSync(index, still);
      await page.reload();
      await page.locator('#opening button').click();
      assert.equal(await active(), 'intro');
      assert.ok(await page.locator('[data-cover-poster].drift').isVisible());
      await page.locator('#cover-toggle').click();
      assert.equal(await page.locator('.drift').evaluate(el => el.style.animationPlayState), 'paused');
      fs.writeFileSync(index, still.replace('data-topics=', 'data-static data-topics='));
      await page.reload();
      assert.ok(!await opening.isVisible());
      assert.equal(await page.locator('.drift').count(), 0);
    } finally {
      fs.rmSync(temp, { recursive: true, force: true });
    }
    const noJS = await browser.newPage({ javaScriptEnabled: false });
    await noJS.goto(url);
    assert.equal(await noJS.locator('[data-slide]:visible').count(), 6);
    assert.deepEqual(errors, []);
    console.log('Browser checks passed. Spinner, video, missing film, poster motion, static cover, navigation, history, notes, controls, timer, reduced motion, pointer, 3 viewports, print, no-JS.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
