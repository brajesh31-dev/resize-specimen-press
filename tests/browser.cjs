const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../site'),prefix='/resize-specimen-press/';
const files=new Set(fs.readdirSync(root,{recursive:true}).filter(x=>fs.statSync(path.join(root,x)).isFile()));
const mime={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain','.xml':'application/xml'};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  let name=u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):'';
  if(u.pathname===prefix)name='index.html';
  const ok=files.has(name);if(!ok)name='404.html';
  res.writeHead(ok?200:404,{'Content-Type':mime[path.extname(name)]||'text/plain'});
  res.end(fs.readFileSync(path.join(root,name)));
});
async function text(page,id,value){assert.equal(await page.locator('#'+id).textContent(),String(value),id);}
async function geometry(page,w,h){await page.waitForFunction(()=>{let v=document.getElementById('viewport'),r=v.getBoundingClientRect();return document.getElementById('observed').textContent===Math.round(r.width)+' × '+Math.round(r.height)&&Number(document.getElementById('observer').textContent)>0});let a=await page.locator('#viewport').evaluate(v=>{let r=v.getBoundingClientRect(),p=v.querySelector('img');return {w:Math.round(r.width),h:Math.round(r.height),cw:v.clientWidth,ch:v.clientHeight,sw:v.scrollWidth,sh:v.scrollHeight,pw:p.getBoundingClientRect().width,ph:p.getBoundingClientRect().height,resize:getComputedStyle(v).resize,overflow:getComputedStyle(v).overflow,cap:Math.min(480,v.parentElement.clientWidth)}});if(w!==undefined)assert.equal(a.w,w);if(h!==undefined)assert.equal(a.h,h);assert.ok(a.w>=200&&a.w<=a.cap&&a.h>=160&&a.h<=360);assert.equal(a.pw,420);assert.equal(a.ph,280);assert.equal(a.resize,'both');assert.equal(a.overflow,'auto');assert.equal(a.sw,Math.max(a.cw,420));assert.equal(a.sh,Math.max(a.ch,280));await text(page,'observed',a.w+' × '+a.h);await text(page,'client',a.cw+' × '+a.ch);await text(page,'scroll',a.sw+' × '+a.sh);await text(page,'overflow',(a.sw-a.cw)+' × '+(a.sh-a.ch));await text(page,'expected',(Math.max(0,420-a.cw))+' × '+Math.max(0,280-a.ch));await text(page,'agreement','Matches model');await text(page,'aspect',(a.w/a.h).toFixed(3));assert.equal(await page.locator('#width').inputValue(),String(a.w));assert.equal(await page.locator('#height').inputValue(),String(a.h));return a;}
async function nativeGrip(page){let v=page.locator('#viewport');await v.scrollIntoViewIfNeeded();let r=await v.boundingBox();assert.ok(r);let start=await geometry(page,240,208);await page.mouse.move(r.x+r.width-4,r.y+r.height-4);await page.mouse.down();await page.mouse.move(r.x+r.width+48,r.y+r.height+30,{steps:12});await page.mouse.up();await page.waitForFunction(()=>{let r=document.getElementById('viewport').getBoundingClientRect();return r.width>240&&r.height>208},{},{timeout:5000});let resized=await geometry(page);assert.ok(resized.w>start.w&&resized.h>start.h);await text(page,'applied','240 × 208 / Register');await page.locator('#restore').click();await geometry(page,240,208);}
async function journey(browser,url,width,motion){
 const ctx=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390,reducedMotion:motion});const page=await ctx.newPage(),errors=[],outside=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url))outside.push(r.url());});
 for(let name of ['', 'archive.html','method.html','privacy.html']){assert.equal((await page.goto(url+name)).status(),200);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(a=>a.every(e=>e.complete&&e.naturalWidth>0)),true)}
 await page.goto(url+'lab.html');await page.locator('#viewport').waitFor();let opening=await geometry(page,240,208);await text(page,'applied','240 × 208 / Register');
 if(width>=768)await nativeGrip(page);
 await page.locator('#width').focus();await page.keyboard.press('ArrowUp');await page.locator('#height').focus();await page.keyboard.press('ArrowUp');await text(page,'observed','240 × 208');
 if(width<=390)await page.locator('#preview').tap();else{await page.locator('#preview').focus();await page.keyboard.press('Enter');}await geometry(page,241,209);await text(page,'applied','240 × 208 / Register');
 await page.locator('#plate-select').selectOption({value:'fold'});await page.locator('#plate').evaluate(e=>e.decode());await geometry(page,241,209);await text(page,'draft-plate','Fold');await page.locator('#apply').click();await text(page,'applied','241 × 209 / Fold');
 await page.locator('#width').fill('480');await page.locator('#height').fill('360');await page.locator('#preview').click();await geometry(page,opening.cap,360);await text(page,'applied','241 × 209 / Fold');await page.locator('#restore').click();await geometry(page,241,209);
 await page.locator('#width').fill('200');await page.locator('#height').fill('160');await page.locator('#preview').click();await geometry(page,200,160);await page.locator('#apply').click();await text(page,'applied','200 × 160 / Fold');await page.locator('#undo').click();await geometry(page,241,209);await text(page,'applied','241 × 209 / Fold');await page.locator('#reset').click();await geometry(page,240,208);await text(page,'applied','240 × 208 / Register');await text(page,'history',0);assert.equal(await page.locator('#undo').isDisabled(),true);assert.equal(await page.locator('#plate-select').inputValue(),'register');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal((await page.goto(url+'unknown')).status(),404);assert.match(await page.locator('h1').innerText(),/missing/);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH,'Use an existing Chrome executable.');
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+prefix;
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox']});
  try{for(const width of [1280,768,390,320])for(const motion of ['no-preference','reduce']){
    await journey(browser,url,width,motion);console.log('Passed',width,motion);
  }}finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
