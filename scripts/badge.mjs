import {chromium} from 'playwright';
import ts from 'typescript';
import fs from 'node:fs';
const browser=await chromium.launch({channel:process.env.CHANNEL||'chrome'});
try {
 const page=await browser.newPage();
 await page.route('http://badge.test/**',route=>route.fulfill({contentType:'text/html',body:'<body></body>'}));
 await page.goto('http://badge.test/');
 await page.addScriptTag({path:'public/game/vendor/build/three.min.js'});
 page.on('pageerror',console.error);
 const src=fs.readFileSync('src/components/generateTextures.ts','utf8').trim().replace(/^import .*$/m,'').replaceAll('export ','');
 await page.addScriptTag({content:ts.transpile(src,{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.None,moduleDetection:ts.ModuleDetectionKind.Legacy})});
 const faces=await page.evaluate(async photoUrl=>{
   const front=await new Promise(resolve=>{
     const texture=window.generateCardTexture({photoUrl},()=>resolve(texture.image));
   });
   return [front,window.generateCardBackTexture().image].map(canvas=>canvas.toDataURL('image/webp',.9).split(',')[1]);
 },'data:image/png;base64,'+fs.readFileSync('public/gautam.png').toString('base64'));
 faces.forEach((data,i)=>fs.writeFileSync('public/id-'+(i?'back':'front')+'.webp',Buffer.from(data,'base64')));
} finally {await browser.close()}