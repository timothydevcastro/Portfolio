// Cold-load time on a simulated phone. Usage: node speed.mjs [url] [runs]
// Phone: 390x844 at 3x, CPU slowed 4x, Chrome's "Fast 4G" network, empty cache.
import {serve,chrome} from './lib.mjs'
const local=process.argv[2]?.startsWith('http')?null:await serve()
const url=local?.url||process.argv[2],runs=+(process.argv[3]||5),results=[]
for(let i=0;i<runs;i++){
 const c=await chrome()
 try{
  await c.size(390,844,true,3)
  await c.send('Emulation.setCPUThrottlingRate',{rate:4})
  await c.send('Network.emulateNetworkConditions',{offline:false,latency:165,downloadThroughput:9e6/8,uploadThroughput:1.35e6/8})
  await c.send('Page.addScriptToEvaluateOnNewDocument',{source:`if(self===top){
   let seen=false;(function look(){
    const l=document.querySelector('#introLoad'),a=document.querySelector('#actor')
    if(l&&!l.hidden)seen=true
    if(window.__ready===undefined&&a?.classList.contains('shown')&&(!l||(seen&&l.hidden)))window.__ready=performance.now()
    if(window.__turned===undefined&&a?.classList.contains('ready'))window.__turned=performance.now()
    if(window.__turned===undefined)requestAnimationFrame(look)
   })()
   new PerformanceObserver(x=>{for(const e of x.getEntries())if(e.name==='first-contentful-paint')window.__fcp=e.startTime}).observe({type:'paint',buffered:true})}`})
  await c.open(url)
  if(!await c.until('window.__turned!==undefined',40000))throw Error('The portrait never finished')
  results.push(JSON.parse(await c.run(`JSON.stringify({fcp:__fcp,ready:__ready,turned:__turned,kb:performance.getEntriesByType('resource').filter(e=>e.responseEnd<=__ready).reduce((n,e)=>n+e.transferSize,0)/1024})`)))
 }finally{await c.close()}
}
local?.close()
const median=k=>results.map(r=>r[k]).sort((a,b)=>a-b)[results.length>>1]
console.log(`${url}\nturn length ${Math.round(median('turned')-median('ready'))} ms (smooth is about 1600) | runs ${runs} | first paint ${Math.round(median('fcp'))} ms | portrait visible ${Math.round(median('ready'))} ms (${results.map(r=>Math.round(r.ready)).join(', ')}) | turn finished ${Math.round(median('turned'))} ms | ${Math.round(median('kb'))} KB before visible`)
process.exit(median('ready')<2000?0:1)
