'use strict';
const $=id=>document.getElementById(id), video=$('demo');
const androidOffline=location.origin==='https://appassets.androidplatform.net';
let selected=0,slow=false;
function currentMedia(){return media[exercises[selected].clip]}
function loadVideo(){const m=currentMedia();$('overlay').hidden=false;$('message').textContent='Loading video…';$('retry').hidden=true;$('source').hidden=true;video.src=androidOffline?'videos/'+m.file:m.url;video.muted=true;video.playbackRate=slow?.5:1;video.load();tryPlay()}
function tryPlay(){const p=video.play();if(p)p.catch(e=>{if(e.name==='NotAllowedError'){$('overlay').hidden=false;$('message').textContent='Tap to play';$('retry').hidden=false}})}
video.addEventListener('loadedmetadata',()=>{video.playbackRate=slow?.5:1});
video.addEventListener('canplay',()=>{$('overlay').hidden=true});
video.addEventListener('playing',()=>{$('overlay').hidden=true;$('play').textContent='Ⅱ Pause';$('indicator').textContent=exercises[selected].reference?'REFERENCE · LOOP':'DEMO · LOOP'});
video.addEventListener('pause',()=>{$('play').textContent='▶ Play';$('indicator').textContent='DEMO · PAUSED'});
video.addEventListener('error',()=>{$('overlay').hidden=false;$('message').textContent=androidOffline?'Video unavailable. Reinstall the app.':'Video unavailable. Check internet.';$('retry').hidden=false;$('source').hidden=androidOffline});
$('play').onclick=()=>{if(video.paused)tryPlay();else video.pause()};
$('speed').onclick=()=>{slow=!slow;video.playbackRate=slow?.5:1;$('speed').classList.toggle('active',slow);$('speed').setAttribute('aria-pressed',String(slow));$('speed').textContent=slow?'1× Normal':'0.5× Slow'};
$('full').onclick=async()=>{try{if(video.requestFullscreen)await video.requestFullscreen();else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();else video.controls=true}catch(e){video.controls=true}};
$('retry').onclick=()=>{if(video.error)loadVideo();else tryPlay()};
