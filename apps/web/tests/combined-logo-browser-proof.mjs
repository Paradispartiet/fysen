/* global process, document */
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
const plan=JSON.parse(readFileSync(new URL('../../../docs/restaurant-logo-originals/combined-integration-plan-20261207.json',import.meta.url),'utf8'));
const base='http://127.0.0.1:3000',output=process.env.FYSEN_QA_OUTPUT_DIR;
mkdirSync(output,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true});
const result=[];
try {
 for(const [name,width,height] of [['mobile',390,844],['ipad-portrait',820,1180],['ipad-landscape',1180,820]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1,locale:'nb-NO'});
  try {
   const page=await context.newPage();
   await page.route('**/api/restaurants/menu?*',route=>route.fulfill({json:{items:[],tastingMenus:[],realtime:false}}));
   const rows=name==='mobile'?plan.cards:plan.cards.filter(r=>['feniqia-oslo','haandtryk-skippergata-oslo','kai-sushi-hasle-oslo','brasserie-blanche-oslo','aura-oscars-gate-oslo','sushi-rose-majorstua-oslo'].includes(r.slug));
   for(const r of rows){
    const response=await page.goto(base+'/restauranter?restaurant='+encodeURIComponent(r.slug),{waitUntil:'domcontentloaded',timeout:60000});
    assert.equal(response?.status(),200,r.slug);
    const card=page.locator('article[aria-labelledby=restaurant-page-title]');
    const logo=card.getByRole('img',{name:r.name+' – logo',exact:true});
    await logo.waitFor({state:'visible',timeout:15000});
    assert.ok(await logo.evaluate(async im=>{await im.decode();return im.naturalWidth>0}),r.slug);
    assert.ok((await logo.getAttribute('src')).endsWith(r.card.publicPath),r.slug);
    assert.ok(await card.evaluate(el=>el.scrollWidth<=el.clientWidth+2&&document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),r.slug+' overflow');
    if(['feniqia-oslo','haandtryk-skippergata-oslo','kai-sushi-hasle-oslo','brasserie-blanche-oslo','aura-oscars-gate-oslo','sushi-rose-majorstua-oslo'].includes(r.slug))await logo.screenshot({path:output+'/'+name+'-'+r.slug+'.png'});
    result.push({viewport:name,slug:r.slug,status:'passed'});
   }
  }finally{await context.close()}
 }
}finally{await browser.close();writeFileSync(output+'/browser-results.json',JSON.stringify(result,null,2))}
assert.equal(result.length,52);console.log('PASS 52 restaurant card and viewport combinations; no deployment.');
