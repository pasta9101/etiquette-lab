import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {DatabaseSync} from 'node:sqlite';
import {Script} from 'node:vm';
import {calculateBill} from '../public/js/bill-splitter.js';
const source=await readFile('dist/server/index.js','utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const sqlite=new DatabaseSync(':memory:');sqlite.exec(await readFile('drizzle/0000_votes.sql','utf8'));
sqlite.exec("INSERT INTO votes (poll,voter,choice) VALUES ('legacy','legacy-browser',0)");
sqlite.exec(await readFile('drizzle/0001_optional_location.sql','utf8'));
sqlite.exec(await readFile('drizzle/0002_other_answers.sql','utf8'));
sqlite.exec('PRAGMA foreign_keys=ON');
sqlite.exec(await readFile('drizzle/0003_discussion.sql','utf8'));
assert.deepEqual({...sqlite.prepare("SELECT country,region FROM votes WHERE poll='legacy'").get()},{country:null,region:null});
const DB={prepare(sql){let args=[];const statement=sqlite.prepare(sql);return {bind(...a){args=a;return this},async run(){return statement.run(...args)},async all(){return {results:statement.all(...args)}},async first(){return statement.get(...args)||null}}}};
const origin='https://example.test';
const req=(path,init={})=>new Request(origin+path,init);
const contentPaths=['/tools/dinner-party-questions','/guides/left-lane-at-speed-limit','/guides/walking-etiquette-shared-spaces','/poll/walking-side','/','/about','/privacy','/contact','/methodology','/terms','/poll/split-bill','/poll/read-receipt','/poll/left-lane','/category/driving','/category/dining','/category/friendship','/category/work','/category/public-spaces','/category/digital-life','/tools/split-bill','/guides','/guides/split-the-bill-fairly','/guides/set-a-clear-response-boundary','/guides/ask-before-posting-photos'];
const links=new Set();
for(const path of contentPaths){const r=await worker.fetch(req(path),{DB});assert.equal(r.status,200,path);const html=await r.text();assert.ok(!/[가-힣]/.test(html),path+' is English');for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(m[1]);for(const m of html.matchAll(/href="(\/[^"\s]*)"/g))links.add(m[1].split('#')[0]);}
const ASSETS={async fetch(request){try{const bytes=await readFile('public'+new URL(request.url).pathname);return new Response(bytes,{headers:{'Content-Type':'image/png'}});}catch{return new Response('Not found',{status:404});}}};
for(const path of links)assert.equal((await worker.fetch(req(path||'/'),{DB,ASSETS})).status,200,'Internal link: '+path);
const sitemap=await (await worker.fetch(req('/sitemap.xml'),{DB})).text();for(const path of contentPaths.filter(p=>p.startsWith('/guides')))assert.ok(sitemap.includes(path),'Sitemap: '+path);
assert.equal((await worker.fetch(req('/missing'),{DB})).status,404);
assert.equal((await worker.fetch(req('/api/polls/not-real'),{DB})).status,404);
let r=await worker.fetch(req('/api/polls/split-bill'),{DB});let d=await r.json();assert.equal(d.total,0);const cookie=r.headers.get('set-cookie').split(';')[0];
const vote=(choice,cookieHeader=cookie,extra={},location={})=>worker.fetch(req('/api/polls/split-bill',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Cookie:cookieHeader,...extra},body:JSON.stringify({choice,...location})}),{DB});
for(const missingCookie of ['', 'ml_voter=not-a-valid-identifier']){
 const blocked=await vote(0,missingCookie);
 assert.equal(blocked.status,428,'Voting requires a usable response-control cookie');
 assert.equal((await blocked.json()).code,'cookies_required');
}
assert.equal((await(await worker.fetch(req('/api/polls/split-bill'),{DB})).json()).total,0,'Cookie-less requests never add a vote');
r=await vote(1);assert.equal(r.status,200);d=await r.json();assert.deepEqual(d.counts,[0,1,0,0]);assert.equal(d.choiceKnown,true);
await Promise.all([vote(0),vote(3,cookie,{}, {other:'A second tab cannot change my vote.'})]);
d=await(await worker.fetch(req('/api/polls/split-bill',{headers:{Cookie:cookie}}),{DB})).json();
assert.equal(d.total,1,'Concurrent repeat submissions cannot add votes');assert.equal(d.choice,1,'The original answer is preserved');
await vote(2);d=await (await worker.fetch(req('/api/polls/split-bill',{headers:{Cookie:cookie}}),{DB})).json();assert.equal(d.total,1);assert.equal(d.choice,1);
r=await vote(2,'ml_voter=12345678-1234-1234-1234-123456789abc');d=await r.json();assert.equal(d.total,2);assert.deepEqual(d.counts,[0,1,1,0]);
assert.equal((await vote(5)).status,400);assert.equal((await vote(0,cookie,{Origin:'https://bad.test'})).status,403);assert.equal((await worker.fetch(req('/api/polls/split-bill'),{})).status,503);
assert.equal((await worker.fetch(req('/sitemap.xml'),{DB})).status,200);
const home=await (await worker.fetch(req('/'),{DB})).text();
assert.equal((home.match(/class="spotlight"/g)||[]).length,1);
assert.equal((home.match(/class="mini-poll"/g)||[]).length,1);
assert.ok(home.includes('Popular dilemmas'));
assert.ok(home.includes('2 responses'));
assert.equal((home.match(/class="category-tile"/g)||[]).length,6);
assert.ok(home.indexOf('id="categories"')>home.indexOf('id="surveys"'));
assert.ok(home.includes('/images/highway-night-photo.jpg'));
assert.equal((home.match(/type="radio"/g)||[]).length,4,'Vote directly on the homepage');
assert.ok(home.includes('id="after-vote" hidden'));
assert.ok(home.includes('class="poll-context" hidden'));
assert.ok(home.includes('property="og:image"'));
assert.ok(home.includes('"@type":"WebSite"'));
let assetRequest;const imageResult=await worker.fetch(req('/images/left-lane-hero.jpg'),{ASSETS:{fetch(request){assetRequest=request.url;return new Response('image',{headers:{'Content-Type':'image/jpeg'}})}}});assert.equal(imageResult.status,200);assert.equal(assetRequest,origin+'/images/left-lane-hero.jpg');
assert.ok(home.includes('ca-pub-1008221926775756'));
assert.ok((await (await worker.fetch(req('/ads.txt'),{DB})).text()).includes('pub-1008221926775756'));
r=await vote(0,'ml_voter=22345678-1234-1234-1234-123456789abc',{}, {country:'US',region:'GA'});
assert.equal(r.status,200);
assert.deepEqual({...sqlite.prepare("SELECT country,region FROM votes_v2 WHERE voter=?").get('22345678-1234-1234-1234-123456789abc')},{country:'US',region:'GA'});
d=await r.json();assert.ok(!('country' in d)&&!('region' in d));
r=await vote(2,'ml_voter=32345678-1234-1234-1234-123456789abc',{}, {country:'KR'});
assert.equal(r.status,200);
assert.equal(sqlite.prepare("SELECT region FROM votes_v2 WHERE voter=?").get('32345678-1234-1234-1234-123456789abc').region,null);
for(const location of [{country:'ZZ'},{country:'US',region:'ZZ'},{country:'KR',region:'GA'},{region:'GA'},{country:42}])assert.equal((await vote(0,'ml_voter=42345678-1234-1234-1234-123456789abc',{},location)).status,400);
await vote(0,cookie,{}, {country:'US',region:'CA'});
assert.deepEqual({...sqlite.prepare("SELECT country,region FROM votes_v2 WHERE voter=?").get(cookie.slice('ml_voter='.length))},{country:null,region:null},'Duplicate submission cannot change location');
const pollHtml=await (await worker.fetch(req('/poll/left-lane'),{DB})).text();
assert.equal((pollHtml.match(/type="radio"/g)||[]).length,4);
assert.ok(pollHtml.includes('value="3"'));
assert.ok(pollHtml.includes('Your answer (optional)'));
assert.ok(pollHtml.includes('id="submit-vote"'));
// Execute the emitted browser code; syntax-only checks miss missing bundler helpers.
const browserElements=new Map();
const fakeElement=()=>({value:'',checked:false,disabled:false,hidden:false,style:{},children:[],listeners:{},textContent:'',addEventListener(type,fn){this.listeners[type]=fn},append(...nodes){this.children.push(...nodes)},replaceChildren(){this.children=[]},setAttribute(key,value){this[key]=value}});
for(const id of ['status','vote-form','vote-country','vote-region','other-field','other-text','submit-vote','state-field','results','share','after-vote','vote-context','share-status','share-fallback','copy-question','discussion','comment-form','comment-name','comment-body','post-comment','discussion-status','comment-list','comments-more','comment-count'])browserElements.set('#'+id,fakeElement());
browserElements.get('#other-field').hidden=true;
const browserRadios=Array.from({length:4},(_,i)=>Object.assign(fakeElement(),{value:String(i)}));
const browserRequests=[];
let copiedText='';let mockPosted=false,mockLiked=false;
const voteScrolls=[];
const otherScrolls=[],resultScrolls=[];
let mobileVote=true,reducedVoteMotion=true,submitBounds={top:840,bottom:890};
browserElements.get('#submit-vote').getBoundingClientRect=()=>submitBounds;
browserElements.get('#submit-vote').scrollIntoView=options=>voteScrolls.push(options);
browserElements.get('#other-field').getBoundingClientRect=()=>({top:900,bottom:1120});
browserElements.get('#other-field').scrollIntoView=options=>otherScrolls.push(options);
browserElements.get('#after-vote').getBoundingClientRect=()=>({top:900,bottom:1500});
browserElements.get('#after-vote').scrollIntoView=options=>resultScrolls.push(options);
const mockComment={id:'11111111-1111-4111-8111-111111111111',name:'Test reader',body:'<script>alert(1)</script>',createdAt:'2026-12-15 12:00:00',likes:0,liked:false};
const browserScript=[...pollHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
const browserContext={window:{innerHeight:664,matchMedia:query=>({matches:query.includes('reduced-motion')?reducedVoteMotion:mobileVote})},document:{querySelector:selector=>browserElements.get(selector),querySelectorAll:()=>browserRadios,createElement:fakeElement},navigator:{clipboard:{async writeText(text){copiedText=text}}},location:{href:origin+'/poll/left-lane'},fetch:async(url,init)=>{
 browserRequests.push({url,init});
 if(url.startsWith('/api/discussions/')){
  if(url.endsWith('/like')){mockLiked=JSON.parse(init.body).liked;return {ok:true,json:async()=>({likes:mockLiked?1:0,liked:mockLiked})};}
  if(init){mockPosted=true;return {ok:true,json:async()=>({posted:true})};}
  return {ok:true,json:async()=>({comments:[mockComment],total:1,canPost:!mockPosted,hasPosted:mockPosted,nextCursor:null})};
 }
 return {ok:true,json:async()=>(init?{counts:[0,0,0,1],total:1,choiceKnown:true,choice:3}:{counts:[0,0,0,0],total:0,choiceKnown:false,choice:null})};
}};
new Script(browserScript).runInNewContext(browserContext);
await new Promise(resolve=>setImmediate(resolve));
assert.equal(browserElements.get('#status').textContent,'');
assert.equal(browserElements.get('#after-vote').hidden,true,'Results and sharing stay hidden before a vote');
assert.equal(browserElements.get('#vote-context').hidden,true,'Explanation stays hidden before a vote');
assert.equal(browserElements.get('#submit-vote').disabled,true);
assert.equal(browserElements.get('#discussion').hidden,true,'Discussion stays hidden before voting');
browserRadios[3].checked=true;browserRadios[3].listeners.change();
assert.equal(browserElements.get('#other-field').hidden,false);
assert.equal(browserElements.get('#submit-vote').disabled,false);
assert.equal(voteScrolls.length,0,'Other reveals its optional explanation before Submit');
assert.equal(otherScrolls.length,1,'The off-screen Other explanation is revealed on mobile');
assert.equal(otherScrolls[0].behavior,'instant','Other respects reduced motion');
assert.ok(browserElements.get('#status').textContent.includes('Press Submit vote'));
browserElements.get('#other-text').value='Wait until the lane is safe.';
assert.equal(browserRequests.length,1,'Selecting an answer does not submit it');
browserRadios[3].checked=false;browserRadios[0].checked=true;browserRadios[0].listeners.change();
assert.equal(browserElements.get('#other-field').hidden,true);
assert.equal(browserElements.get('#other-text').value,'');
assert.equal(voteScrolls.length,1,'A mobile answer reveals the off-screen Submit');
assert.equal(voteScrolls[0].block,'nearest');assert.equal(voteScrolls[0].behavior,'instant','Reduced motion is respected');
reducedVoteMotion=false;browserRadios[0].listeners.change();
assert.equal(voteScrolls[1].behavior,'smooth');
submitBounds={top:500,bottom:550};browserRadios[0].listeners.change();
assert.equal(voteScrolls.length,2,'No scrolling when Submit is already visible');
mobileVote=false;submitBounds={top:840,bottom:890};browserRadios[0].listeners.change();
assert.equal(voteScrolls.length,2,'Desktop selection does not scroll');mobileVote=true;
assert.equal(browserRequests.filter(r=>r.init?.method==='POST').length,0,'Selection and scrolling never submit a vote');
browserRadios[0].checked=false;browserRadios[3].checked=true;browserRadios[3].listeners.change();
browserElements.get('#other-text').value='  Wait for a safe gap.  ';
await browserElements.get('#vote-form').listeners.submit({preventDefault(){}});
assert.equal(browserRequests.filter(r=>r.init?.method==='POST').length,1);
assert.equal(browserRequests[1].init.method,'POST');
assert.deepEqual(JSON.parse(browserRequests[1].init.body),{choice:3,other:'Wait for a safe gap.',country:null,region:null});
assert.equal(browserElements.get('#after-vote').hidden,false,'Results appear after a saved vote');
assert.equal(browserElements.get('#vote-context').hidden,false,'Optional explanation appears after a saved vote');
assert.equal(browserElements.get('#other-field').hidden,true,'Private explanation is cleared after voting');
assert.equal(browserElements.get('#other-text').value,'');
await browserElements.get('#share').onclick();
assert.equal(resultScrolls.length,1,'Only a successful explicit save reveals the results on mobile');
assert.equal(resultScrolls[0].block,'start');
assert.equal(resultScrolls[0].behavior,'smooth');
assert.equal(copiedText,'https://etiquettea.com/poll/left-lane');
await browserElements.get('#copy-question').onclick();
assert.ok(copiedText.includes('A. Move right when it is safe\nB. Stay: I am at the speed limit'));
assert.ok(copiedText.includes('D. Other'));
assert.ok(copiedText.endsWith('https://etiquettea.com/poll/left-lane'));
assert.ok(!copiedText.includes('Wait for a safe gap.'),'Private Other text is never shared');
browserContext.navigator.clipboard.writeText=async()=>{throw Error('Clipboard blocked')};
await browserElements.get('#copy-question').onclick();
assert.equal(browserElements.get('#share-fallback').hidden,false,'Manual copy remains available without clipboard access');
assert.equal(browserElements.get('#share-fallback').value,copiedText);
await new Promise(resolve=>setImmediate(resolve));
assert.equal(browserElements.get('#discussion').hidden,false,'Discussion appears after a saved vote');
assert.equal(browserElements.get('#post-comment').disabled,false);
const shownComment=browserElements.get('#comment-list').children[0];
assert.equal(shownComment.children[1].textContent,'<script>alert(1)</script>','Untrusted comments are plain text');
assert.ok(!('innerHTML' in shownComment.children[1]));
const likeButton=shownComment.children[2].children[0];
await likeButton.onclick();assert.equal(likeButton.textContent,'♥ 1');assert.equal(likeButton['aria-pressed'],'true');
await likeButton.onclick();assert.equal(likeButton.textContent,'♡ 0');
browserElements.get('#comment-name').value='Guest test';browserElements.get('#comment-body').value='A separate public thought.';
await browserElements.get('#comment-form').listeners.submit({preventDefault(){}});
assert.equal(browserElements.get('#comment-form').hidden,true,'One public thought per question');
const publicRequest=browserRequests.find(r=>r.url==='/api/discussions/left-lane'&&r.init?.method==='POST');
assert.deepEqual(JSON.parse(publicRequest.init.body),{name:'Guest test',body:'A separate public thought.'});
assert.ok(!publicRequest.init.body.includes('Wait for a safe gap.'),'Private Other explanation is not a public comment');
const descriptionSet=new Set();
for(const path of contentPaths){
 const html=await(await worker.fetch(req(path),{DB})).text();
 const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
 assert.ok(description,'Description: '+path);
 assert.ok(!descriptionSet.has(description),'Unique description: '+path);descriptionSet.add(description);
 for(const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){
  const data=JSON.parse(m[1]);assert.equal(data['@context'],'https://schema.org');
  assert.ok(!m[1].includes('QAPage'),'A voluntary poll is not a Q&A rich result');
 }
 if(path.startsWith('/poll/')){
  assert.ok(html.includes('aria-label="Breadcrumb"'));
  assert.ok(html.includes('"@type":"BreadcrumbList"'));
 }
}
const otherCookie='ml_voter=52345678-1234-1234-1234-123456789abc';
r=await vote(3,otherCookie,{}, {other:'I would wait for a safe gap.',country:'US',region:'GA'});
assert.equal(r.status,200);d=await r.json();assert.equal(d.choice,3);assert.equal(d.counts[3],1);
assert.ok(!('other_text' in d)&&!('other' in d)&&!('country' in d));
assert.equal(sqlite.prepare("SELECT other_text FROM votes_v2 WHERE voter=?").get(otherCookie.slice(9)).other_text,'I would wait for a safe gap.');
await vote(3,otherCookie,{}, {other:'A changed answer'});
assert.equal(sqlite.prepare("SELECT other_text FROM votes_v2 WHERE voter=?").get(otherCookie.slice(9)).other_text,'I would wait for a safe gap.');
assert.equal((await vote(3,'ml_voter=62345678-1234-1234-1234-123456789abc')).status,200,'Other explanation is optional');
assert.equal((await vote(1,'ml_voter=72345678-1234-1234-1234-123456789abc',{}, {other:'Wrong option'})).status,400);
assert.equal((await vote(3,'ml_voter=72345678-1234-1234-1234-123456789abc',{}, {other:'x'.repeat(241)})).status,400);
assert.equal((await vote(3,'ml_voter=72345678-1234-1234-1234-123456789abc',{}, {other:{text:'invalid'}})).status,400);
const legacyVoter='82345678-1234-1234-1234-123456789abc';
const previousTotal=(await (await worker.fetch(req('/api/polls/split-bill'),{DB})).json()).total;
sqlite.prepare("INSERT INTO votes (poll,voter,choice) VALUES (?,?,?)").run('split-bill',legacyVoter,2);
d=await (await worker.fetch(req('/api/polls/split-bill',{headers:{Cookie:'ml_voter='+legacyVoter}}),{DB})).json();
assert.equal(d.total,previousTotal+1);assert.equal(d.choice,2);assert.equal(d.choiceKnown,true);
await vote(3,'ml_voter='+legacyVoter,{}, {other:'Cannot overwrite a legacy vote'});
assert.equal(sqlite.prepare("SELECT COUNT(*) n FROM votes_v2 WHERE voter=?").get(legacyVoter).n,0);
assert.equal(sqlite.prepare("SELECT choice FROM votes WHERE voter=?").get(legacyVoter).choice,2);
const seed=sqlite.prepare("INSERT INTO votes_v2 (poll,voter,choice) VALUES (?,?,0)");
for(let i=0;i<10;i++)seed.run('left-lane','featured-'+i);
for(let i=0;i<9;i++)seed.run('read-receipt','read-'+i);
for(let i=0;i<8;i++)seed.run('late-friend','late-'+i);
const rankedHome=await (await worker.fetch(req('/'),{DB})).text();
assert.equal((rankedHome.match(/class="mini-poll"/g)||[]).length,2);
assert.ok(rankedHome.indexOf('href="/poll/read-receipt"')<rankedHome.indexOf('href="/poll/late-friend"'));
const rankedList=rankedHome.slice(rankedHome.indexOf('id="surveys"'),rankedHome.indexOf('class="read-more-link"'));
assert.ok(!rankedList.includes('href="/poll/split-bill"'),'Only the top two other questions appear in the popular list');
assert.ok(rankedHome.includes('9 responses')&&rankedHome.includes('8 responses'));

const discussionRequest=(path,body,identity=cookie,extra={})=>worker.fetch(req(path,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Cookie:identity,...extra},body:JSON.stringify(body)}),{DB});
let community=await(await worker.fetch(req('/api/discussions/split-bill',{headers:{Cookie:cookie}}),{DB})).json();
assert.equal(community.canPost,true);assert.equal(community.total,0);
assert.equal((await discussionRequest('/api/discussions/split-bill',{body:'No cookie'},'')).status,428);
const unvotedCookie='ml_voter=92345678-1234-1234-1234-123456789abc';
assert.equal((await discussionRequest('/api/discussions/split-bill',{body:'Must vote first'},unvotedCookie)).status,403);
assert.equal((await discussionRequest('/api/discussions/split-bill',{body:'Bad origin'},cookie,{Origin:'https://bad.test'})).status,403);
for(const invalid of [{body:''},{body:'x'.repeat(801)},{body:[]},{body:'ok',name:42},{body:'ok',name:'x'.repeat(31)}])assert.equal((await discussionRequest('/api/discussions/split-bill',invalid)).status,400);
r=await discussionRequest('/api/discussions/split-bill',{name:'  Reader  ',body:'<img src=x onerror=alert(1)> This is plain text.'});
assert.equal(r.status,200);
await Promise.all([discussionRequest('/api/discussions/split-bill',{body:'Duplicate one'}),discussionRequest('/api/discussions/split-bill',{body:'Duplicate two'})]);
community=await(await worker.fetch(req('/api/discussions/split-bill',{headers:{Cookie:cookie}}),{DB})).json();
assert.equal(community.total,1);assert.equal(community.canPost,false);assert.equal(community.hasPosted,true);
assert.equal(community.comments[0].name,'Reader');assert.ok(community.comments[0].body.startsWith('<img'));
assert.ok(!JSON.stringify(community).includes(cookie.slice(9)),'Public discussion does not disclose voter IDs');
assert.ok(!('voter' in community.comments[0])&&!('country' in community.comments[0])&&!('choice' in community.comments[0]));
const commentId=community.comments[0].id;
const likeUrl='/api/discussions/split-bill/'+commentId+'/like';
r=await discussionRequest(likeUrl,{liked:true});assert.deepEqual(await r.json(),{likes:1,liked:true});
await Promise.all([discussionRequest(likeUrl,{liked:true}),discussionRequest(likeUrl,{liked:true})]);
r=await discussionRequest(likeUrl,{liked:true});assert.deepEqual(await r.json(),{likes:1,liked:true});
r=await discussionRequest(likeUrl,{liked:true},otherCookie);assert.deepEqual(await r.json(),{likes:2,liked:true});
r=await discussionRequest(likeUrl,{liked:false});assert.deepEqual(await r.json(),{likes:1,liked:false});
assert.equal((await discussionRequest(likeUrl,{liked:true},unvotedCookie)).status,403);
assert.equal((await discussionRequest(likeUrl,{liked:'yes'})).status,400);
assert.equal((await discussionRequest('/api/discussions/after-hours/'+commentId+'/like',{liked:true})).status,403);
const insertComment=sqlite.prepare("INSERT INTO poll_comments(id,poll,voter,display_name,body,created_at) VALUES (?,'split-bill',?,'Fixture reader','Local test only','2026-01-01 00:00:00')");
for(let i=0;i<21;i++)insertComment.run('aaaaaaaa-aaaa-4aaa-8aaa-'+String(i).padStart(12,'0'),'local-test-'+i);
const firstPage=await(await worker.fetch(req('/api/discussions/split-bill'),{DB})).json();
assert.equal(firstPage.total,22);assert.equal(firstPage.comments.length,20);assert.ok(firstPage.nextCursor);
const nextPage=await(await worker.fetch(req('/api/discussions/split-bill?before='+encodeURIComponent(firstPage.nextCursor)),{DB})).json();
assert.equal(nextPage.comments.length,2);
assert.equal(new Set([...firstPage.comments,...nextPage.comments].map(c=>c.id)).size,22,'Pagination does not duplicate or skip comments');
assert.equal((await worker.fetch(req('/api/discussions/split-bill?before=bad'),{DB})).status,400);
sqlite.prepare("UPDATE poll_comments SET hidden=1 WHERE id=?").run(commentId);
community=await(await worker.fetch(req('/api/discussions/split-bill'),{DB})).json();
assert.equal(community.total,21);assert.ok(!community.comments.some(c=>c.id===commentId),'Hidden comments are not public');
assert.equal((await discussionRequest(likeUrl,{liked:true})).status,404);
assert.equal((await worker.fetch(req('/api/discussions/missing'),{DB})).status,404);
assert.equal((await worker.fetch(req('/api/discussions/split-bill'),{})).status,503);
assert.ok(home.includes('>E</span>Etiquettea'),'Uppercase E brand mark');
assert.ok(home.includes('id="discussion" hidden'),'No forum clutter before voting');
assert.ok(home.includes('This will be public.'));

const dinner=calculateBill({people:4,drinkers:3,food:140,drinks:60,taxRate:10,tipRate:20});
assert.equal(dinner.total,26000);assert.deepEqual(dinner.amounts,[4550,7150,7150,7150]);
assert.equal(dinner.tax,2000);assert.equal(dinner.tip,4000);
// Half-cent ties must round up for both tax and tip, including decimal rates.
for(const [food,rate,expected] of [[3.75,9.2,35],[6.25,4.56,29],[8.75,9.2,81],[10,16.15,162]]){
 const result=calculateBill({people:3,drinkers:0,food,drinks:0,taxRate:rate,tipRate:rate});
 assert.equal(result.tax,expected);assert.equal(result.tip,expected);
 assert.equal(result.amounts.reduce((a,b)=>a+b,0),result.total);
}
for(const food of [3.74,3.75,3.76]){
 const result=calculateBill({people:1,drinkers:0,food,drinks:0,taxRate:9.2,tipRate:0});
 assert.equal(result.tax,food===3.74?34:35,'Values around a half-cent boundary');
}
for(const changes of [{food:1.001},{drinks:2.005},{taxRate:8.255},{tipRate:20.001}])assert.throws(()=>calculateBill({people:4,drinkers:3,food:140,drinks:60,taxRate:10,tipRate:20,...changes}),/two decimal places/);
for(const people of [1,2,3,7,50])for(const drinkers of [0,people])for(const food of [0,.01,37.59])for(const rate of [0,8.25,100]){
 const result=calculateBill({people,drinkers,food,drinks:drinkers?14.97:0,taxRate:rate,tipRate:20});
 assert.equal(result.amounts.reduce((a,b)=>a+b,0),result.total,'Cent allocations sum exactly to the check');
 assert.ok(result.amounts.every(n=>Number.isInteger(n)&&n>=0));
}
for(const changes of [{people:0},{people:51},{people:2.5},{drinkers:5},{drinkers:-1},{food:-1},{food:NaN},{drinks:Infinity},{taxRate:101},{tipRate:-1},{drinkers:0,drinks:1}])assert.throws(()=>calculateBill({people:4,drinkers:3,food:140,drinks:60,taxRate:10,tipRate:20,...changes}));
const toolHtml=await(await worker.fetch(req('/tools/split-bill'),{DB})).text();
assert.ok(toolHtml.includes('type="module" src="/js/bill-splitter.js?v=20261221-1"'));
assert.ok(toolHtml.includes('Calculations stay in your browser.'));
assert.ok(toolHtml.includes('$45.50')&&toolHtml.includes('$71.50'));
assert.ok(sitemap.includes('/tools/split-bill'));
// Guide URLs remain available, while poll discovery stays focused on voting.
for(const path of contentPaths.filter(p=>!p.startsWith('/guides'))){
 const publicPage=await(await worker.fetch(req(path),{DB})).text();
 assert.ok(!/href=["']\/guides(?:[\/'"])/.test(publicPage),'No guide discovery links on '+path);
}
const feedResponse=await worker.fetch(req('/feed.xml'),{DB});
assert.equal(feedResponse.status,200);assert.ok(feedResponse.headers.get('content-type').includes('application/rss+xml'));
const feed=await feedResponse.text();assert.equal((feed.match(/<item>/g)||[]).length,12);
for(const html of [feed,sitemap,home])assert.ok(html.includes("/tools/dinner-party-questions"));
assert.ok(feed.includes('/tools/split-bill'));assert.ok(!feed.includes('Local test only'));
let scriptAsset;const scriptResponse=await worker.fetch(req('/js/bill-splitter.js'),{ASSETS:{fetch(request){scriptAsset=request.url;return new Response('module',{headers:{'Content-Type':'application/javascript'}})}}});
assert.equal(scriptResponse.status,200);assert.equal(scriptAsset,origin+'/js/bill-splitter.js');
assert.equal((await worker.fetch(req('/favicon.svg'),{DB})).status,200);
assert.ok(home.includes('google-site-verification'));
assert.ok(home.includes('href="https://wa.me/?text='));

// Custom domains receive one edge-injected beacon; only the advanced Worker preview renders its own.
const previewAnalyticsResponse=await worker.fetch(new Request('https://etiquettea.pages.dev/'),{DB});
const previewAnalyticsHtml=await previewAnalyticsResponse.text();
assert.equal((previewAnalyticsHtml.match(/static\.cloudflareinsights\.com/g)||[]).length,1);
const primaryAnalyticsHtml=await(await worker.fetch(new Request('https://etiquettea.com/'),{DB})).text();
assert.equal((primaryAnalyticsHtml.match(/static\.cloudflareinsights\.com/g)||[]).length,0,'Primary host relies on edge injection, preventing duplicate page views');
assert.equal((home.match(/static\.cloudflareinsights\.com/g)||[]).length,0,'Local tests do not send analytics');

console.log('PASS: English pages, embedded scripts, SQL vote counts, persistence across requests, duplicate protection, input and origin validation, honest database failure, 404 and sitemap.');

// Social previews and shared calculator links must match the destination, never bill inputs.
for(const path of ['/tools/split-bill','/guides/split-the-bill-fairly','/poll/split-bill']){
 const html=await(await worker.fetch(req(path),{DB})).text();
 assert.ok(html.includes('property="og:image" content="'+origin+'/images/dinner-bill-social.png"'));
 assert.ok(html.includes('property="og:image:width" content="1200"'));
 assert.ok(!html.includes('Nighttime highway traffic photographed by wang binghua'));
}
assert.ok(toolHtml.includes('Save on Pinterest'));
assert.ok(!toolHtml.includes('assets.pinterest.com/js/pinit.js'),'No third-party Pinterest script');
const pinLink=toolHtml.match(/href="(https:\/\/www.pinterest.com\/pin\/create\/button\/[^" ]+)"/)[1].replaceAll('&amp;','&');
const pinParams=new URL(pinLink).searchParams;
assert.equal(new URL(pinParams.get('url')).pathname,'/tools/split-bill');
assert.equal(pinParams.get('media'),'https://etiquettea.com/images/dinner-bill-pin.png');
for(const [name,width,height] of [['dinner-bill-pin.png',1000,1500],['dinner-bill-social.png',1200,630]]){
 const bytes=await readFile('public/images/'+name);assert.equal(bytes.subarray(1,4).toString(),'PNG');assert.equal(bytes.readUInt32BE(16),width);assert.equal(bytes.readUInt32BE(20),height);
 assert.equal((await worker.fetch(req('/images/'+name),{ASSETS})).status,200);
}
const calculatorNodes=new Map();
const calculatorDocument={querySelector(selector){if(!calculatorNodes.has(selector))calculatorNodes.set(selector,fakeElement());return calculatorNodes.get(selector);},createElement:fakeElement};
const calculatorInput={people:4,drinkers:3,food:381.91,drinks:60,taxRate:10,tipRate:20,feeMode:'rates',taxAmount:20,tipAmount:40};
const calculatorFields=Object.fromEntries(Object.keys(calculatorInput).map(key=>{const field=fakeElement();Object.defineProperty(field,'value',{get:()=>String(calculatorInput[key]),set:value=>{calculatorInput[key]=value;}});return [key,field];}));
calculatorDocument.querySelector('#bill-form').elements={namedItem:key=>calculatorFields[key]};
let calculatorShared=null,calculatorCopied='';
const calculatorNavigator={clipboard:{async writeText(text){calculatorCopied=text;}}};
const calculatorCode=await readFile('public/js/bill-splitter.js','utf8');
new Script(calculatorCode.replace('export function calculateBill','function calculateBill')).runInNewContext({document:calculatorDocument,navigator:calculatorNavigator});
// A range cannot tell friends who pays a remainder cent. Copy every exact allocation.
Object.assign(calculatorInput,{people:3,drinkers:0,food:10,drinks:0,taxRate:0,tipRate:0});
calculatorNodes.get('#bill-form').listeners.submit({preventDefault(){}});
await calculatorNodes.get('#bill-copy').onclick();
assert.ok(calculatorCopied.includes('Person 1 (No drinks): $3.34'));
assert.ok(calculatorCopied.includes('Person 2 (No drinks): $3.33'));
assert.ok(calculatorCopied.includes('Person 3 (No drinks): $3.33'));
assert.ok(calculatorCopied.includes('Total: $10.00'));
Object.assign(calculatorInput,{people:4,drinkers:3,food:381.91,drinks:60,taxRate:10,tipRate:20});
calculatorNodes.get('#bill-form').listeners.submit({preventDefault(){}});
await calculatorNodes.get('#bill-share').onclick();
assert.equal(new URL(calculatorCopied).pathname,'/tools/split-bill');assert.ok(!calculatorCopied.includes('381.91'));
calculatorNavigator.share=async payload=>{calculatorShared=payload;};
await calculatorNodes.get('#bill-share').onclick();assert.equal(calculatorShared.url,calculatorCopied);assert.ok(!JSON.stringify(calculatorShared).includes('381.91'));
calculatorNavigator.share=async()=>{const error=Error('Cancelled');error.name='AbortError';throw error;};
await calculatorNodes.get('#bill-share').onclick();assert.equal(calculatorNodes.get('#bill-share-fallback').hidden,true);
delete calculatorNavigator.share;calculatorNavigator.clipboard.writeText=async()=>{throw Error('Blocked');};
await calculatorNodes.get('#bill-share').onclick();assert.equal(calculatorNodes.get('#bill-share-fallback').value,calculatorCopied);assert.equal(calculatorNodes.get('#bill-share-fallback').hidden,false);
// Exact receipt amounts preserve the check total and explain the selected allocation.
Object.assign(calculatorInput,{feeMode:'amounts',people:4,drinkers:3,food:140,drinks:60,taxAmount:18.37,tipAmount:35,taxRate:'',tipRate:''});
calculatorFields.feeMode.listeners.change();
assert.equal(calculatorFields.taxRate.disabled,true);assert.equal(calculatorFields.taxAmount.disabled,false);
assert.equal(calculatorNodes.get('#bill-rate-inputs').hidden,true);assert.equal(calculatorNodes.get('#bill-amount-inputs').hidden,false);
assert.equal(calculatorNodes.get('#bill-result').hidden,true);
calculatorNodes.get('#bill-form').listeners.submit({preventDefault(){}});
assert.equal(calculatorNodes.get('#bill-total').textContent,'$253.37');
assert.ok(calculatorNodes.get('#bill-fee-note').textContent.startsWith('Exact tax and tip'));
calculatorNavigator.clipboard.writeText=async text=>{calculatorCopied=text;};
await calculatorNodes.get('#bill-copy').onclick();
for(const line of ['Tax: $18.37','Tip: $35.00','Person 1 (No drinks): $44.34','Person 4 (Shares drinks): $69.67'])assert.ok(calculatorCopied.includes(line));
calculatorInput.taxAmount='';calculatorNodes.get('#bill-form').listeners.submit({preventDefault(){}});
assert.equal(calculatorNodes.get('#bill-result').hidden,true);assert.equal(calculatorNodes.get('#bill-copy').disabled,true);
assert.ok(calculatorNodes.get('#bill-error').textContent.includes('Complete each active field'));
Object.assign(calculatorInput,{feeMode:'rates',taxRate:10,tipRate:20,taxAmount:'',tipAmount:''});
calculatorFields.feeMode.listeners.change();
assert.equal(calculatorFields.taxRate.disabled,false);assert.equal(calculatorFields.taxAmount.disabled,true);
calculatorNodes.get('#bill-form').listeners.submit({preventDefault(){}});
assert.equal(calculatorNodes.get('#bill-total').textContent,'$260.00');
console.log('PASS: relevant social images, Pinterest destination, exact image sizes, native share/copy/cancel and private-input isolation.');

// A new question starts without synthetic participation and remains separate from popularity.
const walking=await(await worker.fetch(req('/api/polls/walking-side'),{DB})).json();assert.equal(walking.total,0);assert.deepEqual(walking.counts,[0,0,0,0]);
const walkingPage=await(await worker.fetch(req('/poll/walking-side'),{DB})).text();
assert.equal((walkingPage.match(/type="radio"/g)||[]).length,4);
assert.ok(walkingPage.includes('On the left')&&walkingPage.includes('In the middle')&&walkingPage.includes('On the right'));
assert.ok(!walkingPage.includes('undefined'));
assert.ok(home.includes('id="walking-question"')&&home.includes('New question'));
assert.ok(sitemap.includes('/poll/walking-side')&&feed.includes('/poll/walking-side'));
const walkingCookie='ml_voter=aaaaaaaa-aaaa-4aaa-8aaa-ffffffffffff';
const localWalkingVote=await worker.fetch(req('/api/polls/walking-side',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Cookie:walkingCookie},body:JSON.stringify({choice:1})}),{DB});
assert.equal(localWalkingVote.status,200);assert.deepEqual((await localWalkingVote.json()).counts,[0,1,0,0]);
console.log('PASS: new shared-space walking question, homepage discovery, empty real counts, existing vote controls, RSS and sitemap.');

assert.ok(walkingPage.includes('/images/walking-side-social.png'));
for(const [name,width,height] of [['walking-side-pin.png',1000,1500],['walking-side-social.png',1200,630]]){const bytes=await readFile('public/images/'+name);assert.equal(bytes.readUInt32BE(16),width);assert.equal(bytes.readUInt32BE(20),height);}
assert.ok(walkingPage.includes('hallways')&&walkingPage.includes('bus aisles'));

const walkingGuideHtml=await(await worker.fetch(req('/guides/walking-etiquette-shared-spaces'),{DB})).text();
assert.ok(walkingGuideHtml.includes('Published Dec 16, 2026'));
assert.ok(!walkingGuideHtml.includes('Published Dec 14, 2026'));
assert.ok(walkingGuideHtml.includes('/images/walking-side-social.png'));
assert.ok(walkingGuideHtml.includes('https://www.wmata.com/help/help-topics/trip-tools/being-nice-on-metro.html'));
assert.ok(!walkingPage.includes('href="/guides/'),'Poll discovery has no guide links');
assert.ok(!home.includes('href="/guides/'),'Poll discovery has no guide links');
assert.ok(!feed.includes('/guides/'),'RSS promotes questions and tools');
console.log('PASS: preserved walking guide, source links, actual publication date and exact-cent copied allocations.');

const receipt=calculateBill({people:4,drinkers:3,food:140,drinks:60,feeMode:'amounts',taxAmount:18.37,tipAmount:35});
assert.equal(receipt.total,25337);assert.deepEqual(receipt.amounts,[4434,6968,6968,6967]);
for(const people of [1,3,7,50])for(const drinkers of [0,people])for(const food of [.01,37.59,100000])for(const taxAmount of [0,.01,18.37,100000]){
 const r=calculateBill({people,drinkers,food,drinks:drinkers?14.97:0,feeMode:'amounts',taxAmount,tipAmount:7.13});
 assert.equal(r.amounts.reduce((a,b)=>a+b,0),r.total);assert.equal(r.tax,Math.round(taxAmount*100));assert.equal(r.tip,713);
}
for(const changes of [{taxAmount:-1},{tipAmount:Infinity},{taxAmount:1.001},{tipAmount:100001},{feeMode:'unknown'}])assert.throws(()=>calculateBill({people:3,drinkers:0,food:10,drinks:0,feeMode:'amounts',taxAmount:1,tipAmount:2,...changes}));
assert.throws(()=>calculateBill({people:3,drinkers:0,food:0,drinks:0,feeMode:'amounts',taxAmount:1,tipAmount:0}),/subtotal/);
assert.deepEqual(calculateBill({people:3,drinkers:0,food:0,drinks:0,feeMode:'amounts',taxAmount:0,tipAmount:0}).amounts,[0,0,0]);
assert.ok(toolHtml.includes('Exact amounts (USD)')&&toolHtml.includes('Tax total from receipt (USD)'));
console.log('PASS: exact receipt amounts, cent conservation, mode switching, blank-field rejection and private sharing.');

const drivingGuide=await(await worker.fetch(req('/guides/left-lane-at-speed-limit'),{DB})).text();
assert.ok(drivingGuide.includes('Published Dec 18, 2026'));
assert.ok(drivingGuide.includes('/images/highway-night-photo.jpg'));
assert.ok(!home.includes('href="/guides/'),'Poll discovery has no guide links');
assert.ok(!pollHtml.includes('href="/guides/'),'Poll discovery has no guide links');
assert.ok(sitemap.includes('/guides/left-lane-at-speed-limit')&&!feed.includes('/guides/left-lane-at-speed-limit'));
for(const id of ['lane-use','safe-return','changed-conditions'])assert.ok(drivingGuide.includes('href="#'+id+'"')&&drivingGuide.includes('id="'+id+'"'),'Guide jump target '+id);
assert.ok(drivingGuide.includes('https://dds.georgia.gov/section-5-continued-keep-right-except-pass'));
assert.ok(drivingGuide.includes('Official sources checked December 18, 2026'));
console.log('PASS: driving guide publication, source links, valid jump targets, preserved guide URLs, poll-first discovery and sitemap.');

// Guides can be shared before voting; shared payloads contain public metadata only.
const {guides:sharingGuides}=await import('../guides.mjs');
for(const g of sharingGuides){
 const html=await(await worker.fetch(req('/guides/'+g.id),{DB})).text();
 assert.ok(html.includes('A practical first step')&&html.includes(g.takeaway));
 assert.ok(html.includes('Updated '+g.updated));
 if(g.id==='walking-etiquette-shared-spaces')assert.ok(html.includes('which side of the sidewalk or hallway?')&&html.includes('could we share the path?'));
 assert.ok(html.includes('data-guide-url="https://etiquettea.com/guides/'+g.id+'"'));
 assert.ok(html.includes('/js/guide-sharing.js?v=20261219-2'));
 const whatsapp=html.match(/href="(https:\/\/wa.me\/\?text=[^"]+)"/)[1].replaceAll('&amp;','&');
 assert.equal(new URL(whatsapp).searchParams.get('text'),g.title+'\nhttps://etiquettea.com/guides/'+g.id);
}
const guideNodes=new Map();
for(const key of ['[data-share-guide]','[data-copy-guide]','[data-share-status]','[data-share-fallback]'])guideNodes.set(key,fakeElement());
const publicGuideUrl='https://etiquettea.com/guides/split-the-bill-fairly';
const guidePanel={getAttribute:key=>({'data-guide-url':publicGuideUrl,'data-guide-title':'How to split a dinner bill fairly'}[key]),querySelector:key=>guideNodes.get(key)};
const guideClipboard=[];let guidePayload;
const guideNavigator={clipboard:{writeText:async text=>{guideClipboard.push(text);}}};
const guideScript=await readFile('public/js/guide-sharing.js','utf8');
new Script(guideScript).runInNewContext({document:{querySelector:()=>guidePanel,cookie:'ml_voter=PRIVATE_COOKIE'},navigator:guideNavigator,location:{href:publicGuideUrl+'?other=PRIVATE_EXPLANATION&country=PRIVATE_LOCATION#private'}});
await guideNodes.get('[data-copy-guide]').onclick();assert.equal(guideClipboard.at(-1),publicGuideUrl);
assert.equal(guideNodes.get('[data-share-status]').textContent,'Guide link ready below.');
assert.equal(guideNodes.get('[data-share-fallback]').hidden,false);assert.equal(guideNodes.get('[data-share-fallback]').value,publicGuideUrl);
await guideNodes.get('[data-share-guide]').onclick();assert.equal(guideClipboard.at(-1),publicGuideUrl,'Unsupported native share copies the clean link');
guideNavigator.share=async data=>{guidePayload=data;};
await guideNodes.get('[data-share-guide]').onclick();assert.equal(guidePayload.url,publicGuideUrl);
assert.deepEqual(Object.keys(guidePayload).sort(),['title','url']);assert.ok(!JSON.stringify(guidePayload).includes('PRIVATE_'));
guideNavigator.share=async()=>{const error=Error('Cancel');error.name='AbortError';throw error;};
await guideNodes.get('[data-share-guide]').onclick();
assert.equal(guideNodes.get('[data-share-fallback]').hidden,true);assert.equal(guideNodes.get('[data-share-status]').textContent,'');assert.equal(guideNodes.get('[data-share-guide]').disabled,false);
guideNavigator.share=async()=>{throw Error('Blocked');};
await guideNodes.get('[data-share-guide]').onclick();assert.equal(guideNodes.get('[data-share-fallback]').value,publicGuideUrl);assert.equal(guideNodes.get('[data-share-fallback]').hidden,false);
delete guideNavigator.share;delete guideNavigator.clipboard;
await guideNodes.get('[data-copy-guide]').onclick();assert.equal(guideNodes.get('[data-share-fallback]').value,publicGuideUrl);assert.equal(guideNodes.get('[data-share-fallback]').hidden,false);
assert.equal((await worker.fetch(req('/js/guide-sharing.js?v=20261219-2'),{ASSETS})).status,200);
console.log('PASS: five guide summaries, clean public links, WhatsApp drafts, native share/copy/cancel and manual fallback.');

// Public poll summaries use real aggregate HTML without a vote, cookie, or JavaScript.
sqlite.exec('SAVEPOINT public_summary');
try{
 sqlite.exec("DELETE FROM votes WHERE poll='left-lane'; DELETE FROM votes_v2 WHERE poll='left-lane'");
 const emptySummary=await(await worker.fetch(req('/poll/left-lane'),{DB})).text();
 assert.ok(emptySummary.includes('No responses yet.'));
 assert.ok(!emptySummary.match(/<details id="public-results"[\s\S]*?<\/details>/)[0].includes('%'));
 sqlite.prepare('INSERT INTO votes(poll,voter,choice) VALUES (?,?,?)').run('left-lane','summary-legacy',1);
 sqlite.prepare('INSERT INTO votes_v2(poll,voter,choice,country,other_text) VALUES (?,?,?,?,?)').run('left-lane','summary-legacy',2,'US','PRIVATE_SUMMARY_EXPLANATION');
 sqlite.prepare('INSERT INTO votes_v2(poll,voter,choice) VALUES (?,?,?)').run('left-lane','summary-second',0);
 sqlite.prepare('INSERT INTO votes_v2(poll,voter,choice) VALUES (?,?,?)').run('left-lane','summary-third',2);
 const response=await worker.fetch(req('/poll/left-lane'),{DB});
 assert.equal(response.status,200);assert.equal(response.headers.get('set-cookie'),null);
 const html=await response.text();
 const publicDetails=html.match(/<details id="public-results"[\s\S]*?<\/details>/)[0];
 assert.ok(publicDetails.startsWith('<details id="public-results" class="public-results">'),'Optional breakdown is collapsed and accessible to everyone');
 assert.ok(publicDetails.includes('3 responses'));
 assert.ok(publicDetails.includes('Move right when it is safe</span>: <strong>33%</strong> (1 vote)'));
 assert.ok(publicDetails.includes('It depends on signs and conditions</span>: <strong>67%</strong> (2 votes)'));
 assert.ok(publicDetails.includes('Stay: I am at the speed limit</span>: <strong>0%</strong> (0 votes)'));
 assert.ok(!html.includes('PRIVATE_SUMMARY_EXPLANATION')&&!html.includes('summary-legacy'),'No private explanation or voter identifier in public HTML');
 assert.ok(html.includes('id="after-vote" hidden'),'Default interactive results remain vote-first');
 assert.ok(html.indexOf('id="vote-form"')<html.indexOf('id="poll-summary-title"'),'Summary follows the voting form');
 assert.ok(html.includes('rel="canonical" href="'+origin+'/poll/left-lane"'),'Test origin is retained in the canonical URL');
 const botHtml=await(await worker.fetch(req('/poll/left-lane',{headers:{'User-Agent':'Googlebot'}}),{DB})).text();
 assert.equal(botHtml,html,'Readers and crawlers receive the same content');
 const apiTotals=await(await worker.fetch(req('/api/polls/left-lane'),{DB})).json();
 assert.deepEqual(apiTotals.counts,[1,0,2,0]);assert.equal(apiTotals.total,3,'Legacy and current votes are deduplicated consistently');
 for(const env of [{},{DB:{prepare(){throw Error('Database unavailable');}}}]){
  const fallback=await worker.fetch(req('/poll/left-lane'),env);assert.equal(fallback.status,200);
  const fallbackHtml=await fallback.text();assert.ok(fallbackHtml.includes('Current responses are temporarily unavailable.'));
  assert.ok(!fallbackHtml.match(/<details id="public-results"[\s\S]*?<\/details>/)[0].includes('%'),'An outage is not represented as zero votes');
 }
 assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM votes_v2 WHERE poll='left-lane'").get().n,3,'Rendering never adds votes');
}finally{sqlite.exec('ROLLBACK TO public_summary; RELEASE public_summary');}
const {polls:summaryPolls}=await import('../content-en.mjs');
for(const p of summaryPolls){
 const html=await(await worker.fetch(req('/poll/'+p.id),{DB})).text();
 assert.ok(html.includes('id="poll-summary-title"')&&html.includes('id="public-results"'),p.id+' has readable summary and aggregate results');
 assert.ok(sitemap.includes('/poll/'+p.id),p.id+' is in the sitemap');
 assert.ok(html.includes('rel="canonical" href="'+origin+'/poll/'+p.id+'"'),p.id+' has a dedicated canonical URL');
}
console.log('PASS: server-rendered poll summaries, real percentages, legacy deduplication, empty/outage states, private-data isolation and identical crawler/reader content.');

// The next-question route visits the entire catalog before repeating.
const journeySeen=new Set();
let journeyId=summaryPolls[0].id;
for(let i=0;i<summaryPolls.length;i++){
 assert.ok(!journeySeen.has(journeyId),'No two-question or premature loop');
 journeySeen.add(journeyId);
 const html=await(await worker.fetch(req('/poll/'+journeyId),{DB})).text();
 assert.ok(html.includes('class="other-continue" href="#submit-vote"'),'Other offers an explicit route to Submit');
 assert.ok(html.includes('You can leave this blank.'),'Other remains optional');
 const card=html.match(/<a class="next-question" href="\/poll\/([^"]+)">([\s\S]*?)<\/a>/);
 assert.ok(card,'A named next-question card is present');
 assert.ok(card[2].includes('<strong>')&&card[2].includes('Choose your answer'),'The card explains its destination and next action');
 assert.ok(summaryPolls.some(p=>p.id===card[1]),'Next question exists');
 assert.ok(html.indexOf('id="after-vote" hidden')<html.indexOf('class="next-question"'),'The card is in the post-vote area');
 journeyId=card[1];
}
assert.equal(journeySeen.size,summaryPolls.length);
assert.equal(journeyId,summaryPolls[0].id,'The complete catalog forms one cycle');
console.log('PASS: every question is reached before repeating; Other has a visible submission path; mobile successful saves reveal results.');

// Every question is discoverable from one real HTML directory, even without JS or DB.
const directoryResponse=await worker.fetch(req('/polls'),{});
assert.equal(directoryResponse.status,200);
const directoryHtml=await directoryResponse.text();
assert.ok(directoryHtml.includes('<h1>Explore etiquette polls</h1>'));
assert.ok(directoryHtml.includes('<title>Explore social etiquette polls by topic'));
assert.ok(directoryHtml.includes('rel="canonical" href="'+origin+'/polls"'));
assert.ok(directoryHtml.includes('aria-label="Breadcrumb"'));
assert.ok(sitemap.includes('<loc>'+origin+'/polls</loc>'));
assert.equal((directoryHtml.match(/<li data-poll-entry /g)||[]).length,summaryPolls.length);
assert.ok(!/<li data-poll-entry [^>]*\bhidden\b/.test(directoryHtml),'All links are visible without scripting');
for(const p of summaryPolls)assert.ok(directoryHtml.includes('class="directory-card" href="/poll/'+p.id+'"'),'Directory link: '+p.id);
assert.ok(home.includes('href="/polls">Explore polls')&&home.includes('Browse all 10 questions'));
assert.ok(directoryHtml.includes('data-directory-controls hidden'),'Hide nonfunctional controls until JS loads');
assert.equal((await worker.fetch(req('/js/poll-directory.js?v=20261220-1'),{ASSETS})).status,200);
assert.equal((await worker.fetch(req('/polls/not-a-page'),{})).status,404);
const directoryFields=new Map();
for(const selector of ['#poll-search','#poll-topic','#poll-reset','#poll-match-count','#poll-no-matches','[data-directory-controls]'])directoryFields.set(selector,fakeElement());
directoryFields.get('[data-directory-controls]').hidden=true;
let searchFocused=false;
directoryFields.get('#poll-search').focus=()=>{searchFocused=true;};
const directoryEntries=summaryPolls.map(p=>({id:p.id,hidden:false,dataset:{category:p.category,search:[p.title,p.intro,p.category,...p.options,'Other'].join(' ')}}));
const directoryRoot={querySelector:selector=>directoryFields.get(selector),querySelectorAll:()=>directoryEntries};
let directoryRequests=0;
const directoryScript=await readFile('public/js/poll-directory.js','utf8');
new Script(directoryScript).runInNewContext({document:{querySelector:()=>directoryRoot},fetch(){directoryRequests++;throw Error('Directory filters must not send requests');}});
const visibleIds=()=>directoryEntries.filter(entry=>!entry.hidden).map(entry=>entry.id);
assert.equal(directoryFields.get('[data-directory-controls]').hidden,false);
assert.equal(visibleIds().length,10);
assert.equal(directoryFields.get('#poll-match-count').textContent,'10 questions');
assert.equal(directoryFields.get('#poll-reset').hidden,true);
directoryFields.get('#poll-search').value='  LEFT   lane  ';
directoryFields.get('#poll-search').listeners.input();
assert.deepEqual(visibleIds(),['left-lane'],'Case and extra spaces do not prevent matching');
assert.equal(directoryFields.get('#poll-match-count').textContent,'1 of 10 questions');
directoryFields.get('#poll-topic').value='Dining';
directoryFields.get('#poll-topic').listeners.change();
assert.deepEqual(visibleIds(),[],'Search and topic constraints combine');
assert.equal(directoryFields.get('#poll-no-matches').hidden,false);
directoryFields.get('#poll-reset').listeners.click();
assert.equal(visibleIds().length,10);assert.equal(searchFocused,true);
assert.equal(directoryFields.get('#poll-no-matches').hidden,true);
directoryFields.get('#poll-topic').value='Public spaces';
directoryFields.get('#poll-topic').listeners.change();
assert.deepEqual(visibleIds(),['walking-side','speakerphone','reclining-seat']);
directoryFields.get('#poll-search').value='speakerphone';
directoryFields.get('#poll-search').listeners.input();
assert.deepEqual(visibleIds(),['speakerphone']);
directoryFields.get('#poll-reset').listeners.click();
directoryFields.get('#poll-search').value='cocktails';
directoryFields.get('#poll-search').listeners.input();
assert.deepEqual(visibleIds(),['split-bill'],'Search includes the scenario, not only its title');
directoryFields.get('#poll-search').value='<img src=x onerror=alert(1)>';
directoryFields.get('#poll-search').listeners.input();
assert.deepEqual(visibleIds(),[]);assert.equal(directoryFields.get('#poll-no-matches').hidden,false);
assert.equal(directoryRequests,0,'Filter input stays local to the current page');
console.log('PASS: crawlable no-JS directory, ten working question links, topic/text filters, empty/reset behavior and private local-only search.');



