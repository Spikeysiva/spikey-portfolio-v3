const PW='/inner_container/opt/toolchains/.nvm/versions/node/v22.23.4/lib/node_modules/@playwright/mcp/node_modules/playwright';
const {chromium}=require(PW);
const ROOT='/projects/sandbox/spikey-portfolio-v3/dist';
const OUT='/projects/sandbox/spikey-portfolio-v3/artifacts/screenshots/react';
const fs=require('fs'),path=require('path'),http=require('http');
const MIME={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.woff2':'font/woff2'};
(async()=>{
  fs.mkdirSync(OUT,{recursive:true});
  const server=http.createServer((req,res)=>{
    const url=decodeURIComponent(req.url.split('?')[0]);
    const f=path.join(ROOT,url==='/'?'index.html':url);
    if(!f.startsWith(ROOT)){res.writeHead(403);return res.end();}
    fs.readFile(f,(err,d)=>{
      if(err){
        // SPA fallback
        fs.readFile(path.join(ROOT,'index.html'),(e2,d2)=>{
          if(e2){res.writeHead(404);return res.end('404');}
          res.writeHead(200,{'Content-Type':'text/html'});res.end(d2);});
        return;
      }
      res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});res.end(d);
    });
  });
  await new Promise(r=>server.listen(3960,'127.0.0.1',r));
  const browser=await chromium.launch({headless:true,executablePath:'/inner_container/opt/playwright/chromium_headless_shell-1232/chrome-headless-shell-linux64/chrome-headless-shell'});
  const errors=[];
  for(const vp of [{n:'desktop',w:1440,h:900},{n:'mobile',w:390,h:844}]){
    const page=await browser.newPage({viewport:{width:vp.w,height:vp.h}});
    page.on('console',m=>{ if(m.type()==='error') errors.push(`[${vp.n}] ${m.text()}`); });
    page.on('pageerror',e=>errors.push(`[${vp.n}] PAGEERROR: ${e.message}`));
    await page.goto('http://127.0.0.1:3960/',{waitUntil:'domcontentloaded',timeout:30000});
    await page.waitForTimeout(2500);
    await page.screenshot({path:`${OUT}/${vp.n}-full.png`,fullPage:true});
    // Test carousel
    if(vp.n==='desktop'){
      const nextBtn=page.locator('button[aria-label="Next"]').first();
      if(await nextBtn.count()){await nextBtn.click();await page.waitForTimeout(600);}
      await page.screenshot({path:`${OUT}/desktop-after-next.png`,fullPage:false});
      // Test inquiry modal
      const ctaBtn=page.locator('button').filter({hasText:'Amazing'}).first();
      if(await ctaBtn.count()){await ctaBtn.click();await page.waitForTimeout(500);}
      await page.screenshot({path:`${OUT}/desktop-inquiry-modal.png`,fullPage:false});
      // Close modal
      const close=page.locator('button[aria-label="Close"]').first();
      if(await close.count()){await close.click();await page.waitForTimeout(400);}
    }
    await page.close();
  }
  await browser.close();server.close();
  console.log('DONE. Errors:',errors.length?errors:'none');
})();
