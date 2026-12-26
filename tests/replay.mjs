import {run,capture} from './browser.mjs';
import {expect} from '@playwright/test';
import assert from 'node:assert/strict';

await run(async(browser,baseURL)=>{
 const p=await browser.newPage({baseURL,viewport:{width:1280,height:720}});
 p.setDefaultTimeout(6000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto('/#recognition');
 await p.waitForSelector('[data-agent][data-state]');
 await p.waitForTimeout(2000);
 await expect(p.locator('#open-source .contributions a[href$="/462"]')).toBeVisible();
 assert(await p.evaluate(()=>scrollY>1000));
 await capture(p,'track-record');
 await p.reload();
 await p.waitForSelector('[data-agent][data-state]');
 await p.waitForTimeout(220);
 assert.equal(await p.evaluate(()=>scrollY),0);
 assert.equal(new URL(p.url()).hash,'');
 assert(await p.evaluate(()=>Number(getComputedStyle(document.querySelector('.portrait')).opacity)<.2));
 assert(await p.evaluate(()=>document.querySelector('#home').nextElementSibling.id==='about'));
 console.log('PASS refresh resets scroll, hash and opening');
 for(let i=0;i<2;i++){
   await p.evaluate(()=>document.querySelector('#about').scrollIntoView());
   await p.waitForFunction(()=>document.querySelectorAll('[data-state=WRITING]').length>=2);
   await p.waitForTimeout(700);
   if(!i)await capture(p,'about-typing');
   await p.waitForTimeout(2300);
   await expect(p.locator('.identity canvas')).toBeVisible();
   if(!i)await capture(p,'about-live');
   await p.evaluate(()=>scrollTo(0,0));
   await p.waitForTimeout(550);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS ID card, writing and replay');
 const f=await browser.newPage({baseURL,reducedMotion:'reduce',viewport:{width:390,height:844}});
 await f.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(kind,...args){
     return kind.startsWith('webgl')?null:get.call(this,kind,...args);
   };
 });
 await f.goto('/');
 await f.locator('.flat-id').click();
 await expect(f.locator('.flat-id')).toHaveAttribute('aria-pressed','true');
 await f.locator('.flat-id').click();
 await capture(f,'id-fallback');
 await expect(f.getByText('Play animations')).toHaveCount(0);
 await f.waitForSelector('[data-agent][data-state]');
 await expect(f.locator('[data-agent]:visible')).toHaveCount(5);
 await f.evaluate(()=>document.querySelector('.profile-bio').scrollIntoView({block:'center'}));
 await f.waitForFunction(()=>document.querySelectorAll('[data-state=WRITING]').length>=2);
 await f.reload();
 await f.waitForTimeout(600);
 assert.equal(await f.evaluate(()=>scrollY),0);
 console.log('PASS automatic animation startup, no-WebGL card flip, mobile refresh');
});