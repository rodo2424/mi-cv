'use strict';
const {chromium}=require('playwright');
const path=require('node:path');
const fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CV_CHROMIUM_PATH||'/usr/bin/chromium'});
 try{
  const page=await browser.newPage();
  const baseUrl=process.env.CV_BASE_URL||'http://127.0.0.1:8001';
  const targets=[];
  if(!process.argv.includes('--letters')) targets.push(['cv.html','cv']);
  if(!process.argv.includes('--cv')) targets.push(['postulacion.html','carta']);
  assert.ok(targets.length,'Use --cv or --letters, not both.');
  for(const [file,prefix] of targets){
   await page.goto(`${baseUrl}/${file}`);
   for(const lang of ['es','en','pt']){
    if(await page.locator('html').getAttribute('lang')!==lang)await page.locator(`[data-language=${lang}]`).click();
    const filename=`${prefix}-${lang}.pdf`;
    await page.evaluate(()=>document.fonts.ready.then(()=>true));
    const pdf = await page.pdf({path:path.join(__dirname,'..',filename),format:'A4',printBackground:true,
      preferCSSPageSize:true,tagged:true,outline:true});
    // Preserve previously shared download links without maintaining two editions.
    if(prefix==='cv') fs.writeFileSync(path.join(__dirname,'..',`cv-harvard-${lang}.pdf`),pdf);
    const link=prefix==='cv'?'#download-pdf':'#download-letter';
    assert.equal(await page.locator(link).getAttribute('href'),filename);
    const response=await page.request.get(`${baseUrl}/${filename}`);
    assert.equal(response.status(),200);
    assert.match(response.headers()['content-type'],/pdf/);
    assert.ok((await response.body()).equals(pdf),filename);
    if(prefix==='cv'){
      const previous=await page.request.get(`${baseUrl}/cv-harvard-${lang}.pdf`);
      assert.ok((await previous.body()).equals(pdf),'Legacy download differs from '+filename);
    }
   }
  }
  console.log('PASS: PDFs generated and served in each selected language');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
