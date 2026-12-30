/* Turns a short recording into words, on this device. Nothing is sent anywhere: the only downloads are this app's own files, once.
   Speech model: Moonshine tiny (English), MIT, Copyright (c) 2025 Useful Sensors, Inc. Runtime: ONNX Runtime Web, MIT, Copyright (c) Microsoft Corporation. */
import * as ort from './ort.mjs';
const FILES={run:0,hear:0,write:0,words:0};let ready=null;
const SIZE={"run": 2868709, "hear": 5584401, "write": 15110495, "words": 121082},ALL=Object.values(SIZE).reduce((a,b)=>a+b,0);
async function file(n,tell){const u=new URL(n+'.gz',import.meta.url).href;let c=null;try{c=await caches.open('daily-voice-1')}catch{}
  let r=await c?.match(u);if(!r){const x=await fetch(u,{cache:'no-store'});if(!x.ok)throw Error('download');const rd=x.body.getReader(),p=[];for(;;){const{done,value}=await rd.read();if(done)break;p.push(value);FILES[n]+=value.length;tell()}const b=new Blob(p);if(b.size!==SIZE[n])throw Error('download');try{await c?.put(u,new Response(b))}catch{}r=new Response(b)}
  FILES[n]=SIZE[n];tell();const h=new Uint8Array(await r.arrayBuffer());
  /* some servers unpack .gz by themselves */return h[0]===31&&h[1]===139?new Uint8Array(await new Response(new Blob([h]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()):h}
const load=()=>ready??=(async()=>{const tell=()=>postMessage({part:Object.values(FILES).reduce((a,b)=>a+b,0)/ALL});const[run,hear,write,words]=await Promise.all(['run','hear','write','words'].map(n=>file(n,tell)));
  ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;ort.env.wasm.wasmBinary=run.buffer;const o={executionProviders:['wasm']};const E=await ort.InferenceSession.create(hear,o),D=await ort.InferenceSession.create(write,o);postMessage({ready:1});return{E,D,W:JSON.parse(new TextDecoder().decode(words))}})().catch(e=>{ready=null;for(const k in FILES)FILES[k]=0;throw e});
async function words(a){const{E,D,W}=await load(),T=ort.Tensor,h=(await E.run({input_values:new T('float32',a,[1,a.length])})).last_hidden_state,p={},out=[];
  for(let i=0;i<6;i++)for(const s of['decoder','encoder'])for(const k of['key','value'])p[`past_key_values.${i}.${s}.${k}`]=new T('float32',[],[0,8,1,36]);
  for(let i=0,id=1,m=Math.ceil(a.length/16000*6.500);i<m;i++){const r=await D.run({input_ids:new T('int64',[BigInt(id)],[1,1]),encoder_hidden_states:h,use_cache_branch:new T('bool',[i>0]),...p}),l=r.logits.data;let b=0;for(let j=1;j<l.length;j++)if(l[j]>l[b])b=j;if(b===2)break;out.push(id=b);for(const k in p)if(!i||k.includes('decoder'))p[k]=r[k.replace('past_key_values','present')]}
  const B=[],en=new TextEncoder();for(const t of out){const w=W[t]||'',x=/^<0x([0-9A-F]{2})>$/.exec(w);if(x)B.push(parseInt(x[1],16));else if(!/^<.*>$/.test(w))B.push(...en.encode(w.replace(/▁/g,' ')))}return new TextDecoder().decode(new Uint8Array(B)).trim()}
onmessage=async e=>{const{id,a}=e.data;try{if(a)postMessage({id,text:await words(a)});else await load()}catch(x){postMessage({id,bad:String(x?.message||x)})}};
