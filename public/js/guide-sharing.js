// Only server-rendered public guide metadata is shared. Never read the page's
// query string, fragment, cookie, form inputs, poll answers or discussion.
const panel=document.querySelector('[data-guide-share]');
if(panel){
 const url=panel.getAttribute('data-guide-url'),title=panel.getAttribute('data-guide-title');
 const share=panel.querySelector('[data-share-guide]'),copy=panel.querySelector('[data-copy-guide]');
 const status=panel.querySelector('[data-share-status]'),fallback=panel.querySelector('[data-share-fallback]');
 function reset(){status.textContent='';fallback.hidden=true;fallback.value='';}
 function manual(){fallback.value=url;fallback.hidden=false;status.textContent='Select and copy the guide link below.';}
 async function copyLink(){
  reset();
  try{await navigator.clipboard.writeText(url);fallback.value=url;fallback.hidden=false;status.textContent='Guide link ready below.';}
  catch{manual();}
 }
 copy.onclick=copyLink;
 share.onclick=async()=>{
  reset();
  if(typeof navigator.share!=='function'){await copyLink();return;}
  share.disabled=true;
  try{await navigator.share({title,url});}
  catch(error){if(error?.name!=='AbortError')manual();}
  finally{share.disabled=false;}
 };
}
