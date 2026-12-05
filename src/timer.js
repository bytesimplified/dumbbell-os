'use strict';
let timer={phase:'ready',set:1,left:30,duration:30,running:false,deadline:0};
function setting(id){return Number($(id).value)}
function resetTimer(useDefaults=false){const e=exercises[selected];if(useDefaults){$('work-time').value=String(e.work);$('rest-time').value=String(e.rest);$('set-count').value=String(e.sets)}timer={phase:'ready',set:1,left:setting('work-time'),duration:setting('work-time'),running:false,deadline:0};renderTimer()}
function renderTimer(){const {phase,set,left,duration,running}=timer;const n=setting('set-count');$('phase').textContent=(phase==='done'?'COMPLETE':phase.toUpperCase()+' · SET '+set+' / '+n);$('clock').textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');$('reps').textContent=exercises[selected].reps;$('timing').textContent=setting('work-time')+'s work · '+setting('rest-time')+'s rest';$('set-progress').style.width=(phase==='done'?100:Math.max(0,100*(1-left/duration)))+'%';$('timer-start').textContent=phase==='done'?'Start again':running?'Pause':phase==='ready'?'Start set':'Resume';$('timer-next').textContent=phase==='rest'?'Skip rest':'Finish set';$('timer-next').disabled=phase==='done'||phase==='ready';for(const id of ['work-time','rest-time','set-count'])$(id).disabled=phase!=='ready'&&phase!=='done'}
function beginPhase(phase,seconds){timer.phase=phase;timer.left=seconds;timer.duration=seconds;timer.running=true;timer.deadline=Date.now()+seconds*1000;renderTimer()}
function nextPhase(){if(timer.phase==='work'){if(timer.set>=setting('set-count')){timer.phase='done';timer.left=0;timer.running=false;renderTimer()}else beginPhase('rest',setting('rest-time'))}else if(timer.phase==='rest'){timer.set++;beginPhase('work',setting('work-time'))}}
function pauseTimer(){if(timer.running){timer.left=Math.max(1,Math.ceil((timer.deadline-Date.now())/1000));timer.running=false;renderTimer()}}
function toggleTimer(){if(timer.running){pauseTimer();return}if(timer.phase==='done')resetTimer();if(timer.phase==='ready'){beginPhase('work',setting('work-time'));return}timer.running=true;timer.deadline=Date.now()+timer.left*1000;renderTimer()}
function tick(){if(!timer.running)return;timer.left=Math.max(0,Math.ceil((timer.deadline-Date.now())/1000));if(timer.left===0)nextPhase();else renderTimer()}
$('timer-start').onclick=toggleTimer;$('timer-next').onclick=nextPhase;$('timer-reset').onclick=()=>resetTimer();
for(const id of ['work-time','rest-time','set-count'])$(id).onchange=()=>resetTimer();
setInterval(tick,200);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseTimer()});
