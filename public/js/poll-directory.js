// Filtering stays in the browser; every question link is present in server HTML.
const directory=document.querySelector('[data-poll-directory]');
if(directory){
 const search=directory.querySelector('#poll-search');
 const topic=directory.querySelector('#poll-topic');
 const reset=directory.querySelector('#poll-reset');
 const count=directory.querySelector('#poll-match-count');
 const empty=directory.querySelector('#poll-no-matches');
 const entries=[...directory.querySelectorAll('[data-poll-entry]')];
 const normalize=value=>value.normalize('NFKC').toLocaleLowerCase('en-US').replace(/[’‘]/g,"'").trim();
 const indexed=entries.map(element=>({element,text:normalize(element.dataset.search),category:element.dataset.category}));
 function update(){
  const words=normalize(search.value).split(/\s+/).filter(Boolean);
  let visible=0;
  for(const entry of indexed){
   const matches=(!topic.value||entry.category===topic.value)&&words.every(word=>entry.text.includes(word));
   entry.element.hidden=!matches;
   if(matches)visible++;
  }
  count.textContent=visible===entries.length?entries.length+' questions':visible+' of '+entries.length+' questions';
  empty.hidden=visible!==0;
  reset.hidden=!search.value&&!topic.value;
 }
 directory.querySelector('[data-directory-controls]').hidden=false;
 search.addEventListener('input',update);
 topic.addEventListener('change',update);
 reset.addEventListener('click',()=>{search.value='';topic.value='';update();search.focus();});
 update();
}
