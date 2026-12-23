'use strict';
// Toon bij de gidsen alleen het advies van het gekozen land.
const ZONE={'Europe/Amsterdam':'NL','Europe/Istanbul':'TR','Asia/Istanbul':'TR','Europe/Berlin':'DE','Europe/Busingen':'DE','Europe/Brussels':'BE','Europe/Paris':'FR','Europe/Madrid':'ES','Atlantic/Canary':'ES','Africa/Ceuta':'ES','Europe/Warsaw':'PL','Europe/Kyiv':'UA','Europe/Kiev':'UA','Europe/London':'GB','Europe/Vienna':'AT','Europe/Zurich':'CH'};
let gekozen=null;try{gekozen=localStorage.getItem('noodkompas-land')}catch{}
if(![...$('land').options].some(o=>o.value===gekozen)){try{gekozen=ZONE[Intl.DateTimeFormat().resolvedOptions().timeZone]}catch{}gekozen||='XX'}
const toonLand=()=>{$('land').value=gekozen;for(const e of document.querySelectorAll('[data-land]'))e.hidden=e.dataset.land!==gekozen};
$('land').addEventListener('change',e=>{gekozen=e.target.value;try{localStorage.setItem('noodkompas-land',gekozen)}catch{}toonLand()});
window.vernieuw=toonLand;
