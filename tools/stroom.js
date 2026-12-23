'use strict';
// Alarm als de lader van een laptop geen stroom meer krijgt.
const w=i=>H.talen[taal].w[i];let accu=null,aan=false,geluid=null,klok=0,slot=null;
function piep(sec=.35){if(!geluid)return;const o=geluid.createOscillator(),g=geluid.createGain(),t=geluid.currentTime;o.type='square';o.frequency.setValueAtTime(880,t);o.frequency.setValueAtTime(660,t+sec/2);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+sec);o.connect(g).connect(geluid.destination);o.start(t);o.stop(t+sec)}
const maakGeluid=async()=>{geluid||=new(window.AudioContext||window.webkitAudioContext)();await geluid.resume()};
const wakker=async()=>{try{slot=await navigator.wakeLock.request('screen')}catch{}};
let was=null;function toon(){const op=accu.charging,p=Math.round(accu.level*100);$('stand').textContent=(op?'🔌 '+w(26):'⚡ '+w(27))+' · '+w(28)+' '+p+'%';$('stand').className=op?'':'alert';
 if(was!==null&&was!==op)$('log').prepend(maak('li',{},new Date().toLocaleString(taal)+' · '+(op?w(26):w(27))));was=op;
 clearInterval(klok);klok=0;if(aan&&!op){piep();klok=setInterval(piep,1000)}document.title=(aan&&!op?'⚡ '+w(27):w(22))+' · '+H.talen[taal].n;$('knop').textContent=w(aan?25:24);$('knop').disabled=!aan&&!op;$('melding').textContent=!aan&&!op?w(34):''}
$('knop').addEventListener('click',async()=>{aan=!aan;if(aan){await maakGeluid();wakker()}else{slot?.release().catch(()=>{});slot=null}toon()});
$('test').addEventListener('click',async()=>{await maakGeluid();piep()});
document.addEventListener('visibilitychange',()=>{if(aan&&document.visibilityState==='visible')wakker()});
window.vernieuw=async()=>{if(!navigator.getBattery){$('knop').hidden=true;$('melding').textContent=w(29);return}accu=await navigator.getBattery();for(const e of['chargingchange','levelchange'])accu.addEventListener(e,toon);toon()};
