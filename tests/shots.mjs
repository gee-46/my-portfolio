import {run,go,capture} from './browser.mjs';
await run(async (browser,baseURL)=>{
  const p=await browser.newPage({baseURL,viewport:{width:1280,height:720}});
  p.on('pageerror',console.error);
  p.on('console',m=>{if(m.type()==='error')console.log(m.text())});
  await p.goto('/');
  await p.waitForSelector('[data-agent][data-state]');
  await p.waitForTimeout(320);
  await capture(p,'opening');
  await p.waitForTimeout(3900);
  await capture(p,'hero');
  for(const [id,y,name] of [['home',370,'exit'],['work',0],['work',350,'grid'],['recognition',0],['about',0],['contact',0]]){
    await go(p,id,y);
    if(id==='contact')await p.waitForTimeout(3000);
    await capture(p,name||id);
  }
  for(const [width,height] of [[375,812],[768,1024],[1440,900],[1920,1080],[1366,768],[430,932],[393,852]]){
    await p.setViewportSize({width,height});
    await go(p,'home');
    await capture(p,'hero-'+width);
  }
  await go(p,'work');
  await capture(p,'mobile-work');
  await go(p,'contact');
  await capture(p,'mobile-contact');
});