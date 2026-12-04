const PW='/inner_container/opt/toolchains/.nvm/versions/node/v22.23.4/lib/node_modules/@playwright/mcp/node_modules/playwright';
const {chromium}=require(PW);
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT='/projects/sandbox/spikey-portfolio-v3';
const OUT='/projects/sandbox/spikey-portfolio-v3/artifacts/screenshots/final';
const MIME={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const VPS=[{n:'desktop-1440',w:1440,h:900},{n:'mobile-390',w:390,h:844}];
const PAGES=[
  {f:'index.html',tag:'home'},
  {f:'pages/about.html',tag:'about'},
  {f:'pages/projects.html',tag:'projects'},
  {f:'pages/services.html',tag:'services'},
  {f:'pages/gallery.html',tag:'gallery'},
  {f:'pages/contact.html',tag:'contact'},
];
(async()=>{
  if(!fs.existsSync(OUT)) fs.mkdirSync(OUT,{recursive:true});
  const server=http.createServer((req,res)=>{
    const url=decodeURIComponent(req.url.split('?')[0]);
    const f=path.join(ROOT,url==='/'?'index.html':url);
    if(!f.startsWith(ROOT)){res.writeHead(403);return res.end();}
    fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('404');}
      res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'text/plain'});res.end(d);});
  });
  await new Promise(r=>server.listen(3900,'127.0.0.1',r));
  const browser=await chromium.launch({headless:true});
  const results=[];
  try{
    for(const vp of VPS){
      for(const pg of PAGES){
        const page=await browser.newPage({viewport:{width:vp.w,height:vp.h}});
        const errs=[];
        page.on('pageerror',e=>errs.push(e.message));
        await page.goto(`http://127.0.0.1:3900/${pg.f}`,{waitUntil:'load',timeout:30000});
        await page.waitForTimeout(1200);
        const ov=await page.evaluate(()=>({bw:document.body.scrollWidth,vw:window.innerWidth}));
        const fname=`${vp.n}-${pg.tag}.jpeg`;
        await page.screenshot({path:path.join(OUT,fname),type:'jpeg',quality:85,fullPage:true});
        const overflow=ov.bw>ov.vw+2;
        console.log(`${vp.n}/${pg.tag}: overflow=${overflow?'YES '+ov.bw:'no'} errors=${errs.length}`);
        if(errs.length) errs.forEach(e=>console.log('  ERR:',e));
        results.push({vp:vp.n,pg:pg.tag,overflow,errors:errs.length});
        await page.close();
      }
    }
  }finally{await browser.close();server.close();}
  const fails=results.filter(r=>r.overflow||r.errors>0);
  console.log(`\n=== QA: ${results.length} views, ${fails.length} failures ===`);
  if(fails.length) fails.forEach(f=>console.log(`  FAIL ${f.vp}/${f.pg}`));
  else console.log('ALL PASS ✓');
})().catch(e=>{console.error(e.message);process.exit(1)});
