'use strict';
const KORT=H.kort,alle={...Object.fromEntries(Object.entries(NAAM))};for(const c in KORT)alle[c]=KORT[c][0];
let naar='en',mijn=null;
const zin=(c,i)=>H.talen[c]?H.talen[c].z[i]:i<2?KORT[c][i+1]:null,eigen=(c,i)=>i===4?H.talen[c].k[8]:H.talen[c].z[i];
function zeg(t,c){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=c;speechSynthesis.speak(u)}
window.vernieuw=()=>{if(naar===taal)naar=taal==='nl'?'en':'nl';$('mijn').replaceChildren(...Object.keys(NAAM).map(c=>maak('option',{value:c,selected:c===taal},NAAM[c])));
 $('naar').replaceChildren(...Object.keys(alle).filter(c=>c!==taal).map(c=>maak('option',{value:c,selected:c===naar},alle[c])));
 $('lijst').replaceChildren(...H.talen.nl.z.map((_,i)=>{const b=zin(naar,i);if(!b)return null;return maak('div',{className:'rij'},maak('button',{type:'button',className:'zin',op:{click:()=>{$('grootzin').textContent=b;$('grootzin').lang=naar;$('groot').showModal()}}},maak('span',{},eigen(taal,i)),maak('b',{lang:naar},b)),maak('button',{type:'button','aria-label':'🔊 '+b,op:{click:()=>zeg(b,naar)}},'🔊'))}).filter(Boolean))};
$('mijn').addEventListener('change',e=>{const x=e.target.value;try{localStorage.setItem('noodkompas-taal',x)}catch{}location.href=pad(PAGINA,x)});$('naar').addEventListener('change',e=>{naar=e.target.value;vernieuw()});$('groot').addEventListener('click',()=>$('groot').close());
