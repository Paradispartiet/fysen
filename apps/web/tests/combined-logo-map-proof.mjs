/* global document, window, process */
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { restaurantCoordinateRows } from '../lib/restaurant-coordinate-data.ts';
const plan=JSON.parse(readFileSync(new URL('../../../docs/restaurant-logo-originals/combined-integration-plan-20261207.json',import.meta.url),'utf8'));
const coords=new Map(restaurantCoordinateRows.map(([slug,name,address,lat,lon])=>[slug,[lon,lat]]));
const output=process.env.FYSEN_QA_OUTPUT_DIR;
mkdirSync(output,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true,chromiumSandbox:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const result=[];
try {
 for(const [name,width,height] of [['mobile',390,844],['ipad-portrait',820,1180],['ipad-landscape',1180,820]]){
  const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1,locale:'nb-NO'});
  try {
   // Use the real sandbox runtime and real MapLibre; replace external geography only.
   await context.route('https://tiles.openfreemap.org/styles/liberty',route=>route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},json:{version:8,sources:{},glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',layers:[{id:'background',type:'background',paint:{'background-color':'#f5f2ec'}}]}}));
   await context.route('**/api/restaurants/menu?*',route=>route.fulfill({json:{items:[],tastingMenus:[],realtime:false}}));
   const page=await context.newPage();
   const response=await page.goto('http://127.0.0.1:3000/kart',{waitUntil:'domcontentloaded',timeout:60000});
   assert.equal(response?.status(),200);
   const iframe=page.locator('iframe[title="Fysens restaurantkart"]');
   await iframe.waitFor({state:'visible'});
   const map=page.frameLocator('iframe[title="Fysens restaurantkart"]');
   await map.locator('#status').waitFor({state:'hidden',timeout:45000});
   const send=async message=>iframe.evaluate((el,msg)=>el.contentWindow.postMessage(msg,'*'),message);
   const rows=name==='mobile'?plan.cards:plan.cards.filter(r=>['feniqia-oslo','haandtryk-skippergata-oslo','kai-sushi-hasle-oslo','aura-oscars-gate-oslo','brasserie-blanche-oslo','sushi-rose-majorstua-oslo'].includes(r.slug));
   for(const r of rows){
    const center=coords.get(r.slug);assert.ok(center,r.slug);
    await send({type:'fysen-map-highlight',slug:r.slug});
    await send({type:'fysen-map-area',center,zoom:18.5});
    const pin=map.getByRole('button',{name:r.name,exact:true});
    if(r.marker){
     await pin.waitFor({state:'visible',timeout:15000});
     const im=pin.locator('img');
     assert.ok(await im.evaluate(async img=>{await img.decode();return img.naturalWidth>0}),r.slug);
     assert.ok((await im.getAttribute('src')).endsWith(r.marker.publicPath),r.slug);
     assert.equal(await pin.getAttribute('data-backing'),r.marker.backing,r.slug);
     const visual=await pin.evaluate(el=>({width:el.offsetWidth,height:el.offsetHeight,bg:getComputedStyle(el).backgroundColor,fit:getComputedStyle(el.querySelector('img')).objectFit}));
     assert.equal(visual.fit,'contain');assert.ok(visual.width>=40&&visual.width<=56&&visual.height>=25&&visual.height<=40,JSON.stringify(visual));
     assert.equal(visual.bg,r.marker.backing==='dark'?'rgb(36, 36, 36)':'rgb(245, 244, 237)');
     if(['feniqia-oslo','haandtryk-skippergata-oslo','kai-sushi-hasle-oslo','aura-oscars-gate-oslo'].includes(r.slug))await pin.screenshot({path:output+'/'+name+'-'+r.slug+'.png'});
     await pin.click();
     const card=page.locator('article[aria-labelledby=restaurant-page-title]');
     await card.getByRole('heading',{name:r.name,exact:true}).waitFor({state:'visible',timeout:15000});
     await card.getByRole('button',{name:'Lukk restaurantsiden'}).click();
     await card.waitFor({state:'hidden'});
     result.push({viewport:name,slug:r.slug,marker:'logo',status:'passed'});
    }else{
     // Registry proof also established no marker art. Confirm none appears in the real frame.
     await pin.waitFor({state:'hidden'});
     result.push({viewport:name,slug:r.slug,marker:'fallback-no-logo',status:'passed'});
    }
   }
   await send({type:'fysen-map-area',center:[10.752,59.921],zoom:13.1});
   await map.locator('button.fysen-logo-pin').first().waitFor({state:'hidden',timeout:15000});
  }finally{await context.close()}
 }
}finally{await browser.close();writeFileSync(output+'/map-results.json',JSON.stringify(result,null,2))}
assert.equal(result.length,52);
console.log('PASS 52 map viewport combinations; real sandbox + MapLibre, simulated background geography; no deployment.');
