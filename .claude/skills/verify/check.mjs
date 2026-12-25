// Behaviour checks in hidden Chrome and Safari's engine (WebKit), desktop and phone.
// Usage: node check.mjs [url]   Screenshots go to the folder printed at the end.
import {mkdtempSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {chromium,webkit} from 'playwright-core'
import {serve,sleep} from './lib.mjs'
const local=process.argv[2]?.startsWith('http')?null:await serve()
const base=local?.url||process.argv[2],shots=mkdtempSync(join(tmpdir(),'verify-shots-'))
const screens={work:'gallery',experience:'career',education:'education',skills:'skills',research:'library',about:'personal'}
const projects=['cics-alumni','dress-code','swafo-portal','kucognition','septiclear','supplysense','scan-archive-pro','duty-hours-tracker']
const engines={
 chrome:()=>chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}),
 safari:()=>webkit.launch({headless:true})
}
let failed=0,passed=0
async function check(engine,browser,phone){
 const name=engine+(phone?' phone':' desktop')
 const context=await browser.newContext({ignoreHTTPSErrors:true,viewport:phone?{width:390,height:844}:{width:1440,height:900},...(phone&&{hasTouch:true,isMobile:true,deviceScaleFactor:2})})
 const test=(ok,label,detail='')=>{ok?passed++:failed++;if(!ok)console.log(`FAIL ${name}: ${label} ${detail}`)}
 const fresh=async hash=>{
  const page=await context.newPage(),problems=[]
  page.on('pageerror',e=>problems.push(e.message))
  page.on('response',r=>{if(r.status()>=400)problems.push(r.status()+' '+r.url())})
  await page.goto(base+hash,{waitUntil:'domcontentloaded'})
  return {page,problems}
 }
 const until=(page,fn,arg,timeout=12000)=>page.waitForFunction(fn,arg,{timeout}).then(()=>true,()=>false)
 const at=(page,screen,ms)=>until(page,s=>document.body.dataset.screen===s,screen,ms)
 const frameOf=async(page,id)=>(await page.$('#'+id)).contentFrame()

 // Home: the intro ends, the portrait is drawn and the turn finishes.
 let stalled
 const home=await fresh('')
 test(await until(home.page,()=>document.querySelector('#introLoad').hidden&&document.querySelector('#actor').classList.contains('ready')),'intro and turn finish')
 test(await home.page.evaluate(()=>{const c=document.querySelector('#portrait');return c.getContext('2d').getImageData(c.width*.55,c.height*.3,1,1).data[3]>200}),'portrait is drawn')
 test(await home.page.evaluate(()=>{const c=document.querySelector('#portrait');return c.getContext('2d').getImageData(4,4,1,1).data[3]===0}),'portrait background is transparent')
 test(await home.page.evaluate(()=>{const n=performance.getEntriesByType('resource').filter(e=>/turn\/.*\d\d\.webp/.test(e.name)).map(e=>e.name);return n.length===new Set(n).size}),'portrait frames download once')
 test(await home.page.evaluate(small=>performance.getEntriesByType('resource').some(e=>e.name.includes('turn/small/'))===small,phone),'right frame size for this screen')
 await home.page.screenshot({path:join(shots,name.replace(' ','-')+'-home.png')})
 for(const [route,id] of Object.entries(screens)){
  await home.page.evaluate(r=>{location.hash='/'+r},route)
  test(await at(home.page,route),'opens '+route)
  const frame=await frameOf(home.page,id)
  await frame.waitForLoadState('load')
  await sleep(750)
  test(await home.page.evaluate(i=>{const f=document.getElementById(i);return !f.inert&&getComputedStyle(f).visibility==='visible'},id),route+' is visible')
  const layout=await frame.evaluate(()=>({broken:[...document.images].filter(i=>i.getAttribute('src')&&i.loading!=='lazy'&&i.complete&&!i.naturalWidth).map(i=>i.src),wide:document.documentElement.scrollWidth-innerWidth,anton:document.fonts.check('20px Anton')}))
  test(!layout.broken.length,route+' images load',layout.broken.join(' '))
  test(layout.wide<=1,route+' has no sideways scroll',layout.wide+'px')
  test(layout.anton,route+' heading font')
  await home.page.screenshot({path:join(shots,`${name.replace(' ','-')}-${route}.png`)})
 }
 await home.page.evaluate(()=>{location.hash='/home'})
 test(await until(home.page,()=>document.querySelector('#actor').classList.contains('ready')),'portrait replays on return')

 // A frame that never arrives must not freeze the page (30 second safety limit).
 if(!phone){
  const page=await context.newPage()
  await page.route('**/turn/30.webp*',()=>{})
  await page.goto(base,{waitUntil:'domcontentloaded'})
  stalled=until(page,()=>document.querySelector('#actor').classList.contains('ready')&&document.querySelector('#introLoad').hidden,null,36000).then(async ok=>{test(ok,'recovers when a frame never arrives');await page.close()})
 }

 // A link sent to someone opens the right project from a cold start.
 const openProject=async id=>{
  const {page,problems}=await fresh('#/work/'+id)
  await at(page,'work')
  const frame=await frameOf(page,'gallery')
  const ok=await until(frame,want=>document.getElementById(want)?.dataset.pos==='0',id)
  test(ok,'link centres '+id)
  await sleep(700)
  await frame.evaluate(want=>document.getElementById(want).click(),id)
  const popup=await until(frame,want=>{
   const d=document.querySelector('dialog')
   return d.open&&d.querySelector('.bar small').textContent===document.getElementById(want).querySelector('small').dataset.full
  },id,4000)
  test(popup,'popup opens for '+id)
  test(!problems.length,'no errors on '+id,problems.join(' '))
  await page.close()
 }
 await Promise.all([0,1,2].map(async k=>{for(let i=k;i<projects.length;i+=3)await openProject(projects[i])}))

 test(!home.problems.length,'no script errors or missing files',home.problems.join(' '))
 await stalled
 await context.close()
}
// One long scroll moves exactly one screen. It runs alone, because a busy
// machine leaves gaps between wheel events, and a gap means a new scroll.
async function scrolling(engine,browser){
 const page=await browser.newPage({ignoreHTTPSErrors:true,viewport:{width:1440,height:900}})
 const here=()=>page.evaluate(()=>document.body.dataset.screen)
 await page.goto(base+'#/experience',{waitUntil:'load'})
 await page.waitForFunction(()=>[...document.querySelectorAll('iframe')].every(f=>f.contentDocument?.readyState==='complete'&&f.contentWindow.location.href!=='about:blank'))
 for(const f of page.frames())await f.evaluate(()=>addEventListener('wheel',e=>{const w=top;w.__gap=Math.max(w.__gap||0,w.__last?performance.timeOrigin+e.timeStamp-w.__last:0);w.__last=performance.timeOrigin+e.timeStamp},{passive:true,capture:true}))
 await page.mouse.move(700,500)
 for(const next of ['education','skills','research']){
  const from=await here()
  let now,gap
  for(let tries=0;tries<4;tries++){
   if(tries){await page.evaluate(r=>{location.hash='/'+r},from)}
   await sleep(1000)
   await page.evaluate(()=>{window.__gap=0;window.__last=0})
   const pending=[]
   for(let i=0;i<45;i++){pending.push(page.mouse.wheel(0,60));await sleep(16)}
   await Promise.all(pending)
   await sleep(700)
   now=await here();gap=await page.evaluate(()=>window.__gap)
   if(gap<125)break
  }
  if(gap>=125){failed++;console.log(`INCONCLUSIVE ${engine}: scroll to ${next}, test events had a ${Math.round(gap)} ms gap`)}
  else if(now===next)passed++
  else{failed++;console.log(`FAIL ${engine}: one scroll reaches ${next}, got ${now} (largest gap ${Math.round(gap)} ms)`)}
  if(now!==next)await page.evaluate(r=>{location.hash='/'+r},next)
 }
 await page.close()
}
const crashed=r=>{if(r.status==='rejected'){failed++;console.log('FAIL '+r.reason.message)}}
const only=process.argv.includes('--scroll')
const browsers=Object.fromEntries(await Promise.all(Object.entries(engines).map(async([name,launch])=>[name,await launch()])))
if(!only)(await Promise.allSettled(Object.entries(browsers).flatMap(([name,b])=>[check(name,b,false),check(name,b,true)]))).forEach(crashed)
for(const [name,b] of Object.entries(browsers))(await Promise.allSettled([scrolling(name,b)])).forEach(crashed)
await Promise.all(Object.values(browsers).map(b=>b.close()))
local?.close()
console.log(`${passed} passed, ${failed} failed. Screenshots: ${shots}`)
process.exit(failed?1:0)
