import {run} from '../tests/browser.mjs';
await run(async(browser,baseURL)=>{
  const p=await browser.newPage({baseURL,viewport:{width:1200,height:630},reducedMotion:'reduce'});
  await p.goto('/');
  await p.addStyleTag({content:'.topbar,.role a,.role small{display:none}.stage{height:630px}'});
  await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:'public/share.png'});
});