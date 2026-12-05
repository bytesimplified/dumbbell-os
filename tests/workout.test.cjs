const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname,'..');
test('all referenced scripts load and the workout flow works',()=>{

const nodes = new Map();
const element = id => {
  if (!nodes.has(id)) nodes.set(id,{id,textContent:'',innerHTML:'',style:{},dataset:{},classList:{toggle(){},add(){},remove(){}},scrollIntoView(){},append(){}});
  return nodes.get(id);
};
const saved = new Map();
const env = {document:{getElementById:element,querySelectorAll:()=>[],createElement:()=>element('created'),addEventListener(){},hidden:false},localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)},performance:{now:()=>0},matchMedia:()=>({matches:false}),requestAnimationFrame(){},setInterval(){},confirm:()=>true};

 const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
 const scripts = [...html.matchAll(/<script defer src="([^"]+)">\s*<\/script>/g)].map(m=>m[1]);
 assert.equal(scripts.length,8);
 assert.ok(fs.existsSync(path.join(root,'styles/app.css')));
 vm.createContext(env);
 for(const file of scripts) vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),env,{filename:file});
 env.assert=assert;
 vm.runInContext("\nassert.equal(Object.keys(exercises).length,10);\nassert.equal(days.length,7);\nfor(const d of days){const phases=intervals(d);assert.equal(phases.reduce((n,p)=>n+p.s,0),900);assert.ok(phases.every(p=>exercises[p.id]));}\nassert.equal(intervals(days[0]).filter(p=>p.kind==='Work').length,8);\nassert.ok($('week').innerHTML.includes('Mon'));\nassert.ok($('libsvg').innerHTML.includes('<line'));\nstart(); assert.ok(session); assert.equal(session.left,intervals(days[day])[0].s);\npauseActiveSession(); assert.equal(session.paused,true);\n$('pause').onclick(); assert.equal(session.paused,false);\nadvance(true);assert.equal(session.i,1);assert.equal(session.skipped,true);\nfinish(false);assert.equal(session,null);assert.equal(log.length,1);\nassert.equal(JSON.parse(localStorage.getItem('dumbbellfit-v2-log')).length,1);\n",env);
});
