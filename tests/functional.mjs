import {run,go,capture,dir} from './browser.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {expect} from '@playwright/test';

await run(async(browser,baseURL)=>{
 const p=await browser.newPage({baseURL,viewport:{width:1280,height:720}});
 p.setDefaultTimeout(5500);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(r.url().startsWith(baseURL)&&r.status()>=400)errors.push(r.url())});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 const check=async selector=>expect(p.locator(selector)).toBeVisible();
 await p.goto('/');
 await p.waitForSelector('[data-agent][data-state]');
 await check('[data-agent-controls]');
 const launcher=p.locator('a[aria-label="Play Career Adventure"]');
 await expect(launcher).toBeVisible();
 await launcher.hover();
 await expect(launcher.locator('video')).toBeVisible();
 await p.keyboard.press('Escape');
 await expect(launcher.locator('video')).toHaveCount(0);
 const layer=p.locator('[data-agent-layer]');
 const sprites=p.locator('[data-agent]');
 await expect(sprites).toHaveCount(8);
 const original=await sprites.elementHandles();
 const pos=()=>sprites.evaluateAll(nodes=>nodes.map(n=>n.style.transform));
 const initial=await pos();
 await p.waitForTimeout(350);
 assert((await pos()).every((v,i)=>v!==initial[i]));
 for(const [control,state] of [['pause','paused'],['power','off'],['stop','stopped']]){
   const btn=p.locator('[data-agent-'+control+']');
   await btn.click();
   await expect(layer).toHaveAttribute('data-mode',state);
   await p.waitForTimeout(70);
   const paused=await pos();
   await p.waitForTimeout(120);
   assert.deepEqual(await pos(),paused);
   await btn.click();
   await expect(layer).toHaveAttribute('data-mode','live');
 }
 console.log('PASS agent movement, pause, power, stop, restart');
 const performance=await p.evaluate(async()=>{
   const start=window.performance.now();
   let count=0, previous=start, max=0;
   return await new Promise(resolve=>{
     function frame(t){
       count++;max=Math.max(max,t-previous);previous=t;
       if(t-start<2500) requestAnimationFrame(frame);
       else resolve({fps:+(1000*count/(t-start)).toFixed(1),maxFrameMs:+max.toFixed(1),
         frames:count,transferBytes:window.performance.getEntriesByType('resource').reduce((a,b)=>a+b.transferSize,0)});
     }
     requestAnimationFrame(frame);
   });
 });
 console.log(browser.version(),performance);
 fs.writeFileSync(dir+'performance.json',JSON.stringify({browser:browser.version(),...performance},null,2));
 for(const id of ['about','work','recognition','achievements','open-source','contact','home']){
   await p.locator('nav a[href="#'+id+'"]').click();
   await p.waitForTimeout(1350);
   const y=await p.locator('#'+id).evaluate(n=>n.getBoundingClientRect().top);
   console.log(id,y);
   assert(Math.abs(y)<145);
   assert.equal(new URL(p.url()).hash,'#'+id);
   if(id==='contact')await check('[data-state="CLUSTERING"] >> nth=0');
 }
 for(const handle of original)assert(await handle.evaluate(n=>n.isConnected));
 await p.goBack();
 await expect(p).toHaveURL(/#contact$/);
 await p.waitForTimeout(350);
 assert(await p.evaluate(()=>scrollY>1000));
 await p.goForward();
 await expect(p).toHaveURL(/#home$/);
 await p.waitForTimeout(350);
 assert(await p.evaluate(()=>scrollY<100));
 console.log('PASS nav, back/forward, DOM identity and contact clustering');
 await p.emulateMedia({reducedMotion:'reduce'});
 await expect(layer).toBeVisible();
 await p.locator('.intro .action').click();
 await p.locator('.project-archive summary').click();
 await expect(p.locator('.work-project')).toHaveCount(12);
 await expect(p.locator('.work-project a[href^="https://github.com/gee-46/"]')).toHaveCount(10);
 for(const button of await p.locator('.work-project h3 button').all()){
   await button.click();
   await check('dialog.project-modal[open]');
   const img=p.locator('dialog[open] img');
   if(await img.count())await img.evaluate(el=>el.decode());
   await p.keyboard.press('Escape');
   await expect(p.locator('dialog[open]')).toHaveCount(0);
 }
 console.log('PASS archive, 12 dialogs, 10 public GitHub hrefs, local project images');
 await p.locator('.project-archive summary').click();
 for(const row of await p.locator('#experience details').all()){
   if(await row.evaluate(el=>el.open))await row.locator(':scope > summary').press('Enter');
   await row.locator(':scope > summary').press('Enter');
   assert(await row.evaluate(el=>el.open));
   if(await row.locator('ul').count() && await row.evaluate(el=>!el.previousElementSibling)){
     await row.evaluate(el=>el.scrollIntoView());
     await capture(p,'experience');
   }
   if(await row.locator('.contributions').count()===0)await row.locator(':scope > summary').press('Enter');
 }
 await expect(p.locator('.contributions article a:not(.source-note)')).toHaveCount(3);
 for(const btn of await p.locator('.profile-credentials > div > button').all()){
   await btn.click();
   await check('.credential[open]');
   await p.locator('.credential[open] img').evaluate(el=>el.decode());
   await p.locator('.credential[open] button').click();
 }
 console.log('PASS keyboard disclosures, contributions, three certificate images and dialogs');
 for(const href of ['mailto:gautamchipkar46@gmail.com','https://github.com/gee-46','https://www.linkedin.com/in/gautam-n-chipkar/','/game']){
   await check('.connect a[href="'+href+'"]');
 }
 for(const [width,height] of [[1920,1080],[1440,900],[1366,768],[1280,720],[768,1024],[430,932],[393,852],[375,812]]){
   await p.setViewportSize({width,height});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'overflow at '+width);
 }
 await p.locator('.toggle').press('Enter');
 await p.locator('nav a[href="#about"]').press('Enter');
 await expect(p.locator('nav')).toBeHidden();
 await expect(p).toHaveURL(/#about$/);
 await p.emulateMedia({reducedMotion:'no-preference'});
 await expect(p.locator('[data-agent]:visible')).toHaveCount(5);
 await p.locator('.toggle').click();
 await p.locator('nav a[href="#contact"]').click();
 await p.waitForTimeout(1300);
 await expect(p).toHaveURL(/#contact$/);
 await capture(p,'footer');
 console.log('PASS responsive widths, reduced motion, mobile menu, contact hrefs');
 assert.deepEqual(errors,[]);
 await launcher.click();
 await p.waitForURL('**/game.html',{waitUntil:'domcontentloaded'});
 await p.waitForSelector('#game-shell:visible, #fallback:visible');
 await check('body');
 assert((await p.locator('body').innerText()).length>25);
 await capture(p,'game');
 assert.deepEqual(errors,[]);
 console.log('PASS Career Adventure route',await p.locator('#game-shell').isVisible()?'3D':'fallback');
});
