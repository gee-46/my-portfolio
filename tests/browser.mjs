import {chromium} from 'playwright';
import next from 'next';
import http from 'node:http';
import {once} from 'node:events';
import fs from 'node:fs';
import assert from 'node:assert/strict';

export async function run(test) {
  const app=next({dev:false});
  await app.prepare();
  const server=http.createServer(app.getRequestHandler()).listen(0,'127.0.0.1');
  await once(server,'listening');
  const baseURL='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch({channel:process.env.CHANNEL||'chrome'});
  try {
    await test(browser,baseURL);
  } catch(error) {
    console.error(error);
    process.exitCode=1;
    throw error;
  } finally {
    await browser.close();
    server.close();
    await app.close();
  }
}
export const dir='docs/qa/';
fs.mkdirSync(dir,{recursive:true});
export async function capture(p,name){
  await p.screenshot({path:dir+name+'.jpg',quality:91});
}
export async function go(p,id,extra=0){
  await p.evaluate(([id,extra])=>window.scrollTo(0,document.getElementById(id).getBoundingClientRect().top+scrollY+extra),[id,extra]);
  await p.waitForTimeout(1200);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),p.viewportSize().width);
}