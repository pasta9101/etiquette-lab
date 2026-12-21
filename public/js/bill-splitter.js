export function calculateBill(input){
 const {people,drinkers,food,drinks,taxRate,tipRate,taxAmount,tipAmount,feeMode='rates'}=input;
 if(!['rates','amounts'].includes(feeMode))throw Error('Choose percentages or exact amounts for tax and tip.');
 if(!Number.isInteger(people)||people<1||people>50)throw Error('Choose 1–50 people.');
 if(!Number.isInteger(drinkers)||drinkers<0||drinkers>people)throw Error('The number sharing drinks must be between zero and the number of people.');
 for(const [label,value,max] of [['Food',food,100000],['Drinks',drinks,100000],...(feeMode==='amounts'?[['Tax amount',taxAmount,100000],['Tip amount',tipAmount,100000]]:[['Tax',taxRate,100],['Tip',tipRate,100]])])if(!Number.isFinite(value)||value<0||value>max)throw Error(label+' is outside the supported range.');
 const hundredths=(value,label)=>{
  const scaled=value*100,units=Math.round(scaled);
  if(Math.abs(scaled-units)>0.000001)throw Error(label+' supports up to two decimal places.');
  return units;
 };
 const foodCents=hundredths(food,'Food'),drinkCents=hundredths(drinks,'Drinks');
 if(drinkCents>0&&!drinkers)throw Error('Choose who is sharing the drinks, or set drinks to zero.');
 // Integer cents × integer basis points avoid binary floating-point half-cent errors.
 const roundFee=basisPoints=>Math.floor((subtotal*basisPoints+5000)/10000);
 const subtotal=foodCents+drinkCents;
 const tax=feeMode==='amounts'?hundredths(taxAmount,'Tax amount'):roundFee(hundredths(taxRate,'Tax'));
 const tip=feeMode==='amounts'?hundredths(tipAmount,'Tip amount'):roundFee(hundredths(tipRate,'Tip'));
 const fees=tax+tip;
 if(!subtotal&&fees)throw Error('Enter a food or drinks subtotal before allocating tax and tip.');
 const nondrinkers=people-drinkers;
 const bases=Array.from({length:people},(_,i)=>Math.floor(foodCents/people)+(i<foodCents%people?1:0)+(i>=nondrinkers?(Math.floor(drinkCents/drinkers)+(i-nondrinkers<drinkCents%drinkers?1:0)):0));
 const feeParts=bases.map(base=>subtotal?Math.floor(fees*base/subtotal):0);
 let remaining=fees-feeParts.reduce((a,b)=>a+b,0);
 const priority=bases.map((base,i)=>({i,remainder:subtotal?(fees*base)%subtotal:0})).sort((a,b)=>b.remainder-a.remainder||a.i-b.i);
 for(let i=0;i<remaining;i++)feeParts[priority[i].i]++;
 const amounts=bases.map((base,i)=>base+feeParts[i]);
 const range=list=>list.length?{min:Math.min(...list),max:Math.max(...list),count:list.length}:null;
 return {feeMode,people,drinkers,foodCents,drinkCents,subtotal,tax,tip,total:subtotal+fees,amounts,withoutDrinks:range(amounts.slice(0,nondrinkers)),withDrinks:range(amounts.slice(nondrinkers))};
}
if(typeof document!=='undefined'){
 const form=document.querySelector('#bill-form'),error=document.querySelector('#bill-error'),result=document.querySelector('#bill-result'),body=document.querySelector('#bill-rows'),copy=document.querySelector('#bill-copy'),copyStatus=document.querySelector('#bill-copy-status'),fallback=document.querySelector('#bill-copy-fallback');
 const money=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
 let latest=null;
 const groupText=group=>group?(money(group.min)+(group.max!==group.min?'–'+money(group.max):'')):'—';
 function render(data){
  latest=data;error.textContent='';result.hidden=false;body.replaceChildren();
  document.querySelector('#bill-fee-note').textContent=data.feeMode==='amounts'?'Exact tax and tip amounts, allocated in proportion to assigned food and drinks.':'Tax and tip calculated from the entered percentages on the pre-tax subtotal.';
  document.querySelector('#bill-total').textContent=money(data.total);
  document.querySelector('#bill-tax-total').textContent=money(data.tax);
  document.querySelector('#bill-tip-total').textContent=money(data.tip);
  for(const [key,group] of [['without',data.withoutDrinks],['with',data.withDrinks]]){
   document.querySelector('#bill-'+key+'-card').hidden=!group;
   document.querySelector('#bill-'+key+'-amount').textContent=groupText(group);
   document.querySelector('#bill-'+key+'-count').textContent=group?group.count+' '+(group.count===1?'person':'people')+' · each':'';
  }
  const comparison=document.querySelector('#bill-even');
  comparison.hidden=!data.drinkCents||!data.withoutDrinks;
  comparison.textContent='';
  if(!comparison.hidden){
   const base=Math.floor(data.total/data.people),extra=data.total%data.people;
   const n=data.withoutDrinks.count;
   const delta=base*n+Math.min(n,extra)-data.amounts.slice(0,n).reduce((sum,c)=>sum+c,0);
   const split=extra?extra+' × '+money(base+1)+' and '+(data.people-extra)+' × '+money(base):money(base)+' each';
   const who=n===1?'The person who skipped drinks':'The '+n+' people who skipped drinks';
   comparison.textContent='Even split: '+split+'. '+who+' would pay '+(delta===0?'the same amount':money(Math.abs(delta))+(delta>0?' more':' less'))+(n>1?' as a group':'')+'.';
  }
  data.amounts.forEach((amount,i)=>{
   const row=document.createElement('tr');const name=document.createElement('td');name.textContent='Person '+(i+1);
   const type=document.createElement('td');type.textContent=i<data.people-data.drinkers?'No drinks':'Shares drinks';
   const value=document.createElement('td');value.textContent=money(amount);row.append(name,type,value);body.append(row);
  });
  copy.disabled=false;copyStatus.textContent='';fallback.hidden=true;
 }
 function calculate(){
  try{
   const feeMode=form.elements.namedItem('feeMode').value;
   const keys=['people','drinkers','food','drinks',...(feeMode==='amounts'?['taxAmount','tipAmount']:['taxRate','tipRate'])];
   const fields=Object.fromEntries(keys.map(key=>{
    const value=form.elements.namedItem(key).value.trim();
    if(value==='')throw Error('Complete each active field; enter 0 when no amount applies.');
    return [key,Number(value)];
   }));
   render(calculateBill({...fields,feeMode}));
  }
  catch(e){latest=null;result.hidden=true;copy.disabled=true;error.textContent=e.message;}
 }
 form.addEventListener('submit',event=>{event.preventDefault();calculate();});
 function invalidate(){latest=null;result.hidden=true;copy.disabled=true;error.textContent='';copyStatus.textContent='';fallback.hidden=true;}
 function updateFeeMode(){
  const exact=form.elements.namedItem('feeMode').value==='amounts';
  document.querySelector('#bill-rate-inputs').hidden=exact;
  document.querySelector('#bill-amount-inputs').hidden=!exact;
  for(const key of ['taxRate','tipRate'])form.elements.namedItem(key).disabled=exact;
  for(const key of ['taxAmount','tipAmount'])form.elements.namedItem(key).disabled=!exact;
  invalidate();
 }
 form.addEventListener('input',invalidate);
 form.elements.namedItem('feeMode').addEventListener('change',updateFeeMode);
 copy.onclick=async()=>{
  if(!latest)return;
  const lines=['Dinner bill split: '+latest.people+' people'];
  if(latest.withoutDrinks)lines.push('Without drinks: '+groupText(latest.withoutDrinks)+' each ('+latest.withoutDrinks.count+' people)');
  if(latest.withDrinks)lines.push('Sharing drinks: '+groupText(latest.withDrinks)+' each ('+latest.withDrinks.count+' people)');
  lines.push('Per-person amounts:');
  latest.amounts.forEach((amount,i)=>lines.push('Person '+(i+1)+' ('+(i<latest.people-latest.drinkers?'No drinks':'Shares drinks')+'): '+money(amount)));
  lines.push('Tax: '+money(latest.tax),'Tip: '+money(latest.tip),latest.feeMode==='amounts'?'Tax and tip entered as exact amounts.':'Tax and tip calculated from percentages.');
  lines.push('Total: '+money(latest.total),'Food shared by everyone; drinks shared by '+latest.drinkers+'. Tax and tip allocated by order cost.','https://etiquettea.com/tools/split-bill');
  const text=lines.join('\n');
  try{await navigator.clipboard.writeText(text);copyStatus.textContent='Breakdown copied.';fallback.hidden=true;}
  catch{fallback.value=text;fallback.hidden=false;copyStatus.textContent='Select and copy the breakdown below.';}
 };
 document.querySelector('#bill-share').onclick=async()=>{
  const url='https://etiquettea.com/tools/split-bill?utm_source=share&utm_medium=referral&utm_campaign=dinner_calculator';
  const status=document.querySelector('#bill-share-status'),manual=document.querySelector('#bill-share-fallback');
  manual.hidden=true;status.textContent='';
  try{
   if(navigator.share)await navigator.share({title:'Dinner bill splitter for drinkers and nondrinkers',text:'Split shared food, drinks, tax and tip to the cent.',url});
   else{await navigator.clipboard.writeText(url);status.textContent='Calculator link copied.';}
  }catch(e){if(e.name==='AbortError')return;manual.value=url;manual.hidden=false;status.textContent='Select and copy the calculator link below.';}
 };
 updateFeeMode();calculate();
}

