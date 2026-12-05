'use strict';

const datekey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const monday=()=>{let d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
const dayDate=i=>{let d=monday();d.setDate(d.getDate()+i);return datekey(d)};
let log=[],storageOK=true;try{log=JSON.parse(localStorage.getItem('dumbbellfit-v2-log')||'[]');if(!Array.isArray(log))log=[]}catch(e){storageOK=false;log=[]}
function save(){try{localStorage.setItem('dumbbellfit-v2-log',JSON.stringify(log));storageOK=true}catch(e){storageOK=false}if(!storageOK)$('storageNotice').textContent='Browser storage unavailable. History lasts only while this page is open.'}
