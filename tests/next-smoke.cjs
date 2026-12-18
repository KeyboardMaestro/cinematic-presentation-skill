const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = path.resolve(process.argv[2] || 'output/my-talk/out');
const types = {'.html':'text/html','.js':'application/javascript','.css':'text/css','.mp4':'video/mp4','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server = http.createServer((req,res) => {
  const file = path.join(root, new URL(req.url,'http://localhost').pathname === '/' ? 'index.html' : decodeURIComponent(new URL(req.url,'http://localhost').pathname));
  if (!file.startsWith(root+path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});
(async()=>{
 await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
 const browser=await chromium.launch({headless:true, ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {})});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:720}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  const url='http://127.0.0.1:'+server.address().port+'/';
  await page.goto(url);
  await page.locator('body.enhanced').waitFor();
  await page.locator('#opening[open]').waitFor();
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>document.querySelector('video').currentTime>0);
  await page.keyboard.press('ArrowRight');
  const selector = '[data-slide]:not([hidden])';
  assert.equal(await page.locator(selector).count(),1);
  const slide=page.locator(selector);
  assert.ok(await slide.evaluate(el=>el.getAnimations().some(e=>e.effect.getTiming().duration===320)));
  assert.equal(await page.locator('video').evaluate(el=>el.paused),true);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(() => !document.getAnimations().some(a => a.effect?.target?.matches('[data-slide]') && a.playState === 'running'));
  assert.equal(await page.locator(selector).getAttribute('id'),'problem');
  await page.keyboard.press('n');
  assert.ok(await page.locator('#notes').evaluate(el=>el.open));
  await page.keyboard.press('Escape');
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('#problem h2').focus();
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator(selector).evaluate(el=>el.getAnimations().length),0);
  await page.goBack();
  await page.waitForFunction(()=>document.querySelector('#problem').hidden===false);
  await page.emulateMedia({media:'print'});
  assert.equal(await page.locator('[data-slide]:visible').count(),6);
  assert.deepEqual(errors,[]);
  console.log('Next.js static export verified: hydration, cover video, slide transitions, rapid navigation, notes, history, reduced motion and print');
 } finally {await browser.close();server.close()}
})().catch(e=>{ console.error(e);server.close();process.exitCode=1});
