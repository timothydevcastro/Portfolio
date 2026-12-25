const mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>Math.min(1,Math.max(0,x))
// The head turn is a sequence of transparent stills drawn on one canvas.
// No video or filter is involved, so there is no background to show through.
const canvas=$('#portrait'), pen=canvas.getContext('2d')
const FRAMES=45, FPS=30
const load=src=>{const i=new Image();i.fetchPriority='high';i.src=src;return i}
// Phones get smaller moving frames. The still they settle on is always full size.
const frameFolder=matchMedia('(max-width:760px)').matches?'turn/small/':'turn/'
let settledStill
const front=()=>settledStill||=load('turn/front.webp')
// The other screens load once the turn ends, so they cannot make it stutter.
const loaded=new WeakSet(),waiting=new Map()
function loadScreen(frame){
 if(!frame.dataset.src)return
 frame.addEventListener('load',()=>{
  loaded.add(frame)
  for(const message of waiting.get(frame)||[])frame.contentWindow.postMessage(message,'*')
  waiting.delete(frame)
 },{once:true})
 frame.src=frame.dataset.src
 delete frame.dataset.src
}
function loadEye(){
 const eye=$('#macro')
 if(eye.dataset.src){eye.src=eye.dataset.src;delete eye.dataset.src}
}
function loadRest(){
 loadEye()
 document.querySelectorAll('iframe').forEach(loadScreen)
}
// A message to a screen that is still loading waits until it can be heard.
function tell(frame,message){
 loadScreen(frame)
 if(loaded.has(frame))frame.contentWindow.postMessage(message,'*')
 else waiting.set(frame,[...waiting.get(frame)||[],message])
}
const loader=$('#introLoad')
function dismissLoader(){
 if(loader.hidden)return
 loader.hidden=true
 $('nav').inert=false
 $('main').inert=false
}
if(!loader.hidden){
 $('nav').inert=true
 $('main').inert=true
 $('#skipIntro').onclick=()=>finish()
}
const frames=[]
let sequence
let buffered=0 // frames in a row, from the first, that are ready to draw
function preloadTurn(){
 if(sequence)return sequence
 let next=0
 const settled=[],began=performance.now()
 let enough
 const canPlay=new Promise(resolve=>enough=resolve)
 async function worker(){
  while(next<FRAMES){
   const i=next++,src=frameFolder+String(i+1).padStart(2,'0')+'.webp'
   let image=load(src)
   try{await image.decode()}catch{
    image=load(src+'?retry=1')
    try{await image.decode()}catch{image=null}
   }
   // A lost still should cost one frame, not the entire animation.
   frames[i]=image
   settled[i]=true
   while(settled[buffered])buffered++
   // Start once the rest should arrive before the turn needs it.
   const left=(performance.now()-began)/buffered*(FRAMES-buffered)
   if(buffered===FRAMES||(buffered>=12&&left<FRAMES/FPS*800))enough()
   if(buffered===FRAMES)loadEye()
   const fraction=buffered/FRAMES
   loader.style.setProperty('--loaded',fraction)
   $('#loadCount').textContent=Math.round(fraction*100)+'%'
   $('#loadCount').setAttribute('aria-valuenow',Math.round(fraction*100))
  }
 }
 for(let i=0;i<12;i++)worker()
 sequence=canPlay.then(()=>{if(!frames.some(Boolean))throw Error('Portrait unavailable')})
 return sequence
}
let turning=false, run=0
function draw(image){
 pen.clearRect(0,0,canvas.width,canvas.height)
 pen.drawImage(image,0,0,canvas.width,canvas.height)
}
function finish(){
 dismissLoader()
 loadRest()
 const current=++run
 // Draw only once the still is ready. The last drawn frame stays up until then.
 front().decode().then(()=>{
  if(current!==run)return
  draw(front())
  actor.classList.add('shown','ready')
 }).catch(()=>{}).then(()=>{
  if(current!==run)return
  turning=false
  requestZoom()
 })
}
function turn(delay=0){
 if(still||scrollY>0)return finish()
 turning=true
 actor.classList.remove('ready')
 const current=++run
 const replay=actor.classList.contains('shown')
 // Frames can still be arriving during the turn, so this covers all of it.
 setTimeout(()=>{if(current===run)finish()},30000)
 preloadTurn().then(async()=>{
  if(current!==run)return
  front()
  draw(frames.find(Boolean))
  actor.classList.add('shown')
  if(!loader.hidden){
   loader.classList.add('unseal')
   await new Promise(resolve=>setTimeout(resolve,350))
   if(current!==run)return
   dismissLoader()
  }
  // Count visible time only, so a background tab cannot consume the turn.
  let elapsed=-(replay?delay:100),previous,lastDrawn=0
  requestAnimationFrame(function step(now){
   if(current!==run)return
   if(previous!==undefined&&!document.hidden)elapsed+=Math.min(now-previous,65)
   previous=now
   // On a slow connection, hold the last frame until the next one is ready.
   if(buffered<FRAMES)elapsed=Math.min(elapsed,(buffered-1)*1000/FPS)
   const i=Math.floor(elapsed*FPS/1000)
   if(i>=FRAMES)return finish()
   if(i>lastDrawn){if(frames[i])draw(frames[i]);lastDrawn=i}
   requestAnimationFrame(step)
  })
 }).catch(()=>{if(current===run)finish()})
}
const gallery=$('#gallery'), landing=$('main'), hero=$('section')
const end=1.56
const screens={home:landing,work:gallery,experience:$('#career'),education:$('#education'),skills:$('#skills'),research:$('#library'),about:$('#personal')}
const routes=Object.keys(screens)
const projects=['cics-alumni','dress-code','swafo-portal','kucognition','septiclear','supplysense','scan-archive-pro','duty-hours-tracker']
let current='home',showingWork=false
history.scrollRestoration='manual'
function highlightRoute(){
 document.body.dataset.screen=current
 document.querySelectorAll('[data-route]').forEach(link=>{
  if(link.dataset.route===current)link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 })
}
function setWork(open){
 if(showingWork===open)return
 showingWork=open
 if(current!=='home'&&current!=='work')return
 current=open?'work':'home'
 gallery.inert=!open
 landing.inert=open
 if(open){
  gallery.focus({preventScroll:true})
  tell(gallery,'arrive')
 }
 else gallery.blur()
 highlightRoute()
 lastNavigation='#/'+current
 if(location.hash!=='#/'+current)location.replace('#/'+current)
}
function revealWork(value){
 const amount=clamp((value-1.22)/(end-1.22))
 hero.style.opacity=1-clamp((value-1.04)/.18)
 gallery.style.visibility=amount?'visible':'hidden'
 gallery.style.opacity=amount
 gallery.style.transform='scale('+(1+.12*(1-amount))+')'
 setWork(amount>=1)
}
const ui=document.querySelectorAll('h1,footer,#enter')
let progress=0,last=0,raf=0
// Only the sharp, shallow push-in follows the scrollbar directly.
const trigger=.25, release=.22, manualLimit=.115
let inside=false, flight=null
function zoom(now){
 raf=0
 if(turning)return
 const scroll=clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
 const manual=manualLimit*clamp(scroll/trigger)
 const next=inside ? scroll>release : scroll>=trigger
 if(next!==inside){
  inside=next
  flight={start:now,from:progress,to:inside?end:manual,duration:inside?1430:1130}
 }
 const target=inside?end:manual
 if(flight){
  const t=clamp((now-flight.start)/flight.duration)
  progress=mix(flight.from,flight.to,t*t*(3-2*t))
  if(t===1){progress=flight.to;flight=null}
 }else{
  progress=mix(progress,target,1-Math.exp(-Math.min(40,now-last)/75))
  if(Math.abs(progress-target)<.0005)progress=target
 }
 last=now
 revealWork(progress)
 const p=Math.min(1.22,progress),box=actor.offsetWidth,h=$('section').offsetHeight
 const width=Math.max(innerWidth*1.03,h*1.92)
 const cut=.78,close=p>=cut,q=Math.min(1,p/cut)
 const scale=Math.pow(width*.317*1024/(box*23),q)
 const move=1-Math.pow(1-q,3)
 actor.style.transform='translateX(-50%) translate('+(-box*60/1024*move)+'px,'+((h/2-actor.offsetTop-box*390/1024)*move)+'px) scale('+scale+')'
 tracker.style.visibility=p>.04?'hidden':'visible'
 for(const el of ui){
  el.style.opacity=1-clamp(p*6)
  el.inert=p>.16
 }
 actor.style.visibility=close?'hidden':'visible'
 macro.style.visibility=close?'visible':'hidden'
 macro.style.filter=close&&p<.84?"blur("+((.84-p)*width*.065)+"px)":"none"
 macro.style.width=width+'px'
 macro.style.transform='translate(-50.2%,-46.8%) scale('+Math.pow(1.95,Math.max(0,(p-cut)/(1-cut)))*Math.pow(3.8,clamp((p-1)/.22))+')'

 if(flight||progress!==target)requestZoom()
}
function requestZoom(){if(!raf&&!still)raf=requestAnimationFrame(zoom)}
onscroll=onresize=requestZoom
function openWork(){
 if(panel.open){panel.addEventListener("close",openWork,{once:true});panel.close();return}
 if(still){revealWork(end);return}
 scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})
 requestZoom()
}
function returnHome(){
 if(still)revealWork(0)
 scrollTo({top:0,behavior:'instant'})
 requestZoom()
}
let sceneAnimations=[]
function transition(before,route){
 for(const animation of sceneAnimations)animation.cancel()
 sceneAnimations=[]
 document.querySelector('#curtain')?.remove()
 if(still||before===route)return
 const direction=Math.sign(routes.indexOf(route)-routes.indexOf(before))
 const outgoing=before==='home'?hero:screens[before]
 const incoming=route==='home'?hero:screens[route]
 // A short dissolve separates the text layers. The header never moves.
 const curtain=document.createElement('div')
 if(before!=='home'&&route!=='home'){
  curtain.id='curtain'
  document.body.append(curtain)
 }
 const frames=(opacity,scale,zIndex)=>({opacity,transform:'scale('+scale+')',visibility:'visible',zIndex})
 const out=outgoing.animate([frames(1,1,16),frames(0,1-direction*.045,16)],{
  duration:315,easing:'cubic-bezier(.48,0,.76,.6)'
 })
 const intro=incoming.animate([frames(0,1+direction*.045,17),frames(1,1,17)],{
  delay:220,duration:440,easing:'cubic-bezier(.16,.74,.23,1)',fill:'backwards'
 })
 intro.finished.then(()=>curtain.remove(),()=>curtain.remove())
 sceneAnimations=[out,intro]
}
let lastNavigation=''
function navigate(destination,push=true,reset=true,animate=true){
 const [route,project]=destination.split('/')
 if(!routes.includes(route))return
 if(!loader.hidden&&route!=='home')finish()
 if(panel.open)panel.close()
 const before=current
 const next=screens[route]
 lastNavigation='#/'+destination
 if(push&&location.hash!==lastNavigation)location.hash='/'+destination
 current=route
 highlightRoute()
 document.body.classList.remove('project-open')
 if(['work','about'].includes(before)&&before!==route)tell(screens[before],'leave')
 for(const [name,screen] of Object.entries(screens)){
  screen.inert=name!==current
  if(screen.classList.contains('screen')){
   screen.style.zIndex=name===current?17:16
   if(name!==current&&name!==before)screen.style.zIndex=15
  }
 }
 if(route==='work'||route==='home'){
  const work=route==='work'
  flight=null
  inside=work
  progress=work?end:0
  showingWork=work
  scrollTo({top:work&&!still?document.documentElement.scrollHeight:0,behavior:'instant'})
  revealWork(progress)
  requestZoom()
  if(!work){
   // Clear the previous eye crop before the first portrait frame is drawn.
   turning=false
   cancelAnimationFrame(raf)
   if(!still)zoom(performance.now())
   turn(animate&&before!==route?360:0)
  }else if(turning)finish()
 }
 if(animate)transition(before,route)
 if(route!=='home'){
  next.focus({preventScroll:true})
  const message=projects.includes(project)?project:route==='work'?'work':reset?'start':'resume'
  tell(next,message)
  if(animate&&!still&&before!==route)tell(next,{sceneEntry:Math.sign(routes.indexOf(route)-routes.indexOf(before))})
 }else document.activeElement?.blur()
}
function fromURL(){
 const path=location.hash.slice(2)||'home'
 if(path.split('/')[0]!==current||path.includes('/'))navigate(path,false)
}
window.addEventListener('hashchange',()=>{if(location.hash!==lastNavigation)fromURL()})
enter.onclick=openWork
document.addEventListener('click',e=>{
 const link=e.target.closest('[data-route]')
 if(!link||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 navigate(link.dataset.route)
})
window.addEventListener('message',event=>{
 if(current==='home'||screens[current].contentWindow!==event.source)return
 const route=event.data
 if(['work','about'].includes(current)&&['project-open','project-close'].includes(route)){
  document.body.classList.toggle('project-open',route==='project-open')
  return
 }
 if(route==='portrait'){returnHome();return}
 if(projects.includes(route))navigate('work/'+route)
 else if(routes.includes(route))navigate(route,true,routes.indexOf(route)>routes.indexOf(current))
})
window.addEventListener('keydown',event=>{
 if(!panel.open&&current==='work'&&['Escape','Home','PageUp','ArrowUp'].includes(event.key))returnHome()
})
// Navigation behaves like autofocus: one set of brackets locks onto a link.
const links=$('nav div'), lens=document.createElement('i')
lens.className='lens'
lens.setAttribute('aria-hidden','true')
links.append(lens)
let unlock=0
function focusOn(link){
 clearTimeout(unlock)
 for(const l of links.children)l.classList.toggle('on',l===link)
 links.classList.toggle('focusing',!!link)
 lens.style.left=link?link.offsetLeft+'px':''
 lens.style.width=link?link.offsetWidth+'px':''
}
for(const link of links.querySelectorAll('a,button')){
 link.onpointerenter=e=>{if(e.pointerType!=='touch')focusOn(link)}
 link.onfocus=()=>{if(link.matches(':focus-visible'))focusOn(link)}
 link.onblur=()=>focusOn(null)
}
links.onpointerleave=()=>{unlock=setTimeout(focusOn,140,null)}
// Contact opens like an aperture from wherever the pointer enters or leaves.
const pill=$('.pill')
pill.onpointerenter=pill.onpointerleave=e=>{
 const box=pill.getBoundingClientRect()
 pill.style.setProperty('--x',e.clientX-box.left+'px')
 pill.style.setProperty('--y',e.clientY-box.top+'px')
}
pill.onfocus=()=>{
 if(!pill.matches(':focus-visible')||pill.matches(':hover'))return
 pill.style.removeProperty('--x')
 pill.style.removeProperty('--y')
}
highlightRoute()
const initial=location.hash.slice(2)
if(location.hash.startsWith('#/')&&routes.slice(1).includes(initial.split('/')[0])){
 navigate(initial,false,true,false)
 finish()
}else{
 scrollTo({top:0,behavior:'instant'})
 turn()
}
