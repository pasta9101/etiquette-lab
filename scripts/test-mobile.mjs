// Optional local UI smoke test: install Playwright and Chromium before running.
// All requests are restricted to the disposable local preview, never production.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const launch={headless:true};
if(process.env.ETIQUETTEA_CHROMIUM_MODULE){
 const {default:binary}=await import(process.env.ETIQUETTEA_CHROMIUM_MODULE);
 launch.executablePath=await binary.executablePath();
 // Some serverless binaries disable web security by default, omitting Origin.
 // Keep normal browser origin enforcement for the isolated voting test.
 launch.args=binary.args.filter(arg=>arg!=='--disable-web-security');
}
const server=spawn(process.execPath,['scripts/preview.mjs']);
let browser;
try{
 await Promise.race([once(server.stdout,'data'),once(server,'exit').then(([code])=>{throw Error('Local preview exited: '+code);})]);
 browser=await chromium.launch(launch);
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 await context.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
 await context.addInitScript(()=>{
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.testGuideLink=text;}}});
  Object.defineProperty(navigator,'share',{configurable:true,value:undefined});
 });
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.setViewportSize({width:390,height:844});
 await page.goto('http://127.0.0.1:4173/?utm_source=pinterest&utm_medium=social&utm_campaign=dinner_cards#dinner-cards');
 const target=page.locator('#dinner-cards a');
 const bounds=await target.boundingBox();
 assert.ok(bounds.y>=0&&bounds.y+bounds.height<844);
 await target.click();
 assert.equal(new URL(page.url()).pathname,'/tools/dinner-party-questions');
 await page.goto('http://127.0.0.1:4173/tools/dinner-party-questions?other=SECRET');
 const save=new URL(await page.getByText('Save on Pinterest').getAttribute('href'));
 assert.equal(save.searchParams.get('media'),'https://etiquettea.com/images/dinner-cards-pin.png');
 assert.ok(!save.href.includes('SECRET'));
 await page.setViewportSize({width:320,height:568});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const drawn=new Set();
 for(let i=0;i<12;i++){
  await page.click('#draw-card');
  drawn.add(await page.locator('.deck-card:visible h2').innerText());
 }
 assert.equal(drawn.size,12);
 assert.ok(!(await page.locator('a[href^="https://wa.me"]').getAttribute('href')).includes('SECRET'));
 await page.emulateMedia({media:'print'});
 assert.equal(await page.locator('.deck-card:visible').count(),12);
 if(process.env.DECK_PROOF)await page.pdf({path:process.env.DECK_PROOF,preferCSSPageSize:true});
 await page.emulateMedia({media:'screen'});
 await page.click('#all-cards');
 assert.equal(await page.locator('.deck-card:visible').count(),12);
 console.log('PASS: 12 distinct draws, clean share and all cards printable');
 for(const width of [320,390]){
  await page.setViewportSize({width,height:844});
  for(const path of ['/polls','/contact']){
   await page.goto('http://127.0.0.1:4173'+path+'?other=PRIVATE#PRIVATE');
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(path==='/polls'){
    await page.fill('#poll-search','driving');
    const links=await page.locator('.directory-send a').evaluateAll(nodes=>nodes.map(n=>n.href));
    assert.equal(links.length,20);
    assert.ok(links.every(link=>!decodeURIComponent(link).includes('PRIVATE')&&link.includes('etiquettea.com')));
    assert.ok(await page.locator('.directory-send:visible').count()<10);
    assert.ok(await page.locator('.directory-send:visible').count()>0);
   }else assert.ok((await page.getByText('Email a proposal').getAttribute('href')).startsWith('mailto:'));
  }
 }
 console.log('PASS: private poll invitations and sponsorship inquiry at 320 and 390px');
 for(const path of ['/','/poll/left-lane','/guides/left-lane-at-speed-limit','/poll/walking-side','/guides/walking-etiquette-shared-spaces','/guides/split-the-bill-fairly','/guides/set-a-clear-response-boundary','/guides/ask-before-posting-photos','/tools/split-bill']){
  await page.goto('http://127.0.0.1:4173'+path+(path.startsWith('/guides/')?'?other=PRIVATE_EXPLANATION&country=PRIVATE_LOCATION#private':''));await page.waitForLoadState('networkidle');
  const box=await page.evaluate(()=>({viewport:innerWidth,scroll:document.documentElement.scrollWidth}));
  assert.ok(box.scroll<=box.viewport,'No horizontal overflow: '+path);
  console.log(path,JSON.stringify(box));
  if(path==='/'||path==='/poll/walking-side'){
   const submit=page.getByRole('button',{name:'Submit vote',exact:true}),rect=await submit.boundingBox();
   if(path==='/')assert.ok(rect.y+rect.height<=844,'Homepage Submit fits the first 844px viewport');
   console.log('Submit bounds',JSON.stringify(rect));
   await page.locator('#choices').getByText(path==='/'?'Move right when it is safe':'On the right',{exact:true}).click();
   assert.ok(await submit.isEnabled(),'Selection enables Submit; no vote is submitted');
  }
  if(path.startsWith('/guides/')){
   assert.ok(await page.getByText('A practical first step',{exact:true}).isVisible());
   const expected='https://etiquettea.com'+path;
   await page.getByRole('button',{name:'Copy guide link',exact:true}).click();
   assert.equal(await page.evaluate(()=>window.testGuideLink),expected,'Copy excludes incoming query and fragment');
   assert.equal(await page.locator('[data-share-status]').innerText(),'Guide link ready below.');
   assert.equal(await page.getByRole('textbox',{name:'Guide link to copy',exact:true}).inputValue(),expected);
   assert.ok(await page.getByRole('textbox',{name:'Guide link to copy',exact:true}).isVisible());
   for(const locator of [page.getByRole('button',{name:'Share guide',exact:true}),page.getByRole('button',{name:'Copy guide link',exact:true}),page.getByRole('link',{name:'WhatsApp',exact:true})])assert.ok((await locator.boundingBox()).height>=44,'Guide action touch target');
   const whatsapp=await page.getByRole('link',{name:'WhatsApp',exact:true}).getAttribute('href');
   assert.ok(new URL(whatsapp).searchParams.get('text').endsWith(expected));assert.ok(!whatsapp.includes('PRIVATE_'));
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390,'Sharing actions fit');
  }
  if(path==='/guides/left-lane-at-speed-limit'){
   await page.getByRole('link',{name:'When conditions change',exact:true}).click();
   assert.equal(new URL(page.url()).hash,'#changed-conditions');
   assert.ok(await page.locator('#changed-conditions').isVisible());
   await page.getByRole('link',{name:'left-lane question',exact:true}).click();
   assert.equal(new URL(page.url()).pathname,'/poll/left-lane');
   assert.equal(await page.locator('#choices input[type=radio]').count(),4);
  }
  if(path==='/tools/split-bill'){
   const cta=await page.locator('.tool-poll-link a.primary').evaluate(el=>{const s=getComputedStyle(el);return {color:s.color,background:s.backgroundImage,backgroundColor:s.backgroundColor};});
   const rgb=value=>value.match(/[\d.]+/g).slice(0,3).map(Number);
   const luminance=channels=>channels.map(c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;}).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
   const textL=luminance(rgb(cta.color));
   const backgrounds=cta.background.match(/rgba?\([^)]*\)/g)||[cta.backgroundColor];
   assert.ok(backgrounds.length,'CTA background must be measurable');
   for(const color of backgrounds){const bgL=luminance(rgb(color));assert.ok((Math.max(textL,bgL)+.05)/(Math.min(textL,bgL)+.05)>=4.5,'Poll link contrast stays readable on the mint button');}
   await page.getByLabel('Tax and tip entry',{exact:true}).selectOption('amounts');
   assert.ok(await page.getByRole('spinbutton',{name:'Tax total from receipt (USD)',exact:true}).isEnabled());
   assert.equal(await page.getByRole('spinbutton',{name:'Tax (%)',exact:true}).isVisible(),false);
   for(const [label,value] of [['Tax total from receipt (USD)','18.37'],['Tip total (USD)','35']])await page.getByRole('spinbutton',{name:label,exact:true}).fill(value);
   await page.getByRole('button',{name:'Calculate split',exact:true}).click();
   assert.equal(await page.locator('#bill-total').innerText(),'$253.37');
   assert.match(await page.locator('#bill-even').innerText(),/1 × \$63\.35 and 3 × \$63\.34.*\$19\.01 more/);
   await page.getByText('Per-person breakdown',{exact:true}).click();
   const rows=await page.locator('#bill-rows').innerText();
   for(const amount of ['$44.34','$69.68','$69.67'])assert.ok(rows.includes(amount),'Receipt allocation '+amount);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390,'Expanded results fit');
   if(process.env.ETIQUETTEA_MOBILE_SCREENSHOT)await page.screenshot({path:process.env.ETIQUETTEA_MOBILE_SCREENSHOT,fullPage:true});
   await page.getByLabel('Tax and tip entry',{exact:true}).selectOption('rates');
   assert.equal(await page.locator('#bill-result').isVisible(),false,'Mode switch clears stale results');
   await page.getByRole('button',{name:'Calculate split',exact:true}).click();
   assert.equal(await page.locator('#bill-total').innerText(),'$260.00');
   assert.match(await page.locator('#bill-even').innerText(),/\$65\.00 each.*\$19\.50 more/);
   await page.locator('[name=drinkers]').fill('4');
   await page.getByRole('button',{name:'Calculate split'}).click();
   assert.ok(await page.locator('#bill-even').isHidden());
  }
 }
 // Short phone screens reproduce the actual Reddit feedback. Selection must
 // reveal Submit while keeping an explicit, separate save action.
 const votePosts=[];
 page.on('request',request=>{if(request.method()==='POST'&&new URL(request.url()).pathname.startsWith('/api/polls/'))votePosts.push(request.url());});
 for(const viewport of [{width:390,height:664},{width:320,height:568}]){
  await page.setViewportSize(viewport);
  for(const reducedMotion of ['no-preference','reduce']){
   await page.emulateMedia({reducedMotion});
   for(const path of ['/','/poll/walking-side']){
    await page.goto('http://127.0.0.1:4173'+path);await page.waitForLoadState('networkidle');
    const submit=page.getByRole('button',{name:'Submit vote',exact:true});
    if(path==='/'){const before=await submit.boundingBox();assert.ok(before.y+before.height>viewport.height,'Reproduce off-screen homepage Submit');}
    await page.locator('#choices').getByText(path==='/'?'Move right when it is safe':'On the right',{exact:true}).click();
    await page.waitForFunction(()=>{const r=document.querySelector('#submit-vote').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;});
    assert.ok(await submit.isEnabled());
    assert.ok(await page.locator('#status').innerText().then(text=>text.includes('Press Submit vote')));
    assert.equal(await page.locator('#after-vote').isVisible(),false);
    assert.equal(await page.locator('#choices input:checked').count(),1);
    assert.equal(await page.evaluate(()=>document.activeElement?.name),'answer','Selection does not move keyboard focus');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),viewport.width);
    assert.equal(votePosts.length,0,'Choosing an answer never saves a vote');
    console.log('Selection reveals Submit',path,JSON.stringify(viewport),reducedMotion);
   }
  }
 }
 // Only this separate click saves one vote, exclusively in disposable SQLite.
 const savedResponse=page.waitForResponse(response=>response.request().method()==='POST'&&new URL(response.url()).pathname.startsWith('/api/polls/'));
 await page.getByRole('button',{name:'Submit vote',exact:true}).click();
 const saved=await savedResponse;assert.equal(saved.status(),200,await saved.text());
 await page.getByRole('button',{name:'Vote recorded',exact:true}).waitFor();
 assert.equal(votePosts.length,1);
 assert.ok(await page.locator('#after-vote').isVisible());
 assert.deepEqual(errors,[],'No browser JavaScript errors');
 console.log('PASS: isolated 390x844 rendering, selection, fee mode switching and exact totals. No production requests or submissions.');
}finally{if(browser)await browser.close();server.kill();}
