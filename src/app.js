import {analyze,example,sensitivity} from './analyzer.js';
const groups = [
 ['Acquisition & resale',[['purchase','Purchase price ($)'],['repairs','Renovation ($)'],['closing','Purchase closing ($)'],['arv','After-repair value ($)'],['saleRate','Resale costs (%)'],['holding','Flip holding / financing ($)'],['assignment','Assignment fee ($)']]],
 ['Rental & financing',[['rent','Monthly gross rent ($)'],['vacancyRate','Vacancy (%)'],['expenses','Monthly operating costs ($)'],['downRate','Down payment (%)'],['interestRate','Annual interest (%)'],['years','Loan term (years)']]]
];
const form=document.querySelector('#inputs'), fields=document.querySelector('#fields');
const rates=new Set(['saleRate','vacancyRate','downRate']);
for(const [group, items] of groups){
 const fs=document.createElement('fieldset'), legend=document.createElement('legend');legend.textContent=group;fs.append(legend);
 for(const [key,label] of items){
  const l=document.createElement('label');l.textContent=label;
  const input=document.createElement('input');Object.assign(input,{name:key,type:'number',required:true,min:key==='years'?'1':'0',step:key==='years'?'1':'any',value:example[key]});
  if(rates.has(key))input.max='100';if(key==='years')input.max='50';
  l.append(input);fs.append(l);
 }fields.append(fs);
}
const currency=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const money=v=>v===null?'N/A':currency.format(v), pct=v=>v===null?'N/A':v.toFixed(1)+'%';
const moneyKeys=['flipProfit','saleCosts','projectCost','buyerCost','buyerProfit','loan','debtService','effectiveRent','noi','cashFlow','cashInvested'];
const percentKeys=['flipRoi','cashOnCash','capRate'];
const set=(id,value)=>{document.getElementById(id).textContent=value;};
let latest=null;
function renderScenarios(scenarios){
 const body=document.querySelector('#scenario-body');body.replaceChildren();
 for(const scenario of scenarios){
  const tr=document.createElement('tr');
  const th=document.createElement('th');th.scope='row';th.textContent=scenario.label;tr.append(th);
  for(const key of ['flipProfit','buyerProfit','cashFlow']){
   const td=document.createElement('td');td.textContent=money(scenario[key]);td.classList.toggle('negative',scenario[key]<0);tr.append(td);
  }body.append(tr);
 }
}
function update(){
 try{
  const input=Object.fromEntries(Object.keys(example).map(k=>[k,form.elements[k].valueAsNumber]));
  const result=analyze(input);latest={input,result,scenarios:sensitivity(input)};
  renderScenarios(latest.scenarios);
  for(const k of moneyKeys)set(k,money(result[k]));for(const k of percentKeys)set(k,pct(result[k]));
  set('flipProfit2',money(result.flipProfit));set('fee',money(input.assignment));set('dscr',result.dscr===null?'N/A':result.dscr.toFixed(2)+'×');
  for(const k of ['flipProfit','flipProfit2','buyerProfit','cashFlow']){const el=document.getElementById(k);el.classList.toggle('negative',result[k==='flipProfit2'?'flipProfit':k]<0);}
  set('error','');document.querySelector('#export').disabled=false;
 }catch(e){latest=null;renderScenarios([]);for(const k of [...moneyKeys,...percentKeys,'flipProfit2','fee','dscr'])set(k,'—');set('error',e.message);document.querySelector('#export').disabled=true;}
}
form.addEventListener('input',update);form.addEventListener('submit',e=>e.preventDefault());
document.querySelector('#reset').addEventListener('click',()=>{for(const [k,v] of Object.entries(example))form.elements[k].value=v;update();});
document.querySelector('#export').addEventListener('click',()=>{
 if(!latest)return;const rows=['section,metric,value',...Object.entries(latest.input).map(([k,v])=>'input,'+k+','+v),...Object.entries(latest.result).map(([k,v])=>'result,'+k+','+(v??'N/A')),...latest.scenarios.flatMap(({label,...metrics})=>Object.entries(metrics).map(([k,v])=>'scenario '+label+','+k+','+v))];const url=URL.createObjectURL(new Blob([rows.join('\n')],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='deal-analysis.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});update();
