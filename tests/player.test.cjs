const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
test('approved exercise catalogue and local player initialize',()=>{
  const nodes=new Map();
  const element=id=>{
    if(!nodes.has(id))nodes.set(id,{id,hidden:false,paused:true,children:[],style:{},classList:{toggle(){}},setAttribute(){},replaceChildren(){this.children=[]},append(x){this.children.push(x)},addEventListener(){},load(){},play(){this.paused=false;return Promise.resolve()},pause(){this.paused=true},insertAdjacentHTML(){}});
    return nodes.get(id);
  };
  const env={document:{getElementById:element,createElement:()=>element(Symbol())},location:{origin:'https://appassets.androidplatform.net'},window:{scrollTo(){}},assert};
  vm.createContext(env);
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const scripts=[...html.matchAll(/<script defer src="([^"]+)"><\/script>/g)].map(m=>m[1]);
  assert.equal(scripts.length,3);
  for(const file of scripts)vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),env,{filename:file});
  vm.runInContext("assert.equal(exercises.length,4); assert.equal(video.src,'videos/'+exercises[0].file); select(2); assert.equal(video.src,'videos/'+exercises[2].file); $('speed').onclick(); assert.equal(video.playbackRate,0.5); assert.equal($('list').children.length,4);",env);
});
