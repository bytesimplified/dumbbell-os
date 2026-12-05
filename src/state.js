'use strict';

const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];

let day=(new Date().getDay()+6)%7,tab='plan',lib='squat',filter='All',libPlaying=false,sessionPlaying=false,session=null,lastFrame=0;
const say=s=>{$('status').textContent=s};
