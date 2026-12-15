import { polls } from '../content-en.mjs';
import { guides } from '../guides.mjs';
// ISO 3166-1 alpha-2 codes; names are provided by the runtime's English region data.
const countryCodes=["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"];
const usStates=[["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"]];
const regionNames=new Intl.DisplayNames(['en'],{type:'region'});
const countries=countryCodes.map(code=>({code,name:regionNames.of(code)})).sort((a,b)=>a.name.localeCompare(b.name,'en'));
const hierarchyCss="\n.featured-grid{display:grid;grid-template-columns:1.15fr 1fr 1fr;gap:18px}\n.featured-card{padding:26px;min-height:300px;border-radius:18px}\n.featured-card h3{font-size:25px;line-height:1.3;letter-spacing:-.7px}\n.featured-card:first-child{background:#17281d;border-color:#497554}\n.featured-card .tag{font-size:12px}\n.more-polls{margin-top:38px}\n.more-polls h2{font-size:18px;letter-spacing:-.3px;margin:0 0 14px;color:#c1cbc3}\n.compact-list{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}\n.compact-card{display:grid;grid-template-columns:90px 1fr 32px;align-items:center;gap:14px;padding:18px 0;border:0;border-top:1px solid #29312b;border-radius:0;background:transparent;box-shadow:none}\n.compact-card:hover{transform:none;background:#101712}\n.compact-card .tag{font-size:11px;color:#99b5a1;font-weight:600}\n.compact-card h3{font-size:16px;line-height:1.5;letter-spacing:0;margin:0;color:#c6cec8;font-weight:600}\n.compact-card p{font-size:13px;margin:5px 0 0;color:#a6b1a9;line-height:1.5}\n.compact-arrow{font-size:17px;color:#9eafa4;text-align:right}\n.guide-home .sectionhead h2{font-size:22px}\n.guide-home .grid{display:block}\n.guide-home .card{background:transparent;border:0;border-top:1px solid #29312b;border-radius:0;padding:18px 0;min-height:0}\n.guide-home .card:hover{transform:none}\n.guide-home .card h3{font-size:17px;margin:5px 0 6px;color:#c6cec8}\n.guide-home .card p{font-size:14px;margin:0}\n.guide-home .card-foot{display:none}\n.location-picker{margin:20px 0;color:#b1bdb3;font-size:14px}\n.location-picker summary{cursor:pointer;padding:10px 0;font-weight:500}\n.location-picker p{font-size:13px;line-height:1.6;margin:6px 0 14px}\n.location-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n.location-grid label{display:flex;flex-direction:column;gap:6px;color:#c6cec8}\n.location-grid select{width:100%;min-width:0;min-height:44px;padding:10px;border:1px solid #3d4c41;border-radius:8px;background:#101712;color:#edf2ee;font:inherit}\n.location-grid select:disabled{opacity:.7}\nselect:focus-visible,summary:focus-visible{outline:3px solid #b8f58b;outline-offset:4px}\n.poll-sources{border-top:1px solid #303630;margin-top:28px;padding-top:12px;font-size:14px;color:#b1bdb3}\n.poll-sources h2{font-size:18px}.poll-sources a{color:#a8e6bd;text-decoration:underline}\n@media(max-width:800px){.featured-grid{grid-template-columns:1fr 1fr}.featured-card:first-child{grid-column:1/-1}.featured-card{min-height:240px}.compact-list{grid-template-columns:1fr}}\n@media(max-width:520px){.featured-grid{grid-template-columns:1fr}.featured-card:first-child{grid-column:auto}.featured-card{min-height:0;padding:23px}.featured-card h3{font-size:24px}.compact-card{grid-template-columns:70px 1fr 18px;gap:10px}.compact-card h3{font-size:15px}.compact-card p{display:none}.location-grid{grid-template-columns:1fr}}\n";


const minimalCss="\n.home-minimal{padding-top:18px}\n.site-descriptor{font-size:11px;color:#a2b3a7;letter-spacing:1.7px;text-transform:uppercase;margin:0 0 14px}\n.spotlight{position:relative;display:block;isolation:isolate;overflow:hidden;min-height:500px;border-radius:22px;background:#101813;border:1px solid #25372b}\n.spotlight:hover{text-decoration:none}\n.spotlight img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:-2}\n.spotlight:after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,11,8,.38),transparent 80%);z-index:-1}\n.spotlight-copy{padding:62px 46px;max-width:62%;min-height:500px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}\n.spotlight-label{font-size:11px;letter-spacing:2px;font-weight:700;color:#b0d7bb}\n.spotlight h1{font-size:clamp(34px,4.4vw,58px);line-height:1.12;letter-spacing:-2px;margin:18px 0 28px;text-wrap:balance;color:#f5f7f4}\n.spotlight-action{display:inline-flex;align-items:center;gap:24px;padding:11px 18px;border-radius:7px;background:#a8e6bd;color:#0b1b10;font-size:14px;font-weight:700}\n.quiet-section{margin-top:36px}\n.quiet-heading{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:12px}\n.quiet-heading h2,.category-section h2{font-size:17px;letter-spacing:-.3px;margin:0;font-weight:650;color:#d1dad3}\n.quiet-heading a{font-size:12px;color:#a5b8ab}\n.quiet-list{display:grid;grid-template-columns:1fr 1fr;gap:0 30px}\n.mini-poll{display:grid;grid-template-columns:42px 1fr 15px;gap:13px;align-items:center;border-top:1px solid #26312a;min-height:96px;padding:17px 0}\n.mini-poll:hover{text-decoration:none}\n.mini-icon{width:42px;height:42px;display:grid;place-items:center;background:#132119;border:1px solid #293e30;border-radius:11px;color:#99bea4}\n.mini-icon svg,.category-tile svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}\n.mini-poll small{display:block;font-size:10px;letter-spacing:.7px;color:#9aaea0;margin-bottom:4px}\n.mini-poll h3{font-size:15px;line-height:1.45;font-weight:550;letter-spacing:0;color:#c5d0c8;margin:0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.mini-poll:hover h3{color:#f0f5f1}\n.mini-arrow{color:#7b9584;font-size:16px}\n.read-more-link{margin:22px 0 0;font-size:13px;color:#a5b8ab}\n.read-more-link a{color:#a8e6bd}\n.category-section{margin-top:46px;padding-top:24px;border-top:1px solid #26312a}\n.category-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:16px}\n.category-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;min-height:96px;border:1px solid #28362c;border-radius:11px;background:#101813;color:#aec7b6;font-size:12px}\n.category-tile:hover{background:#19291f;border-color:#55745f;text-decoration:none}\n.home-minimal+.manifesto{display:none}\n@media(max-width:800px){.spotlight,.spotlight-copy{min-height:420px}.spotlight-copy{padding:40px 30px;max-width:65%}.spotlight h1{font-size:39px}.category-grid{grid-template-columns:repeat(3,1fr)}}\n@media(max-width:520px){.home-minimal{padding-top:12px}.site-descriptor{font-size:9px;letter-spacing:1px;margin-bottom:12px}.spotlight{min-height:390px;border-radius:16px}.spotlight img{object-position:65% center}.spotlight:after{background:linear-gradient(90deg,rgba(5,9,6,.72),rgba(5,9,6,.05))}.spotlight-copy{min-height:390px;max-width:89%;padding:30px 22px;justify-content:flex-end}.spotlight h1{font-size:35px;letter-spacing:-1.2px;margin:14px 0 24px}.spotlight-label{font-size:10px}.spotlight-action{font-size:13px;padding:10px 15px}.quiet-section{margin-top:26px}.quiet-list{grid-template-columns:1fr}.mini-poll{min-height:85px;padding:14px 0;gap:11px}.mini-poll h3{font-size:14px}.quiet-heading h2,.category-section h2{font-size:16px}.category-grid{grid-template-columns:repeat(3,1fr);gap:8px}.category-tile{min-height:88px;font-size:10px}.category-section{margin-top:32px}}\n";
const categoryNames=['Driving','Dining','Friendship','Work','Public spaces','Digital life'];
const answerCss="\n.answer-options{border:0;padding:0;margin:20px 0}\n.sr-only{position:absolute;width:1px;height:1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}\n.answer-option{display:grid;grid-template-columns:18px 28px 1fr;gap:12px;align-items:center;padding:15px 16px;margin:10px 0;border:1px solid #354239;border-radius:10px;background:#111813;cursor:pointer;font-size:16px;line-height:1.5}\n.answer-option:has(input:checked){border-color:#a8e6bd;background:#203327}\n.answer-option input{margin:0;width:18px;height:18px;accent-color:#a8e6bd}\n.answer-option:has(input:disabled){cursor:default}\n.answer-letter{font-size:12px;color:#a8c2b1;font-weight:700}\n.other-answer{margin:15px 0}\n.other-answer label{display:block;font-size:14px;color:#d1dad3;margin-bottom:7px}\n.other-answer textarea{display:block;width:100%;min-height:90px;resize:vertical;padding:12px;border:1px solid #435747;border-radius:9px;background:#101712;color:#f3f4f3;font:inherit;font-size:15px}\n.other-answer p{font-size:12px;line-height:1.6;color:#a4b4a9;margin:7px 0 0}\n#submit-vote:disabled{opacity:.6;cursor:default}\ntextarea:focus-visible{outline:3px solid #b8f58b;outline-offset:3px}\n@media(max-width:520px){.answer-option{font-size:14px;padding:14px 12px;gap:10px}}\n";
const productionHosts = new Set(['etiquettea.com','www.etiquettea.com','etiquettea.pages.dev','etiquette-lab.pasta9101.workers.dev']);
const siteOrigin = url => productionHosts.has(url.hostname) ? 'https://etiquettea.com' : url.origin;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const css=`:root{--ink:#182921;--green:#205b43;--lime:#d8ef78;--paper:#f5f7f4;--line:#dce3dc}*{box-sizing:border-box}body{margin:0;color:var(--ink);font:16px/1.75 system-ui,-apple-system,'Malgun Gothic',sans-serif;background:var(--paper)}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}button,input{font:inherit}button,a{ -webkit-tap-highlight-color:transparent}button{cursor:pointer}button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #8fb748;outline-offset:4px}.wrap{max-width:1160px;margin:auto;padding:0 28px}header{background:white;border-bottom:1px solid var(--line)}header .wrap{height:88px;display:flex;align-items:center;justify-content:space-between;gap:20px}.logo{font-size:26px;letter-spacing:-1.5px;font-weight:900;display:flex;align-items:center;gap:10px}.mark{display:inline-grid;place-items:center;width:36px;height:36px;background:var(--green);color:var(--lime);border-radius:12px;font-size:23px}nav{display:flex;gap:28px;font-weight:600;font-size:14px}.hero{display:grid;grid-template-columns:1.15fr 1fr;gap:48px;align-items:center;padding:70px 0 60px}.eyebrow{font-size:13px;font-weight:800;letter-spacing:2px;color:var(--green)}h1{font-size:clamp(38px,5vw,62px);line-height:1.22;letter-spacing:-3px;margin:20px 0 24px}h1 em{font-style:normal;color:var(--green)}.lead{color:#5a6a60;max-width:480px;font-size:18px}.primary{display:inline-block;background:var(--green);color:white;padding:14px 24px;border:0;border-radius:9px;font-weight:700;margin-top:14px}.hero-art{background:#e7eddf;border-radius:28px;min-height:350px;position:relative;display:grid;place-items:center;overflow:hidden}.halo{width:240px;height:240px;background:var(--lime);border-radius:50%;position:absolute;right:-20px;top:-40px}.bubble{background:white;border:1px solid #d6decc;border-radius:18px;padding:24px;box-shadow:0 16px 40px #1f4c3020;position:relative;width:80%;transform:rotate(-3deg)}.bubble strong{font-size:22px;line-height:1.5;display:block}.bubble small{color:#687568}.pills{display:flex;gap:9px;margin-top:22px;flex-wrap:wrap}.pill{border-radius:30px;background:#f0f4eb;padding:7px 15px;font-size:14px}.pill:first-child{background:var(--green);color:white}.sticker{position:absolute;right:20px;bottom:20px;background:var(--green);color:white;border-radius:12px;padding:10px 16px;font-size:14px;transform:rotate(4deg)}.sectionhead{display:flex;justify-content:space-between;align-items:center;gap:15px;margin:24px 0}.sectionhead h2{font-size:27px;letter-spacing:-1px;margin:0}.muted{color:#657369;font-size:14px}.filters{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0 28px}.filter{border:1px solid var(--line);background:white;border-radius:30px;padding:9px 18px;color:#526158}.filter.active{background:var(--ink);color:white;border-color:var(--ink)}.search{border:1px solid var(--line);border-radius:8px;background:white;padding:10px 14px;max-width:220px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.card{background:white;border:1px solid var(--line);border-radius:16px;padding:25px;display:flex;flex-direction:column;transition:transform .2s,border-color .2s}.card:hover{transform:translateY(-3px);border-color:#85a78c}.tag{font-size:13px;color:var(--green);font-weight:700}.card h3{font-size:21px;line-height:1.5;letter-spacing:-.6px;margin:15px 0}.card p{color:#657369;font-size:14px;margin-top:0}.card-foot{margin-top:auto;padding-top:18px;border-top:1px solid #edf0eb;display:flex;justify-content:space-between;font-size:14px}.card-foot b{color:var(--green)}.manifesto{margin:60px 0;background:var(--ink);color:white;padding:35px 40px;border-radius:18px;display:flex;justify-content:space-between;gap:30px}.manifesto h2{margin:0;font-size:24px}.manifesto p{color:#c2cec5;max-width:560px;margin:8px 0 0}footer{border-top:1px solid var(--line);padding:30px 0 42px;margin-top:50px}footer .links{display:flex;gap:20px;flex-wrap:wrap;font-size:14px}footer p{font-size:13px;color:#69766c}.article{max-width:800px;margin:50px auto;padding:0 24px}.article h1{font-size:38px;letter-spacing:-1.5px}.article h2{font-size:23px;margin-top:35px}.scenario,.vote,.note{background:white;border:1px solid var(--line);padding:26px;border-radius:16px;margin:24px 0}.scenario p{font-size:18px;margin:8px 0}.choice{display:block;width:100%;text-align:left;padding:15px 18px;margin:10px 0;border:1px solid var(--line);border-radius:9px;background:white;position:relative;overflow:hidden}.choice:hover{border-color:var(--green);background:#f4f8ef}.choice.selected{border:2px solid var(--green)}.bar{height:7px;background:#e8eee5;border-radius:4px;margin-top:7px;overflow:hidden}.bar span{display:block;height:100%;background:var(--green)}.result-row{padding:14px 0}.row{display:flex;justify-content:space-between;gap:12px}blockquote{margin:22px 0;background:#e7eedf;border-left:4px solid var(--green);padding:20px 24px;border-radius:0 10px 10px 0}#status{font-size:14px;color:#526257}.secondary{background:white;border:1px solid var(--line);padding:10px 18px;border-radius:8px;margin-right:10px}.related{display:grid;grid-template-columns:1fr 1fr;gap:15px}.empty{grid-column:1/-1;padding:30px;text-align:center}main{min-height:60vh}.legal p,.legal li{line-height:1.9}.legal a{color:var(--green);text-decoration:underline}@media(max-width:800px){.hero{gap:20px;grid-template-columns:1fr;padding:40px 0}.hero-art{min-height:270px}.grid{grid-template-columns:1fr 1fr}nav{gap:15px}.manifesto{display:block}.sectionhead{flex-wrap:wrap}.article h1{font-size:31px}}@media(max-width:520px){.wrap{padding:0 20px}header .wrap{height:75px}.logo{font-size:23px}nav{font-size:13px;gap:12px}.grid{grid-template-columns:1fr}.hero h1{font-size:43px}.hero-art{min-height:250px}.sectionhead h2{font-size:24px}.search{max-width:100%;width:100%}.card{padding:22px}.manifesto{padding:25px}.related{grid-template-columns:1fr}}`;

const shortScenario={
 'left-lane':'Your pass is over, the right lane is clear, and a faster car is approaching from behind.',
 'split-bill':'Three friends ordered cocktails; one skipped drinks. Nobody agreed on the bill beforehand.',
 'late-friend':'Your friend is another 20 minutes late. The restaurant may release your reservation.',
 'after-hours':'A routine work message arrives at 10 p.m. You are off duty and not on call.',
 'speakerphone':'A nearby customer has used speakerphone for ten minutes in a quiet café.',
 'group-photo':'Everyone agreed to the photo. Nobody discussed posting it publicly.',
 'wedding-invite':'An old friend invites you. Attending means a long trip and a significant expense.',
 'reclining-seat':'Reclining is permitted, but the person behind you has a laptop open.',
 'read-receipt':'Your friend read the dinner invite yesterday. You must confirm the booking tomorrow.'
};
const seoTitles={
 '/':'Social etiquette polls & practical guides',
 '/poll/left-lane':'Left-lane etiquette: should you move over at the speed limit?',
 '/poll/split-bill':'Splitting the dinner bill when you did not drink: etiquette poll',
 '/poll/late-friend':'Late friend etiquette: is it okay to start without them?',
 '/poll/after-hours':'After-hours work messages: do you need to reply?',
 '/poll/speakerphone':'Speakerphone in public: coffee shop etiquette poll',
 '/poll/group-photo':'Posting group photos without permission: etiquette poll',
 '/poll/wedding-invite':'Declining a wedding invitation: do you have to attend?',
 '/poll/reclining-seat':'Airplane seat reclining etiquette: should you ask first?',
 '/poll/read-receipt':'Read but no reply: when should you follow up?'
};
const pageDescriptions={
 '/':'Vote on real-life social etiquette dilemmas, compare responses, and explore practical guides to driving, dining, friendship, work, and digital life.',
 '/guides':'Practical social etiquette guides with worked examples and useful wording for splitting dinner bills, setting reply boundaries, and sharing photos.',
 '/about':'Meet Etiquettea: an independent social etiquette project with fictional dilemmas, voluntary polls, transparent editing, and practical commentary.',
 '/methodology':'How Etiquettea counts votes, prevents repeat responses, ranks popular dilemmas, and explains the limits of voluntary, nonrepresentative polls.',
 '/privacy':'How Etiquettea handles votes, optional country and state selections, private Other explanations, and the response-control cookie.',
 '/terms':'Participation, fair use, and availability terms for Etiquettea social etiquette polls and editorial guides.',
 '/contact':'Contact Etiquettea for corrections, general questions, or future advertising and partnership inquiries.'
};
function metaDescription(path,fallback){
 if(pageDescriptions[path])return pageDescriptions[path];
 const p=polls.find(p=>path==='/poll/'+p.id);
 if(p)return shortScenario[p.id]+' Choose your answer, then compare real responses and read the context.';
 const category=categoryNames.find(c=>path==='/category/'+categorySlug(c));
 if(category)return 'Explore '+category.toLowerCase()+' etiquette questions. Vote on everyday dilemmas, compare responses, and consider different perspectives.';
 return fallback;
}
function breadcrumbItems(path,title){
 const p=polls.find(p=>path==='/poll/'+p.id);
 if(p)return [{name:'Home',path:'/'},{name:p.category,path:'/category/'+categorySlug(p.category)},{name:p.title,path}];
 if(path.startsWith('/guides/'))return [{name:'Home',path:'/'},{name:'Guides',path:'/guides'},{name:title,path}];
 if(path.startsWith('/category/'))return [{name:'Home',path:'/'},{name:title,path}];
 return [];
}
function breadcrumbs(path,title){
 const items=breadcrumbItems(path,title);
 return items.length?'<nav class="breadcrumbs" aria-label="Breadcrumb">'+items.slice(0,-1).map(i=>'<a href="'+i.path+'">'+esc(i.name)+'</a>').join('<span aria-hidden="true"> / </span>')+'</nav>':'';
}
function searchMarkup(path,title,origin){
 const items=breadcrumbItems(path,title),data=[];
 if(path==='/')data.push({'@type':'WebSite',name:'Etiquettea',url:origin+'/',inLanguage:'en-US'});
 if(items.length)data.push({'@type':'BreadcrumbList',itemListElement:items.map((i,n)=>({'@type':'ListItem',position:n+1,name:i.name,item:origin+i.path}))});
 return data.length?'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@graph':data}).replace(/</g,'\\u003c')+'</script>':'';
}
function nextPoll(p){return polls.find(q=>q.id!==p.id&&q.category===p.category)||polls.find(q=>q.id!==p.id);}
function communityPanel(){return `<section class="discussion" id="discussion" hidden aria-labelledby="discussion-title"><div class="discussion-heading"><div><span class="eyebrow">THE CONVERSATION</span><h2 id="discussion-title">Your take.</h2></div><span id="comment-count" class="comment-count"></span></div><form id="comment-form"><label for="comment-name">Nickname <span>(optional)</span></label><input id="comment-name" name="name" maxlength="30" autocomplete="off" placeholder="Guest"><label for="comment-body">What makes you see it that way?</label><textarea id="comment-body" name="body" maxlength="800" rows="3" required placeholder="Add your perspective…"></textarea><p class="comment-note">This will be public. Keep names and private information out. One thought per question in this browser, up to 800 characters.</p><button id="post-comment" class="primary" type="submit" disabled>Post publicly</button></form><p id="discussion-status" role="status" aria-live="polite"></p><div id="comment-list" class="comment-list"></div><button id="comments-more" class="secondary" type="button" hidden>Load more thoughts</button></section>`;}

function votePanel(p){return `<section class="vote"><p class="muted">Choose one. Submit to see the results.</p><form id="vote-form" method="post"><fieldset class="answer-options" id="choices"><legend class="sr-only">Choose one answer</legend>${answerOptions(p).map((label,i)=>`<label class="answer-option"><input type="radio" name="answer" value="${i}" required><span class="answer-letter" aria-hidden="true">${String.fromCharCode(65+i)}.</span><span>${esc(label)}</span></label>`).join("")}</fieldset><div class="other-answer" id="other-field" hidden><label for="other-text">Your answer (optional)</label><textarea id="other-text" name="other" maxlength="240" rows="3" placeholder="Tell us how you see it…" aria-describedby="other-note"></textarea><p id="other-note">Up to 240 characters. Do not include names or private information. Your explanation is not shown publicly.</p></div>${optionalLocation()}<button id="submit-vote" class="primary" type="submit" disabled>Submit vote</button></form><p id="status" role="status" aria-live="polite">Loading responses…</p><div id="after-vote" hidden><h2>How others voted</h2><div id="results"></div><div class="share-actions"><button class="secondary" id="share" type="button">Share question</button><button class="secondary" id="copy-question" type="button">Copy question</button><a class="next-dilemma" href="/poll/${nextPoll(p).id}">Next dilemma &rarr;</a></div><p id="share-status" role="status" aria-live="polite"></p><textarea id="share-fallback" rows="4" readonly hidden aria-label="Question and link to copy"></textarea></div></section>`;}
function pollContext(p){return `<details id="vote-context" class="poll-context" hidden><summary>Why this dilemma divides people</summary><div class="context-body"><section><h2>Why people see it differently</h2><p class="muted">These are editorial perspectives. The results above count real responses to this poll.</p><p>${esc(p.intro)}</p>${p.points.map((t,i)=>`<p><b>${['Different expectations','Context matters','A clearer conversation'][i]}</b><br>${t}</p>`).join('')}<h2>${esc(p.phraseLabel||"A way to say it")}</h2><blockquote>${p.phrase}</blockquote><div class="note"><b>What if the situation changed?</b><p>${p.twist}</p></div><p class="muted">This commentary is editorial opinion, written independently of poll results. It is not a universal rule or professional advice.</p></section>${sourceList(p)}${relatedGuide(p.id)}<p><a href="/methodology">How responses are counted</a> &middot; <a href="/poll/${p.id}">Link to this question</a></p></div></details>`;}
function pollScript(p){return `<script>const poll=${JSON.stringify(p.id)},pollTitle=${JSON.stringify(p.title)},options=${JSON.stringify(answerOptions(p))};${voteClient}</script>`;}
const growthCss=`
.breadcrumbs{display:flex;flex-wrap:wrap;gap:8px;font-size:12px;color:#a5b8ab;margin-bottom:20px}
.spotlight{display:grid;grid-template-columns:.9fr 1.1fr;gap:0;min-height:0;padding:26px;background:#101813}
.spotlight:after{display:none}.spotlight-heading{grid-column:1/-1;padding:0 4px 18px}
.spotlight h1{font-size:clamp(28px,3.7vw,43px);line-height:1.18;max-width:950px;margin:10px 0 12px;letter-spacing:-1.3px}
.question-setup{font-size:14px;line-height:1.6;color:#b7c6bc;margin:0;max-width:750px}
.spotlight-visual{position:relative;min-width:0;min-height:330px;overflow:hidden;border-radius:13px;isolation:isolate}
.spotlight .spotlight-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:64% center;z-index:-2}
.spotlight-visual:after{content:"";position:absolute;inset:50% 0 0;background:linear-gradient(transparent,#06100db8);z-index:-1}
.photo-credit{position:absolute;bottom:10px;left:13px;color:#e3e9e6;font-size:10px;line-height:1.5}
.spotlight .vote{margin:0 0 0 26px;border:0;padding:0;background:transparent;min-width:0}
.vote>p:first-child{font-size:12px;color:#a5b8ab;margin:0 0 10px}.vote .answer-options{margin:0 0 12px}
.vote .answer-option{margin:8px 0;padding:12px 13px;font-size:14px;gap:10px}
.vote .location-picker{margin-top:12px}.vote .location-picker summary{font-size:11px}
.vote #submit-vote{margin-top:12px;padding:12px 20px;font-size:14px}
#status:empty,#share-status:empty{display:none}#after-vote h2{font-size:18px;margin:25px 0 10px}
.share-actions{display:flex;flex-wrap:wrap;gap:9px;align-items:center;border-top:1px solid #2c3d32;margin-top:20px;padding-top:16px}
.share-actions .secondary{font-size:12px;margin:0;padding:8px 12px}.next-dilemma{font-size:12px;color:#a8e6bd}
#share-status{font-size:12px;color:#b7c6bc}#share-fallback{width:100%;margin-top:12px;background:#101712;color:#edf4ef;padding:12px;border:1px solid #435747;border-radius:9px;font:inherit;font-size:13px}
.poll-context{max-width:800px;margin:24px auto;color:#d4ded7;border:1px solid #2c3d32;border-radius:12px;background:#101813}
.poll-context>summary{cursor:pointer;padding:16px 20px;font-size:15px;font-weight:600;color:#bde2c8}.context-body{padding:0 22px 16px;font-size:15px;line-height:1.85}.context-body h2{font-size:20px;margin-top:26px}
.poll-detail>h1{margin-bottom:14px}.poll-detail>.question-setup{font-size:15px}
@media(max-width:700px){.spotlight{grid-template-columns:1fr;padding:18px;gap:0}.spotlight-heading{padding:0 0 16px}.spotlight h1{font-size:29px;letter-spacing:-.9px}.spotlight-visual{min-height:180px;max-height:200px;margin-bottom:20px}.spotlight .vote{margin:0}.spotlight .spotlight-visual img{object-position:center 56%}.question-setup{font-size:13px}.vote .answer-option{font-size:14px}.photo-credit{font-size:9px}}
`;

const communityCss="\n/* A sharper E identity and a quiet conversation beneath each vote. */\nheader{background:#0a0f0dcf;backdrop-filter:blur(18px)}\nheader .wrap{height:78px}\n.logo{font-size:24px;letter-spacing:-1px;gap:12px}\n.logo .mark{width:38px;height:40px;border-radius:11px 3px 11px 3px;background:linear-gradient(145deg,#c2ffd8,#7cdbab);color:#092117;font-size:27px;font-weight:950;letter-spacing:-2px;line-height:1;border:1px solid #dcffe399;box-shadow:0 4px 18px #6cf5ae16}\nnav>a{font-weight:500;color:#b8c9c0}nav>a:hover{color:#c2ffd8}\n.spotlight{background:linear-gradient(145deg,#132019,#0d1512 65%);border-color:#355441;border-radius:24px;box-shadow:0 20px 65px #00000028,inset 0 1px #d7ffe710}\n.spotlight-label{display:inline-flex;align-items:center;gap:8px;letter-spacing:1.6px;font-size:10px}\n.spotlight-label:before{content:\"\";width:6px;height:6px;border-radius:50%;background:#a8e6bd;box-shadow:0 0 12px #a8e6bd44}\n.answer-option{position:relative;grid-template-columns:30px 1fr;background:#0d1712;border-color:#304538;transition:border-color .15s,background .15s}\n.answer-option input{position:absolute;opacity:0;width:1px;height:1px}\n.answer-option:focus-within{outline:2px solid #b8f58b;outline-offset:3px}\n.answer-letter{width:27px;height:27px;display:grid;place-items:center;border:1px solid #405a48;border-radius:8px;font-size:11px;letter-spacing:.3px}\n.answer-option:has(input:checked) .answer-letter{background:#b0efca;border-color:#b0efca;color:#0b2114}\n.primary{background:linear-gradient(135deg,#b9f5cf,#8cddb1);color:#0b2114;box-shadow:0 4px 16px #79d99f14}\n.discussion{max-width:800px;margin:38px auto 0;padding:26px;border:1px solid #2c4235;border-radius:18px;background:linear-gradient(155deg,#121e17,#0d1411)}\n.discussion-heading{display:flex;justify-content:space-between;gap:15px;align-items:center;margin-bottom:20px}\n.discussion .eyebrow{font-size:9px;letter-spacing:2px;color:#93b59f}\n.discussion h2{margin:4px 0 0;font-size:28px;letter-spacing:-1px}\n.comment-count{font-size:11px;color:#94aa9d;white-space:nowrap}\n#comment-form label{display:block;font-size:13px;color:#d0ded5;margin:15px 0 7px}\n#comment-form label span{font-size:11px;color:#829b8c}\n#comment-form input,#comment-form textarea{width:100%;max-width:100%;padding:12px 14px;border:1px solid #344f3e;border-radius:10px;background:#0a120e;color:#f0f7f2;font:inherit;font-size:14px;resize:vertical}\n#comment-form input{max-width:260px}#comment-form textarea{min-height:100px}\n.comment-note{color:#90a798;font-size:11px;line-height:1.6;margin:9px 0}\n#post-comment{font-size:13px;padding:10px 18px;margin:3px 0 0}#post-comment:disabled{opacity:.55;cursor:default}\n#discussion-status{font-size:12px;color:#b7d5c3}#discussion-status:empty{display:none}\n.comment-list{margin-top:24px;display:grid;gap:13px}\n.comment-card{border:1px solid #2a3e31;border-radius:13px;padding:17px;background:#101a14}\n.comment-top{display:flex;align-items:center;gap:9px}.comment-top b{font-size:12px;font-weight:650;color:#dae9df}\n.comment-avatar{display:grid;place-items:center;width:27px;height:27px;border-radius:9px;background:#233d2c;color:#c6efd4;font-size:12px;font-weight:700}\n.comment-top time{margin-left:auto;color:#819c8b;font-size:10px}\n.comment-body{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.7;color:#c2d4c8;margin:13px 0}\n.comment-actions{display:flex;align-items:center;justify-content:space-between;gap:15px}\n.like-button{border:1px solid #385140;background:#13241a;color:#a9c6b4;padding:5px 11px;border-radius:30px;font-size:12px;line-height:1.5;min-width:48px}\n.like-button[aria-pressed=true]{background:#2a4935;border-color:#75b78b;color:#c3f4d3}\n.report-comment{font-size:10px;color:#80988a}.comment-empty{font-size:13px;color:#8fa899;margin:0}\n#comments-more{font-size:12px;margin-top:18px}\n@media(max-width:700px){.discussion{padding:20px;margin-top:28px}.discussion h2{font-size:25px}.comment-card{padding:15px}.spotlight{border-radius:19px}}\n";
function layout(title,body,path='/',description='Social etiquette for modern life. Explore everyday dilemmas, share your perspective, and understand another point of view.',origin=''){description=metaDescription(path,description);const searchTitle=seoTitles[path]||title;const imagePath=(path==='/'||path==='/poll/left-lane')?'/images/highway-night-photo.jpg':null;return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(searchTitle)} · Etiquettea</title><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(searchTitle)} · Etiquettea"><meta property="og:site_name" content="Etiquettea"><meta name="twitter:card" content="${imagePath?'summary_large_image':'summary'}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:locale" content="en_US">${origin?`<link rel="canonical" href="${esc(origin+path)}"><meta property="og:url" content="${esc(origin+path)}">`:''}${imagePath?`<meta property="og:image" content="${esc(origin+imagePath)}"><meta property="og:image:alt" content="Nighttime highway traffic photographed by wang binghua"><meta name="twitter:image" content="${esc(origin+imagePath)}">`:''}${searchMarkup(path,title,origin)}<meta name="google-adsense-account" content="ca-pub-1008221926775756"><meta name="theme-color" content="#090b0a"><style>${css}.logo{letter-spacing:-1px}h1{letter-spacing:-2px}.hero h1{font-size:clamp(40px,5vw,64px)}.card h3{letter-spacing:-.4px}.hero-art .bubble strong{font-size:25px} [hidden]{display:none!important}:root{color-scheme:dark;--ink:#f3f4f3;--green:#a8e6bd;--lime:#b8f58b;--paper:#090b0a;--line:#303630}body{background:#090b0a;color:#f3f4f3}header{background:#0e110f}.card,.scenario,.vote,.note,.bubble,.search,.secondary,.choice,.filter{background:#141915;color:#f3f4f3;border-color:#303a32}.hero-art{background:#121c16}.halo{background:#263f2a}.lead,.muted,.card p,footer p,.bubble small,#status{color:#b1bdb3}.primary,.mark,.sticker,.pills .pill:first-child{background:#a8e6bd;color:#0b1b10}.pill{background:#27332a;color:#e1e9e2}.filter.active{background:#a8e6bd;color:#0b1b10;border-color:#a8e6bd}.choice:hover{background:#223329;border-color:#a8e6bd}.choice:disabled{opacity:1;cursor:default}.choice.selected{background:#203327;border-color:#a8e6bd}.card:hover{border-color:#a8e6bd}.card-foot{border-color:#303a32}.manifesto{background:#15261b;color:#f3f4f3;border:1px solid #344c39}.manifesto p{color:#bfcdc1}blockquote{background:#1c2b20;color:#e4eee6;border-color:#a8e6bd}.bar{background:#303d33}.bar span{background:#a8e6bd}.secondary:hover,.filter:hover{background:#26352b}button:focus-visible,a:focus-visible,input:focus-visible{outline-color:#b8f58b}input::placeholder{color:#a5b1a7}a.primary:hover{color:#0b1b10}.table-scroll{overflow-x:auto;margin:24px 0}table{border-collapse:collapse;width:100%;font-size:15px}th,td{padding:13px;text-align:left;border:1px solid var(--line);vertical-align:top}th{background:#203327}td{background:#111713}.guide-home{margin:52px 0}.guide-home .card{min-width:0}.guide-home .card p{font-size:16px}.guide-kicker{margin-top:8px}.guide-reading{border-top:1px solid var(--line);padding-top:24px;margin-top:32px}.guide-index .grid{grid-template-columns:1fr}.result-row .row b{white-space:nowrap}.article p{overflow-wrap:break-word}@media(max-width:520px){nav .desktop-about{display:none}.guide-home .grid{grid-template-columns:1fr}th,td{padding:10px;font-size:14px}}${hierarchyCss}${minimalCss}${answerCss}${growthCss}${communityCss}</style></head><body><header><div class="wrap"><a class="logo" href="/"><span class="mark" aria-hidden="true">E</span>Etiquettea</a><nav aria-label="Main navigation"><a href="/#surveys">Explore polls</a><a href="/guides">Guides</a><a class="desktop-about" href="/about">About</a></nav></div></header><main>${body}</main><footer><div class="wrap"><div class="links"><a href="/about">About & editorial policy</a><a href="/guides">Practical guides</a><a href="/methodology">Methodology</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/contact">Contact & partnerships</a></div><p>© 2026 Etiquettea. A small experiment in understanding each other.<br>Voluntary online responses are not representative of the general population. Commentary is editorial opinion, not an established social or legal standard.</p></div></footer></body></html>`;}
function card(p){return `<a class="card" href="/poll/${p.id}" data-category="${p.category}" data-title="${esc(p.title.toLowerCase())}"><span class="tag">${p.category} · 1-minute poll</span><h3>${p.title}</h3><p>${p.intro.slice(0,105)}…</p><div class="card-foot"><span>Read. Think. Decide.</span><b>Take the poll</b></div></a>`;}
function featuredCard(p){return card(p).replace('class="card"','class="card featured-card"');}
function compactCard(p){return `<a class="card compact-card" href="/poll/${p.id}" data-category="${esc(p.category)}" data-title="${esc(p.title.toLowerCase())}"><span class="tag">${esc(p.category)}</span><div><h3>${esc(p.title)}</h3><p>${esc(p.intro.slice(0,110))}&hellip;</p></div><span class="compact-arrow" aria-hidden="true">&rarr;</span></a>`;}
function optionalLocation(){return `<details class="location-picker"><summary>Optional: add your country or U.S. state</summary><p>Leave these blank to vote without a location. Your selection is self-reported; we do not use GPS or infer it from your IP address. It is not displayed alongside an individual response.</p><div class="location-grid"><label for="vote-country">Country or region<select id="vote-country" name="country"><option value="">Prefer not to say</option><option value="US">United States</option>${countries.filter(c=>c.code!=='US').map(c=>`<option value="${c.code}">${esc(c.name)}</option>`).join('')}</select></label><label for="vote-region" id="state-field" hidden>U.S. state (optional)<select id="vote-region" name="region"><option value="">Prefer not to say</option>${usStates.map(([code,name])=>`<option value="${code}">${name}</option>`).join('')}</select></label></div></details>`;}
function sourceList(p){return p.sources?.length?`<aside class="poll-sources"><h2>Rules and safety: read the official guidance</h2><p>Lane-use rules depend on where you drive. These official examples inform the discussion; the vote does not determine what is lawful.</p><ul>${p.sources.map(s=>`<li><a href="${esc(s.url)}">${esc(s.label)}</a></li>`).join('')}</ul><p>Sources checked December 14, 2026.</p></aside>`:'';}
function categorySlug(name){return name.toLowerCase().replace(/\s+/g,'-');}
function categoryIcon(name){
 const shapes={
 Driving:'<path d="m5 16 1-7h12l1 7M4 16h16v3H4zM7 19v2m10-2v2M8 13h.01M16 13h.01"/>',
 Dining:'<path d="M7 3v7m-3-7v5a3 3 0 0 0 6 0V3M7 11v10M18 3c-3 3-3 7 0 8h2V3h-2Zm2 8v10"/>',
 Friendship:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 6"/>',
 Work:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M3 12c5 3 13 3 18 0M10 14h4"/>',
 'Public spaces':'<path d="M3 21h18M5 21V7h6v14m0-17h8v17M7 10h1m-1 4h1m6-7h2m-2 4h2m-2 4h2"/>',
 'Digital life':'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>'
 };
 return `<svg viewBox="0 0 24 24" aria-hidden="true">${shapes[name]||shapes.Friendship}</svg>`;
}
function miniPoll(p){return `<a class="mini-poll" href="/poll/${p.id}"><span class="mini-icon">${categoryIcon(p.category)}</span><span><small>${esc(p.category)}${Number.isFinite(p.responseCount)?` &middot; ${p.responseCount} response${p.responseCount===1?"":"s"}`:""}</small><h3>${esc(p.title)}</h3></span><span class="mini-arrow" aria-hidden="true">&rarr;</span></a>`;}
async function popularDilemmas(env, featuredId){
 const candidates=polls.filter(p=>p.id!==featuredId);
 const fallback={items:candidates.slice(0,2),isPopular:false};
 if(!env?.DB)return fallback;
 try{
  const totals=await env.DB.prepare('SELECT poll,COUNT(*) AS n FROM (SELECT poll,voter FROM votes UNION SELECT poll,voter FROM votes_v2) GROUP BY poll').all();
  const counts=new Map(totals.results.map(row=>[row.poll,Number(row.n)]));
  const ranked=candidates.map((p,index)=>({...p,responseCount:counts.get(p.id)||0,sortIndex:index})).filter(p=>p.responseCount>0).sort((a,b)=>b.responseCount-a.responseCount||a.sortIndex-b.sortIndex).slice(0,2);
  return ranked.length?{items:ranked,isPopular:true}:fallback;
 }catch{return fallback;}
}
async function home(env){
 const main=polls.find(p=>p.id==='left-lane');
 const {items:more,isPopular}=await popularDilemmas(env,main.id);
 return `<div class="wrap home-minimal"><p class="site-descriptor">Social etiquette for modern life</p><section class="spotlight" aria-labelledby="featured-question"><div class="spotlight-heading"><span class="spotlight-label">DRIVING &middot; THE BIG QUESTION</span><h1 id="featured-question">${esc(main.title)}</h1><p class="question-setup">${esc(shortScenario[main.id])}</p></div><div class="spotlight-visual"><img src="/images/highway-night-photo.jpg" width="1600" height="1068" srcset="/images/highway-night-photo-800.jpg 800w, /images/highway-night-photo.jpg 1600w" sizes="(max-width:700px) calc(100vw - 80px), 45vw" alt="Real photograph of cars traveling on a multi-lane highway at night" fetchpriority="high" decoding="async"><small class="photo-credit">Photo: <a href="https://unsplash.com/it/foto/traffico-autostradale-intenso-di-notte-con-luci-incandescenti-0gKeVQbAIjA" target="_blank" rel="noopener noreferrer">wang binghua / Unsplash</a></small></div>${votePanel(main)}</section>${pollContext(main)}${communityPanel()}<section class="quiet-section" id="surveys" aria-labelledby="more-heading"><div class="quiet-heading"><h2 id="more-heading">${isPopular?"Popular dilemmas":"More dilemmas"}</h2><a href="#categories">Browse categories &darr;</a></div><div class="quiet-list">${more.map(miniPoll).join('')}</div></section><p class="read-more-link"><a href="/guides">Read the practical guides &rarr;</a></p><section class="category-section" id="categories" aria-labelledby="categories-heading"><h2 id="categories-heading">Explore by category</h2><div class="category-grid">${categoryNames.map(name=>`<a class="category-tile" href="/category/${categorySlug(name)}">${categoryIcon(name)}<span>${esc(name)}</span></a>`).join('')}</div></section></div>${pollScript(main)}`;
}
function answerOptions(p){return [...p.options,'Other'];}
// Keep browser code as text so the deployment bundler cannot inject server-only helpers.
const voteClient=String.raw`(function(){
 const statusEl=document.querySelector('#status');
 const form=document.querySelector('#vote-form');
 const countryEl=document.querySelector('#vote-country');
 const stateEl=document.querySelector('#vote-region');
 const otherField=document.querySelector('#other-field');
 const otherText=document.querySelector('#other-text');
 const submit=document.querySelector('#submit-vote');
 const radios=[...document.querySelectorAll('input[name="answer"]')];
 let known=false,busy=false,loading=true;
 const selected=()=>radios.find(r=>r.checked);
 function sync(){
  const answer=selected();
  otherField.hidden=known||!answer||Number(answer.value)!==options.length-1;
  if(otherField.hidden)otherText.value='';
  submit.disabled=known||busy||loading||!answer;
 }
 countryEl.onchange=()=>{document.querySelector('#state-field').hidden=countryEl.value!=='US';stateEl.value='';};
 radios.forEach(r=>r.addEventListener('change',sync));
 function render(d){
  known=!!d.choiceKnown;
  radios.forEach(r=>{r.disabled=known||busy;if(known)r.checked=Number(r.value)===d.choice;});
  countryEl.disabled=stateEl.disabled=otherText.disabled=known||busy;
  submit.textContent=known?'Vote recorded':'Submit vote';
  statusEl.textContent=known?('Total: '+d.total+' response'+(d.total===1?'':'s')+' · voluntary, nonrepresentative sample'):'';
  document.querySelector('#after-vote').hidden=!known;
  document.querySelector('#vote-context').hidden=!known;
  discussionEl.hidden=!known;
  if(known&&!discussionLoaded){discussionLoaded=true;loadDiscussion();}
  const results=document.querySelector('#results');results.replaceChildren();
  options.forEach((label,i)=>{
   const count=Number(d.counts[i]||0),pc=d.total?Math.round(count/d.total*100):0;
   const row=document.createElement('div');row.className='result-row';
   const line=document.createElement('div');line.className='row';
   const name=document.createElement('span');name.textContent=label;
   const value=document.createElement('b');value.textContent=pc+'% · '+count+' vote'+(count===1?'':'s');
   line.append(name,value);
   const bar=document.createElement('div');bar.className='bar';
   const fill=document.createElement('span');fill.style.width=pc+'%';bar.append(fill);
   row.append(line,bar);results.append(row);
  });
  sync();
 }
 async function load(){
  try{const r=await fetch('/api/polls/'+poll);const d=await r.json();if(!r.ok)throw Error(d.error||'Could not load responses.');loading=false;render(d);}
  catch(e){loading=false;statusEl.textContent=e.message;sync();}
 }
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  const answer=selected();if(known||busy||loading||!answer)return;
  const choice=Number(answer.value);
  busy=true;radios.forEach(r=>r.disabled=true);countryEl.disabled=stateEl.disabled=otherText.disabled=true;sync();
  statusEl.textContent='Saving your response…';
  try{
   const r=await fetch('/api/polls/'+poll,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({choice,other:choice===options.length-1?(otherText.value.trim()||null):null,country:countryEl.value||null,region:countryEl.value==='US'?(stateEl.value||null):null})});
   const d=await r.json();if(!r.ok)throw Error(d.error||'Could not save your response.');
   busy=false;render(d);
  }catch(e){busy=false;radios.forEach(r=>r.disabled=false);countryEl.disabled=stateEl.disabled=otherText.disabled=false;statusEl.textContent=e.message;sync();}
 });

 let discussionLoaded=false,discussionBusy=false,nextComments=null;
 const discussionEl=document.querySelector('#discussion');
 const commentForm=document.querySelector('#comment-form');
 const commentName=document.querySelector('#comment-name');
 const commentBody=document.querySelector('#comment-body');
 const postComment=document.querySelector('#post-comment');
 const discussionStatus=document.querySelector('#discussion-status');
 const commentList=document.querySelector('#comment-list');
 const moreComments=document.querySelector('#comments-more');
 const discussionUrl='/api/discussions/'+poll;
 function commentCard(comment){
  const card=document.createElement('article');card.className='comment-card';
  const top=document.createElement('div');top.className='comment-top';
  const avatar=document.createElement('span');avatar.className='comment-avatar';avatar.textContent=Array.from(comment.name||'Guest')[0].toUpperCase();avatar.setAttribute('aria-hidden','true');
  const name=document.createElement('b');name.textContent=comment.name||'Guest';
  const time=document.createElement('time');
  const date=new Date(comment.createdAt.replace(' ','T')+'Z');
  time.textContent=Number.isNaN(date.getTime())?'':date.toLocaleDateString('en-US',{month:'short',day:'numeric'});time.dateTime=comment.createdAt.replace(' ','T')+'Z';
  top.append(avatar,name,time);
  const body=document.createElement('p');body.className='comment-body';body.textContent=comment.body;
  const actions=document.createElement('div');actions.className='comment-actions';
  const like=document.createElement('button');like.type='button';like.className='like-button';
  let liked=comment.liked;
  function updateLike(count){like.textContent=(liked?'♥ ':'♡ ')+count;like.setAttribute('aria-pressed',String(liked));like.setAttribute('aria-label',(liked?'Unlike':'Like')+' comment by '+(comment.name||'Guest'));}
  updateLike(comment.likes);
  like.onclick=async()=>{
   like.disabled=true;
   try{
    const r=await fetch(discussionUrl+'/'+comment.id+'/like',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({liked:!liked})});
    const d=await r.json();if(!r.ok)throw Error(d.error||'Could not save your like.');
    liked=d.liked;updateLike(d.likes);
   }catch(e){discussionStatus.textContent=e.message;}
   finally{like.disabled=false;}
  };
  const report=document.createElement('a');report.className='report-comment';report.textContent='Report';report.href='mailto:pasta9101@yahoo.com?subject='+encodeURIComponent('Etiquettea comment report: '+comment.id)+'&body='+encodeURIComponent('Question: https://etiquettea.com/poll/'+poll+'\nComment ID: '+comment.id+'\nReason: ');
  actions.append(like,report);card.append(top,body,actions);return card;
 }
 async function loadDiscussion(append=false){
  if(discussionBusy)return;discussionBusy=true;moreComments.disabled=true;postComment.disabled=true;
  try{
   const r=await fetch(discussionUrl+(append&&nextComments?'?before='+encodeURIComponent(nextComments):''));
   const d=await r.json();if(!r.ok)throw Error(d.error||'Could not load the conversation.');
   if(!append)commentList.replaceChildren();
   const comments=d.comments||[];
   comments.forEach(comment=>commentList.append(commentCard(comment)));
   if(!append&&!comments.length){const empty=document.createElement('p');empty.className='comment-empty';empty.textContent='No thoughts yet. Start the conversation.';commentList.append(empty);}
   document.querySelector('#comment-count').textContent=d.total+' thought'+(d.total===1?'':'s');
   nextComments=d.nextCursor;moreComments.hidden=!nextComments;
   commentForm.hidden=d.hasPosted;postComment.disabled=!d.canPost;
   discussionStatus.textContent=d.hasPosted?'You’ve shared your thought.':'';
  }catch(e){discussionStatus.textContent=e.message;}
  finally{discussionBusy=false;moreComments.disabled=false;}
 }
 commentForm.addEventListener('submit',async event=>{
  event.preventDefault();if(postComment.disabled||discussionBusy)return;
  postComment.disabled=true;postComment.textContent='Posting…';discussionStatus.textContent='';
  try{
   const r=await fetch(discussionUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:commentName.value.trim(),body:commentBody.value.trim()})});
   const d=await r.json();if(!r.ok)throw Error(d.error||'Could not post your thought.');
   commentName.value='';commentBody.value='';await loadDiscussion();
  }catch(e){discussionStatus.textContent=e.message;postComment.disabled=false;}
  finally{postComment.textContent='Post publicly';}
 });
 moreComments.onclick=()=>loadDiscussion(true);

 load();
 const shareUrl='https://etiquettea.com/poll/'+poll;
 const shareStatus=document.querySelector('#share-status');
 const fallback=document.querySelector('#share-fallback');
 async function copy(text,message){
  try{await navigator.clipboard.writeText(text);fallback.hidden=true;shareStatus.textContent=message;}
  catch{fallback.value=text;fallback.hidden=false;shareStatus.textContent='Select and copy the text below.';}
 }
 document.querySelector('#share').onclick=async()=>{
  try{if(navigator.share)await navigator.share({title:pollTitle,text:pollTitle+' What would you do?',url:shareUrl});else await copy(shareUrl,'Link copied.');}
  catch(e){if(e.name!=='AbortError')await copy(shareUrl,'Link copied.');}
 };
 document.querySelector('#copy-question').onclick=()=>copy(pollTitle+'\n\n'+options.map((label,i)=>String.fromCharCode(65+i)+'. '+label).join('\n')+'\n\nVote and compare responses: '+shareUrl,'Question and link copied.');
})();`;
function detail(p){return `<article class="article poll-detail">${breadcrumbs('/poll/'+p.id,p.title)}<p class="tag">${esc(p.category)} &middot; Etiquette poll</p><h1>${esc(p.title)}</h1><p class="question-setup">${esc(shortScenario[p.id])}</p>${votePanel(p)}${pollContext(p)}${communityPanel()}</article>${pollScript(p)}`;}
const contact='<a href="mailto:pasta9101@yahoo.com">pasta9101@yahoo.com</a>';
const pages={
'/about':['About Etiquettea',`<p>Etiquettea explores social etiquette for modern life: the small decisions we share on the road, around the table, and online. We use fictional situations, short polls, and practical commentary to help people understand different expectations.</p><h2>Editorial principles</h2><p>Every poll includes context, competing considerations, a suggested phrase, and a change-of-circumstances question. We do not score your character or label a minority response as wrong.</p><p>Initial scenarios and commentary were drafted with AI assistance and remain editorial drafts for operator review. They are original discussion prompts, not expert-certified etiquette rules. When making external factual claims, we aim to provide verifiable sources. Commentary is written independently of response totals.</p><p>We do not invent respondents, add sample votes to real totals, or reproduce identifiable personal stories without permission. Significant corrections should include a revision date and explanation.</p><h2>Ownership and funding</h2><p>Etiquettea is operated by the independent publisher reachable at ${contact}. Advertising is planned, but no paid campaigns are active. Future sponsored content will be clearly labeled. Sponsors cannot purchase poll outcomes.</p>`],
'/methodology':['How our polls work',`<h2>A voluntary sample</h2><p>Polls opened December 14, 2026. Participation is self-selected. We do not randomly sample a population, recruit a representative panel, or weight responses. Fictional scenarios are discussion prompts rather than validated research instruments.</p><h2>Counts and percentages</h2><p>Choose one answer per poll. Other is an additional answer option; any optional written explanation is private. The homepage shows up to two other polls ranked by saved response count, excluding the featured question. Ties use editorial order. If none have responses, we show two editorial picks without calling them popular.</p><p>Percentage = option responses / total saved responses × 100, rounded to the nearest whole number. Rounding may cause percentages to differ from a total of 100%. Zero responses are shown as zero, never replaced with sample data.</p><h2>Duplicate controls</h2><p>An optional country/region and U.S. state selection is self-reported and unverified. Missing or selected locations do not make this a representative sample. An essential browser cookie is required to submit a vote. We accept one response per poll per browser identifier. Clearing cookies, switching browsers, or automated requests can bypass this control. One response per person is not guaranteed. Responses cannot currently be changed.</p><h2>Public discussion and likes</h2><p>After voting, participants can optionally publish one thought per question per browser identifier. This is separate from the private Other explanation. Comments are shown newest first, with more available through Load more thoughts. Each browser identifier can like a comment once and remove that like. Likes and comments are voluntary reactions, not representative research or verified identities. The same cookie limitations apply. The operator can hide comments that break the participation rules; reports are reviewed manually.</p><h2>Interpretation</h2><p>Results describe responses received here, not Americans, a generation, or any other population. No margin of sampling error is given because this is not a probability sample. A majority response does not establish an etiquette rule.</p>`],
'/privacy':['Privacy policy',`<p>Effective December 14, 2026. Contact: ${contact}. This notice describes the current ad-free review version. Updated December 15, 2026 to explain optional location fields, private Other explanations, and AdSense verification.</p><h2>Response data and purpose</h2><p>We store poll identifiers, selected options, timestamps, and a random browser identifier for counting and duplicate control. We do not ask for names, emails, or ages in polls. You may optionally select a country or region and, for the United States, a state. Both can be left blank without affecting your ability to vote. These self-reported selections are stored with the response to understand broad participation; they are not shown with individual responses. We do not collect GPS coordinates or use IP addresses to infer your selection. If you select Other, you may optionally provide a brief explanation of up to 240 characters. It is stored with the response and available to the site operator for understanding feedback; it is not displayed publicly. Do not include names, contact details, or sensitive personal information. Only aggregate vote counts are public.</p><h2>Public discussion</h2><p>After voting, you may post one public thought per question using an optional nickname and up to 800 characters. Nicknames are not verified identities. The nickname, text, posting time, and aggregate likes are public. A like is linked privately to the same browser identifier to prevent repeat likes; the identities of people who liked a comment are not published. Your vote choice, optional location, and private Other explanation are not attached to your public comment. Keep personal details and identifiable stories about others out of comments. Comments appear immediately and may be hidden by the operator if reported or found to break the participation rules. Email us with a question URL and comment ID to request removal; verification may be needed. Discussion records remain while posted, and our target is deletion within 180 days after a question closes; automated deletion is not implemented.</p><h2>Cookie</h2><p>The ml_voter cookie lasts 180 days and uses Secure, HttpOnly, and SameSite=Lax attributes on HTTPS. It is used for response control, not advertising. You can clear or block it in your browser settings. Blocking it prevents voting; you can still browse the site. Clearing it removes the browser identifier and can bypass duplicate detection.</p><h2>Retention and requests</h2><p>Our operating target is to retain records while a poll is active and delete them within 180 days after closure. Automated deletion is not yet implemented; the operator must carry it out. Email us about access or deletion; identifying the relevant browser record may require verification. Do not send sensitive information.</p><h2>Hosting</h2><p>Cloudflare hosting may process IP addresses, device information, authentication data, and access logs to deliver the service. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s policy</a>.</p><h2>Advertising and analytics</h2><p>A Google AdSense publisher-verification meta tag and an ads.txt record identify this site’s publisher account. We have not installed Google advertising scripts, advertising cookies, or third-party analytics scripts. Before enabling ads or analytics, we will update this notice to identify actual providers, data uses, choices, and required consent controls. We do not currently sell or share response records for advertising.</p><h2>Email</h2><p>Email correspondence is handled through Yahoo Mail to respond to requests. Do not send identifiable stories about others. This site is intended for a general adult audience and does not knowingly solicit children’s personal information.</p>`],
'/terms':['Terms of use',`<p>Effective December 14, 2026.</p><h2>Purpose</h2><p>We offer fictional social dilemmas, voluntary polls, and editorial commentary for discussion, not legal, medical, employment, or other professional advice.</p><h2>Fair participation</h2><p>Do not automate bulk responses, manipulate results, or disrupt the service. The optional Other explanation is private. The separate Post publicly discussion form publishes the text and nickname you choose. Public comments are limited to one per question per browser identifier. Do not post threats, harassment, hate, spam, illegal material, or private information about anyone. Comments and likes can be hidden when they break these rules. Use Report to contact the operator about a comment. Do not include names, contact details, or sensitive information. When quoting results, include the exact question, count, date accessed, and nonrepresentative sampling limitation.</p><h2>Content and availability</h2><p>Credit Etiquettea and link to the original page when quoting short excerpts. Do not copy original content in bulk. Maintenance and corrections may interrupt service. Material changes will appear on affected pages.</p><p>Questions: ${contact}.</p>`],
'/contact':['Contact & partnerships',`<p>For corrections, general questions, or future advertising inquiries, email ${contact}.</p><h2>Corrections</h2><p>Include the page URL, the relevant passage, and a reliable source where appropriate. Please avoid sensitive personal information and identifiable stories about others.</p><h2>Partnerships</h2><p>No paid campaigns are active. Future agreements will specify advertiser identity, placement, duration, price, measurement, and clear advertising disclosure. We do not sell responses or promise a desired poll outcome. Traffic and performance claims will rely on actual measurements when available.</p>`]
};
function guideCard(g){return `<a class="card" href="/guides/${g.id}"><span class="tag">${esc(g.category)} · Practical guide</span><h3>${esc(g.title)}</h3><p>${esc(g.deck)}</p><div class="card-foot"><span>Examples you can use</span><b>Read the guide</b></div></a>`;}
function guideSection(){return `<section class="guide-home" aria-labelledby="guide-heading"><div class="sectionhead"><div><span class="eyebrow">BEYOND THE VOTE</span><h2 id="guide-heading">Put a little context behind your answer.</h2></div><a href="/guides" class="muted">All practical guides</a></div><div class="grid">${guides.map(guideCard).join('')}</div></section>`;}
function relatedGuide(id){const g=guides.find(g=>g.pollIds.includes(id));return g?`<aside class="note guide-reading"><span class="eyebrow">A LITTLE MORE CONTEXT</span><h2 style="margin-top:8px">${esc(g.title)}</h2><p>${esc(g.deck)}</p><a class="primary" href="/guides/${g.id}">Read the practical guide</a></aside>`:'';}
function guideBody(g){const relevant=polls.filter(p=>g.pollIds.includes(p.id));return `<a href="/guides" class="muted">All practical guides</a><p class="tag guide-kicker">${esc(g.category)} · Editorial guide</p><p class="lead">${esc(g.deck)}</p><p class="muted">Etiquettea editorial · Published Dec 14, 2026 · AI-assisted original commentary</p>${g.body}<div class="note"><b>About this guide</b><p>This is Etiquettea’s editorial approach to a fictional or illustrative situation. It is not a validated survey finding, universal etiquette rule, or legal advice. See our <a href="/about">editorial policy</a> for how this content is prepared.</p></div><h2>Where do you stand?</h2><div class="grid" style="grid-template-columns:1fr">${relevant.map(card).join('')}</div><p><a href="/contact">Suggest a correction or ask a question</a></p>`;}
Object.assign(pages,{'/guides':['Practical guides',`<div class="guide-index"><p class="lead">Thoughtful choices for awkward everyday moments. Read worked examples, consider different expectations, and find words for a clearer conversation.</p><div class="grid">${guides.map(guideCard).join('')}</div></div>`]},Object.fromEntries(guides.map(g=>['/guides/'+g.id,[g.title,guideBody(g)]])));

Object.assign(pages,Object.fromEntries(categoryNames.map(name=>['/category/'+categorySlug(name),[name,`<p class="muted">Choose a question and share your perspective.</p><div class="quiet-list">${polls.filter(p=>p.category===name).map(miniPoll).join('')}</div><p><a href="/#categories">All categories &rarr;</a></p>`]])));

async function api(request,env,id){
 const headers={'Cache-Control':'no-store','Vary':'Cookie'};
 const json=(obj,status=200)=>Response.json(obj,{status,headers});
 if(!env.DB)return json({error:'The response database is not connected. Your vote has not been saved.'},503);
 const p=polls.find(p=>p.id===id);if(!p)return json({error:'Poll not found.'},404);
 let voter=request.headers.get('Cookie')?.match(/(?:^|;\s*)ml_voter=([a-f0-9-]{36})(?:;|$)/)?.[1];
 const isNew=!voter;voter ||= crypto.randomUUID();
 if(isNew)headers['Set-Cookie']=`ml_voter=${voter}; Path=/; Max-Age=15552000; HttpOnly; Secure; SameSite=Lax`;
 if(request.method==='POST'){
  if(request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Request origin not allowed.'},403);
  if(isNew)return json({error:'Allow the essential voting cookie, reload this page, and try again. Your vote has not been saved.',code:'cookies_required'},428);
  if(!request.headers.get('content-type')?.includes('application/json'))return json({error:'JSON required.'},415);
  if(Number(request.headers.get('content-length'))>1500)return json({error:'Request too large.'},413);
  let body;
  try{const raw=await request.text();if(raw.length>1500)return json({error:'Request too large.'},413);body=JSON.parse(raw);}catch{return json({error:'Invalid request.'},400);}
  if(!body||typeof body!=='object'||Array.isArray(body))return json({error:'Invalid request.'},400);
  if(!Number.isInteger(body.choice)||body.choice<0||body.choice>=answerOptions(p).length)return json({error:'Choose one valid answer.'},400);
  if(body.other!=null&&typeof body.other!=='string')return json({error:'The explanation must be text.'},400);
  const other=typeof body.other==='string'?body.other.trim():null;
  if(other&&other.length>240)return json({error:'Keep your explanation to 240 characters.'},400);
  if(other&&body.choice!==p.options.length)return json({error:'Choose Other to add an explanation.'},400);
  const country=body.country==null||body.country===''?null:body.country,region=body.region==null||body.region===''?null:body.region;
  if(country!==null&&!countryCodes.includes(country))return json({error:'Choose a listed country or leave it blank.'},400);
  if(region!==null&&(country!=='US'||!usStates.some(([code])=>code===region)))return json({error:'Choose a listed U.S. state or leave it blank.'},400);
  await env.DB.prepare('INSERT OR IGNORE INTO votes_v2 (poll,voter,choice,country,region,other_text) SELECT ?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM votes WHERE poll=? AND voter=?)').bind(id,voter,body.choice,country,region,other||null,id,voter).run();
 }else if(request.method!=='GET')return json({error:'Method not allowed.'},405);
 const rows=await env.DB.prepare('SELECT choice,COUNT(*) AS n FROM (SELECT v.choice FROM votes v WHERE v.poll=? AND NOT EXISTS (SELECT 1 FROM votes_v2 n WHERE n.poll=v.poll AND n.voter=v.voter) UNION ALL SELECT choice FROM votes_v2 WHERE poll=?) GROUP BY choice').bind(id,id).all();
 const mine=await env.DB.prepare('SELECT choice FROM votes_v2 WHERE poll=? AND voter=?').bind(id,voter).first()||await env.DB.prepare('SELECT choice FROM votes WHERE poll=? AND voter=?').bind(id,voter).first();
 const counts=answerOptions(p).map((_,i)=>Number(rows.results.find(r=>Number(r.choice)===i)?.n||0));
 return json({counts,total:counts.reduce((a,b)=>a+b,0),choiceKnown:!!mine,choice:mine?.choice??null});
}

async function hasVoted(DB,poll,voter){
 if(!voter)return false;
 return !!await DB.prepare('SELECT 1 AS voted FROM votes_v2 WHERE poll=? AND voter=? UNION ALL SELECT 1 AS voted FROM votes WHERE poll=? AND voter=? LIMIT 1').bind(poll,voter,poll,voter).first();
}
async function discussion(request,env,pollId,commentId=null){
 const headers={'Cache-Control':'no-store','Vary':'Cookie'};
 const json=(value,status=200)=>Response.json(value,{status,headers});
 if(!env.DB)return json({error:'The discussion is temporarily unavailable.'},503);
 if(!polls.some(p=>p.id===pollId))return json({error:'Question not found.'},404);
 const voter=request.headers.get('Cookie')?.match(/(?:^|;\s*)ml_voter=([a-f0-9-]{36})(?:;|$)/)?.[1]||null;
 const voted=await hasVoted(env.DB,pollId,voter);
 if(request.method==='POST'){
  if(request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Request origin not allowed.'},403);
  if(!voter)return json({error:'Allow the essential voting cookie, reload, and vote first.',code:'cookies_required'},428);
  if(!voted)return json({error:'Vote on this question before joining the conversation.'},403);
  if(!request.headers.get('content-type')?.includes('application/json'))return json({error:'JSON required.'},415);
  if(Number(request.headers.get('content-length'))>6000)return json({error:'Request too large.'},413);
  let data;
  try{const raw=await request.text();if(raw.length>6000)return json({error:'Request too large.'},413);data=JSON.parse(raw);}catch{return json({error:'Invalid request.'},400);}
  if(!data||typeof data!=='object'||Array.isArray(data))return json({error:'Invalid request.'},400);
  if(commentId){
   if(!/^[a-f0-9-]{36}$/.test(commentId))return json({error:'Comment not found.'},404);
   if(typeof data.liked!=='boolean')return json({error:'Choose a valid like state.'},400);
   const target=await env.DB.prepare('SELECT id FROM poll_comments WHERE id=? AND poll=? AND hidden=0').bind(commentId,pollId).first();
   if(!target)return json({error:'Comment not found.'},404);
   if(data.liked)await env.DB.prepare('INSERT OR IGNORE INTO comment_likes(comment_id,voter) VALUES (?,?)').bind(commentId,voter).run();
   else await env.DB.prepare('DELETE FROM comment_likes WHERE comment_id=? AND voter=?').bind(commentId,voter).run();
   const count=await env.DB.prepare('SELECT COUNT(*) AS n FROM comment_likes WHERE comment_id=?').bind(commentId).first();
   const mine=await env.DB.prepare('SELECT 1 AS liked FROM comment_likes WHERE comment_id=? AND voter=?').bind(commentId,voter).first();
   return json({likes:Number(count.n),liked:!!mine});
  }
  if(typeof data.body!=='string'||!data.body.trim()||data.body.trim().length>800)return json({error:'Write a thought of 1–800 characters.'},400);
  if(data.name!=null&&typeof data.name!=='string')return json({error:'Use a short nickname or leave it blank.'},400);
  const name=(data.name||'').trim().replace(/\s+/g,' ')||'Guest';
  if(name.length>30)return json({error:'Keep your nickname to 30 characters.'},400);
  const previous=await env.DB.prepare('SELECT id FROM poll_comments WHERE poll=? AND voter=?').bind(pollId,voter).first();
  await env.DB.prepare('INSERT OR IGNORE INTO poll_comments(id,poll,voter,display_name,body) VALUES (?,?,?,?,?)').bind(crypto.randomUUID(),pollId,voter,name,data.body.trim()).run();
  return json({posted:true,alreadyPosted:!!previous});
 }
 if(request.method!=='GET'||commentId)return json({error:'Method not allowed.'},405);
 const cursor=new URL(request.url).searchParams.get('before');
 let beforeDate=null,beforeId=null;
 if(cursor){
  if(!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}\|[a-f0-9-]{36}$/.test(cursor))return json({error:'Invalid discussion page.'},400);
  [beforeDate,beforeId]=cursor.split('|');
 }
 const page=await env.DB.prepare('SELECT c.id,c.display_name,c.body,c.created_at,(SELECT COUNT(*) FROM comment_likes l WHERE l.comment_id=c.id) AS likes,EXISTS(SELECT 1 FROM comment_likes l WHERE l.comment_id=c.id AND l.voter=?) AS liked FROM poll_comments c WHERE c.poll=? AND c.hidden=0 AND (? IS NULL OR c.created_at<? OR (c.created_at=? AND c.id<?)) ORDER BY c.created_at DESC,c.id DESC LIMIT 21').bind(voter||'',pollId,beforeDate,beforeDate,beforeDate,beforeId).all();
 const own=voter?await env.DB.prepare('SELECT id FROM poll_comments WHERE poll=? AND voter=?').bind(pollId,voter).first():null;
 const count=await env.DB.prepare('SELECT COUNT(*) AS n FROM poll_comments WHERE poll=? AND hidden=0').bind(pollId).first();
 const rows=page.results.slice(0,20);
 const last=rows.at(-1);
 return json({comments:rows.map(r=>({id:r.id,name:r.display_name,body:r.body,createdAt:r.created_at,likes:Number(r.likes),liked:!!r.liked})),total:Number(count.n),hasVoted:voted,hasPosted:!!own,canPost:voted&&!own,nextCursor:page.results.length>20?last.created_at+'|'+last.id:null});
}

export default {async fetch(request,env){try{const url=new URL(request.url),path=url.pathname.replace(/\/$/,'')||'/';if(path.startsWith('/api/discussions/')){const parts=path.slice(17).split('/');if(parts.length===1)return await discussion(request,env,parts[0]);if(parts.length===3&&parts[2]==='like')return await discussion(request,env,parts[0],parts[1]);return Response.json({error:'Not found.'},{status:404});}if(path.startsWith('/api/polls/'))return await api(request,env,path.slice(11));if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405});if(path.startsWith('/images/')&&env.ASSETS)return env.ASSETS.fetch(request);if(path==='/ads.txt')return new Response('google.com, pub-1008221926775756, DIRECT, f08c47fec0942fa0\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});if(path==='/robots.txt')return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${siteOrigin(url)}/sitemap.xml`,{headers:{'Content-Type':'text/plain'}});if(path==='/sitemap.xml')return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/',...polls.map(p=>'/poll/'+p.id),...Object.keys(pages)].map(p=>`<url><loc>${esc(siteOrigin(url)+p)}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}});if(path==='/favicon.ico')return new Response(null,{status:204});let body,title,description,status=200;if(path==='/'){body=await home(env);title='Social etiquette for modern life'}else if(pages[path]){[title,body]=pages[path];description=guides.find(g=>path==='/guides/'+g.id)?.deck;body=`<article class="article legal">${breadcrumbs(path,title)}<h1>${title}</h1>${body}</article>`}else{const p=polls.find(p=>path==='/poll/'+p.id);if(p){title=p.title;description=p.intro;body=detail(p)}else{status=404;title='Page not found';body='<div class="article"><h1>Page not found.</h1><a class="primary" href="/">Back to home</a></div>'}}return new Response(request.method==='HEAD'?null:layout(title,body,path,description,siteOrigin(url)),{status,headers:{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Cache-Control':'no-cache'}})}catch{return Response.json({error:'Service temporarily unavailable. Your response may not have been saved. Please try again.'},{status:503,headers:{'Cache-Control':'no-store'}})}}};
