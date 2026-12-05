'use strict';
const base='https://raw.githubusercontent.com/ymove-app/exercise-api/81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/';
const fallback='https://cdn.jsdelivr.net/gh/ymove-app/exercise-api@81c4c84c66ddbcf96731e74b14c55c267ab04cc3/free-videos/';
const androidOffline=location.origin==='https://appassets.androidplatform.net';
const $=id=>document.getElementById(id),video=$('demo');let selected=0,slow=false,attempt=0;

function loadVideo(){const e=exercises[selected];$('overlay').hidden=false;$('message').textContent='Loading video…';$('retry').hidden=true;$('source').hidden=true;video.src=(androidOffline?'videos/':attempt===0?base:fallback)+e.file;video.muted=true;video.playbackRate=slow?.5:1;video.load();tryPlay();}
function tryPlay(){const promise=video.play();if(promise)promise.catch(err=>{if(err.name==='NotAllowedError'){$('overlay').hidden=false;$('message').textContent='Tap to play';$('retry').hidden=false;}})}
video.addEventListener('loadedmetadata',()=>{video.playbackRate=slow?.5:1});video.addEventListener('canplay',()=>{ $('overlay').hidden=true; });video.addEventListener('playing',()=>{$('overlay').hidden=true;$('play').textContent='Ⅱ Pause';$('indicator').textContent='DEMO · LOOP';});video.addEventListener('pause',()=>{$('play').textContent='▶ Play';$('indicator').textContent='DEMO · PAUSED';});video.addEventListener('error',()=>{if(!androidOffline&&attempt===0){attempt=1;loadVideo();return;}$('overlay').hidden=false;$('message').textContent=androidOffline?'Video unavailable. Reinstall the app.':'Video unavailable. Check your internet connection.';$('retry').hidden=false;$('source').hidden=androidOffline;});
