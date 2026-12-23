'use strict';
const W=i=>H.talen[taal].u[i],zeg=(t,p)=>{$('melding').textContent=t;$('balk').hidden=p===undefined;$('balk').value=p||0},web=location.protocol!=='file:';let map=null,toonAuto=()=>{};
async function doe(m){$('start').disabled=$('weer').disabled=true;zeg(W(15),0);try{const r=await Stick.werkBij(m,p=>zeg(W(15)+' '+p+'%',p));if(r==='map'){zeg(W(7));return false}zeg(r==='gelijk'?W(8):'✓ '+r+' · '+W(9));return true}catch{zeg(W(10));return false}finally{$('start').disabled=$('weer').disabled=false}}
async function stand(){$('weer').hidden=!map;$('website').hidden=web;const aan=web&&map&&await map.queryPermission({mode:'readwrite'})==='granted';$('auto').textContent=aan?'✓ '+W(13):W(14)}
$('start').addEventListener('click',async()=>{let m;try{m=await showDirectoryPicker({id:'noodkompas',mode:'readwrite'})}catch(e){if(e.name!=='AbortError')zeg(W(10));return}if(await doe(m)){map=m;try{await Stick.onthoud(m)}catch{}}stand()});
$('weer').addEventListener('click',async()=>{if(await map.requestPermission({mode:'readwrite'})==='granted')await doe(map);stand()});
window.vernieuw=()=>{if(!window.showDirectoryPicker){$('start').hidden=true;zeg(W(5))}stand()};
Stick.bekend().then(m=>{map=m;stand();if(web)Stick.waak((s,x)=>{if(s==='bezig')zeg(W(15),0);else if(s==='stap')zeg(W(15)+' '+x+'%',x);else if(s==='klaar'&&x!=='gelijk'&&x!=='map')zeg('✓ '+x+' · '+new Date().toLocaleTimeString(taal));else if(s==='klaar'){if(!$('balk').hidden)zeg(W(8))}else if(s==='fout'&&!$('balk').hidden)zeg(W(10))})});
