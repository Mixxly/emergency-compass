'use strict';
const B=H.boeken,NM=c=>NAAM[c]||(H.kort[c]||[c])[0],url='https://download.kiwix.org/zim/';
const groep=(t,l,naam)=>maak('section',{className:'panel'},maak('h2',{},t),maak('ul',{},...l.map(x=>maak('li',{},maak('a',{href:url+x[1]},naam(x)),' · '+x[2].replace(/([KMG])$/,' $1B')))));
window.vernieuw=()=>{const eerst=l=>[...l].sort((a,b)=>(b[0]===taal)-(a[0]===taal)||(b[0]==='nl')-(a[0]==='nl')||(b[0]==='en')-(a[0]==='en'));
 $('boeken').replaceChildren(groep(T(35),eerst(B.med),x=>'Wikipedia '+T(35)+' · '+NM(x[0])),groep(T(36),B.prak.filter(x=>x[0]===taal||x[0]==='en'||x[0]==='nl'),x=>(H.talen[taal].b[x[3]]||x[3])+' · '+NM(x[0])),groep(T(34),eerst(B.wiki),x=>'Wikipedia · '+NM(x[0])),groep(T(37),eerst(B.reis),x=>'Wikivoyage · '+NM(x[0])))};
