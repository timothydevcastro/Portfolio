const projects=[
 {
  intro:'The gate camera helps officers check student outfits against the campus dress code. An officer makes the final call.',
  tech:'Python · YOLOv11s · PyTorch · OpenCV · Flask',
  results:[['88.9%','detection score (mAP@50) on unseen photos'],['89,763','images used to train, tune and test it'],['14','types of clothing and footwear it can spot']],
  features:[
   ['Spot uniform items','01b-uniform-detection.png','The camera draws boxes around the uniform shirt and trousers so the officer can see exactly what it picked up.'],
   ['Check today’s rules','03-wash-day-compliant.png','On Wednesdays, Fridays and Saturdays, students can wear their own clothes. The monitor switches rules automatically and shows that this short-sleeved shirt is allowed.'],
   ['Review a flag','02-wash-day-noncompliant.png','Here the monitor flags a sleeveless top and shorts. The officer can check the handbook rule before deciding whether to send the case to the portal.']
  ]
 },
 {
  intro:'One system with three accounts for the Student Welfare and Formation Office (SWAFO) of DLSU-D. Officers record violations and walk planned patrols, the Director decides major cases and assigns patrol zones, and students follow their own record.',
  tech:'React · Django · PostgreSQL · Mapbox · Gemini',
  results:[['Up to 38.4%','shorter patrol routes on simulated data'],['4.79 / 5','rating from SWAFO personnel'],['4.72 / 5','rating from 53 students']],
  features:[
   ['Scan a student ID','03-officer-record-violation.png','The officer scans the barcode on the student’s ID or types the number. A three-step form then links the incident to the exact handbook rule and warns if the same record was already filed.','Officer'],
   ['Find trouble spots','07-campus-heatmap.png','Each circle counts the incidents recorded in that spot, and red marks the busiest areas. This is the all-time view. Officers can switch to Recent to see where incidents are happening now.','Officer'],
   ['Plan a patrol','demo-patrol-suggested.mp4','The officer picks an area and the portal suggests the riskiest checkpoints in the shortest walking order. In testing, these routes were up to 38.4% shorter than unplanned ones.','Officer'],
   ['Walk the route','officer-patrol-walk.png','During the patrol, the live map follows the officer by GPS. They mark each checkpoint done and can log a violation or capture photo evidence on the spot.','Officer'],
   ['Decide major cases','09-director-cases-top.png','Major offenses go to the Director under Section 27 of the Student Handbook. The case list shows which ones still need a decision and which officer is handling each one.','Director'],
   ['Assign patrol zones','11-director-patrol-assignments.png','The Director gives each officer a patrol zone or lets the portal assign them for the month. Officers then plan routes only within their own zone.','Director'],
   ['See my record','13-student-violations.png','Students sign in with their university Microsoft account to see each recorded incident, the officer who logged it and their current standing.','Student'],
   ['Ask about school rules','14-student-chatbot.png','Students can ask a question in their own words. The handbook assistant points them to the section behind its answer.','Student']
  ]
 }
]
const $=s=>document.querySelector(s)
projects.push({
 intro:'SeptiClear lets you follow waste from a septic tank through a treatment plant. Change the starting conditions to see how much pollution each step removes.',
 tech:'React · FastAPI · Python · SVG',
 features:[
  ['Start here','landing.mp4','The opening animation introduces the journey from household waste to treated water. Select Follow the treatment to see each stage.'],
  ['Follow the treatment','simulation.mp4','Watch the waste move through the plant as screens catch debris, solids settle and microbes break down organic matter.'],
  ['Try a different setup','simulator-overview.png','Choose a plant or change how polluted the incoming waste is to compare treatment setups.'],
  ['Compare the results','results.png','See how much oxygen microbes would need to break down the remaining waste. A lower reading means less organic pollution.']
 ]
})
projects.push({
 intro:'SupplySense helps small businesses track what’s on the shelf and decide what to buy before supplies run out.',
 tech:'Next.js · React · TypeScript · Tailwind CSS · FastAPI · SQLAlchemy',
 links:[['Code','https://github.com/timothydevcastro/suppliesense']],
 features:[
  ['See how it works','supplysense/demo.mp4','Follow a café manager from a low-stock alert to a shopping list.'],
  ['Spot low stock','supplysense/attention.png','Select Needs attention to see only the products that are running low or already sold out.'],
  ['Update quantities','supplysense/inventory.png','Use the plus and minus buttons to record deliveries or sales. Managers can undo a change if they make a mistake.'],
  ['Check past changes','supplysense/history.png','See who changed the count, when they changed it and how many units were added or removed.'],
  ['Plan a purchase','supplysense/orders.png','SupplySense uses daily demand, delivery times and spare stock to suggest how many units to order. Download the list as a CSV file.']
 ]
})
projects.push({
 title:'CICS Alumni Management System',
 intro:'I built this portal for the College of Information and Computer Studies at De La Salle University–Dasmariñas. Graduates submit their details for clearance and stay connected with the college. Faculty can search and filter records when they need to find a graduate.',
 tech:'Next.js · TypeScript · Google Apps Script · Google Sheets',
 features:[
  ['Start registration','cics/demo.mp4','Select Fill Out Form to go straight from the welcome page to the first step of registration.'],
  ['See what to expect','cics/01-landing.png','Before they begin, graduates can see why the college collects this information and how long the form usually takes.'],
  ['Fill in one section at a time','cics/02-form.png','The form breaks registration into six sections. Graduates start with their contact details and can follow their progress at the top of the page.']
 ]
})
projects.push({
 intro:'KuCognition is a research app that explores how AI can recognize visible patterns in nail photos. It’s designed for awareness and cannot diagnose a medical condition.',
 tech:'Flutter · FastAPI · EfficientNet-B3 · PyTorch · Firebase',
 features:[
  ['Take or upload a photo','kucognition/01-start-screen.png','Use the phone camera or choose an existing nail photo. Open the scan history to review earlier results.'],
  ['Check the result','kucognition/02-result.png','The app shows the closest match and how confident the model is. It can return “Unknown” when the image is unclear or unfamiliar.'],
  ['Ask a question','kucognition/03-chat.png','Use the built-in chat or browse the educational pages to learn more about nail health.']
 ]
})
projects.push({
 intro:'Type a topic to get five facts about it, then save your discoveries in a personal trivia archive. This demo uses the app’s built-in simulator with sample facts and an illustrative image.',
 tech:'React · TypeScript · Vite · Tailwind CSS · IndexedDB',
 links:[['Try it','https://scan-archive.vercel.app/'],['Code','https://github.com/timothydevcastro/SCAN_ARCHIVE']],
 features:[
  ['See it in action','scan-archive/demo-scan.mp4','Watch a typed topic turn into a trivia entry, then find it again in History.'],
  ['Pick a topic','scan-archive/01-idle.png','Enter a word like “apple” or “camera” in the search box. No photo is needed.'],
  ['Discover five facts','scan-archive/02-apple-simulated.png','Each entry groups five short facts with an illustration and related topics to explore next.'],
  ['Revisit past topics','scan-archive/04-history.png','The app saves entries in your browser. Open an earlier topic or download the archive as a file.']
 ]
})
projects.push({
 intro:'Financial Aid Scholars at De La Salle University–Dasmariñas can log each shift, add credit for events and see how many duty hours they still owe. The log stays in their browser.',
 tech:'HTML · CSS · JavaScript · Browser storage',
 links:[['Try it','https://timothydevcastro.github.io/scholar-duty-tracker/'],['Code','https://github.com/timothydevcastro/scholar-duty-tracker']],
 features:[
  ['Watch a shift add up','duty-hours/demo.mp4','Follow a sample shift from 9 AM to noon. The tracker counts three hours toward a 60-hour requirement.'],
  ['Log a shift','duty-hours/01-overview.png','Set the required hours, choose a date and enter the start and end times. Add any event credits separately.'],
  ['Check hours left','duty-hours/02-calculated.png','After the three-hour shift, the student has 57 hours left. They can print the log or download it as a CSV file.']
 ]
})
const dialog=$('dialog'),choices=$('#choices'),results=$('#results'),link=$('figure a'),video=$('video')
function selectFeature(project,index){
 const [label,file,text]=project.features[index]
 choices.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',index===i))
 const movie=file.endsWith('.mp4')
 dialog.classList.toggle('portrait-media',/demo-patrol|officer-record|kucognition/.test(file))
 dialog.classList.toggle('pair-media',file==='officer-patrol-walk.png')
 revealMedia()
 video.pause()
 link.hidden=movie
 video.hidden=!movie
 $('figcaption').textContent=text
 if(movie){
  video.src='assets/'+file
  if(dialog.open&&!reduced.matches)video.play().catch(()=>{})
 }else{
  link.href='assets/'+file
  link.firstElementChild.src=link.href
  link.firstElementChild.alt=label+' in '+$('#title').textContent
 }
}
document.querySelectorAll('.project').forEach((card,i)=>{
 card.onclick=()=>{
  if(!indexed&&active!==i){focusProject(i);return}
  if(!indexed && frame)settle()
  const project=projects[i]
  $('.bar small').textContent=card.querySelector('small').dataset.full
  $('#title').textContent=project.title || card.querySelector('strong').textContent
  $('dialog p').textContent=project.intro
  $('footer').replaceChildren(project.tech,...(project.links||[]).map(([label,url],index)=>{
   const a=document.createElement('a')
   a.textContent=label+' ↗'
   a.href=url
   a.target='_blank'
   a.rel='noopener'
   a.setAttribute('aria-label',label+' (opens in a new tab)')
   if(!index)a.className='first'
   return a
  }))
  results.hidden=!project.results
  dialog.classList.toggle('grouped',project.features.some(feature=>feature[3]))
  results.replaceChildren(...(project.results||[]).map(([value,label])=>{
   const item=document.createElement('div')
   const number=document.createElement('b')
   number.textContent=value
   item.append(number,label)
   return item
  }))
  dialog.classList.remove('portrait-media','pair-media')
  choices.replaceChildren(...project.features.flatMap(([label,,,role],index)=>{
   const button=document.createElement('button')
   button.textContent=label
   button.onclick=()=>selectFeature(project,index)
   if(!role||role===project.features[index-1]?.[3])return [button]
   const heading=document.createElement('span')
   heading.className='role'
   heading.textContent=role+' account'
   return [heading,button]
  }))
  selectFeature(project,0)
  sourceCard=card
  dialog.showModal()
  parent.postMessage('project-open','*')
  sheet.scrollTop=0
  const entrance=expandCover()
  if(!video.hidden && entrance){
   entrance.finished.then(()=>{
    if(dialog.open&&!closing&&!video.hidden&&sourceCard===card)video.play().catch(()=>{})
   },()=>{})
  }
 }
})
const sheet=$('.sheet'),screenBox=$('.screen')
let sourceCard,closing=false,transitionCover
function revealMedia(){
 if(reduced.matches||!dialog.open)return
 for(const node of [screenBox,$('figcaption')]){
  node.getAnimations().forEach(animation=>animation.cancel())
  node.animate([{opacity:.12,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
 }
}
function expandCover(reverse=false){
 transitionCover?.remove()
 if(reduced.matches)return
 const start=sourceCard.querySelector('.photo').getBoundingClientRect()
 const end=screenBox.getBoundingClientRect()
 const clone=document.createElement('div')
 clone.className='fly '+sourceCard.className.replace('project','')
 clone.setAttribute('aria-hidden','true')
 clone.append(sourceCard.querySelector('.photo').cloneNode(true))
 Object.assign(clone.style,{top:start.top+'px',left:start.left+'px',width:start.width+'px',height:start.height+'px'})
 dialog.append(clone)
 transitionCover=clone
 const dest='translate('+(end.left-start.left)+'px,'+(end.top-start.top)+'px) scale('+end.width/start.width+','+end.height/start.height+')'
 const duration=reverse?410:600
 const options={duration,easing:'cubic-bezier(.3,0,.18,1)',direction:reverse?'reverse':'normal'}
 clone.animate([{transform:'none',opacity:1},{offset:.76,transform:dest,opacity:1},{offset:.87,transform:dest,opacity:0},{transform:dest,opacity:0}],options)
  .finished.then(()=>clone.remove())
 sheet.getAnimations().forEach(a=>a.cancel())
 screenBox.getAnimations().forEach(a=>a.cancel())
 screenBox.animate([{opacity:0},{offset:.87,opacity:0},{opacity:1}],options)
 return sheet.animate([{opacity:0},{offset:.42,opacity:1},{opacity:1}],options)
}
async function closeProject(){
 if(closing||!dialog.open)return
 closing=true
 video.pause()
 dialog.classList.add('closing')
 const animation=expandCover(true)
 if(animation)await animation.finished
 dialog.close()
 parent.postMessage('project-close','*')
 dialog.classList.remove('closing')
 sourceCard.focus({preventScroll:true})
 closing=false
}
dialog.oncancel=e=>{e.preventDefault();closeProject()}
dialog.onclose=()=>video.pause()
$('#close').onclick=closeProject
dialog.onclick=e=>{if(e.target===dialog)closeProject()}
const cards=[...document.querySelectorAll('.project')]
const modes=[...document.querySelectorAll('.modes button')]
let active=1,indexed=false
const number=i=>String(i+1).padStart(2,'0')
cards.forEach((card,i)=>{
 card.removeAttribute('aria-label')
 card.querySelector('.photo').setAttribute('aria-hidden','true')
 const reflection=document.createElement('span')
 reflection.className='reflection'
 reflection.setAttribute('aria-hidden','true')
 reflection.append(card.querySelector('.photo').cloneNode(true))
 card.append(reflection)
 const label=card.querySelector('small')
 const [name,part]=label.textContent.split(' / ')
 label.dataset.full=label.textContent;label.textContent=number(i)+' / '+name
 const detail=document.createElement('em')
 detail.textContent=part||'Simulation'
 card.querySelector('.copy').append(detail)
 const step=document.createElement('button')
 step.setAttribute('aria-label','Select '+card.querySelector('strong').textContent)
 step.onclick=()=>focusProject(i)
 $('#steps').append(step)
})
const stage=$('section')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const count=cards.length
const wrap=n=>((n%count)+count)%count
const distance=d=>wrap(d+count/2)-count/2
let position=active,target=active,velocity=0,frame=0,lastTime=0,gesture=null
const lightColors=['#53bc88','#29c6a3','#2e9bd5','#b1dd72','#fed5a1','#85bfff','#ff8752','#69dcb6']
$('#steps').style.setProperty('--step-width',100/count+'%')
const steps=[...$('#steps').children]


// The inner edge of each panel follows the same rail. As a panel
// leaves the center, its far edge turns toward the viewer.
function geometry(d){
 const t=Math.min(1,d)
 const angle=39*t, size=1-.09*t
 const radians=angle*Math.PI/180
 return {angle,size,x:1.055*t-.5,z:3*(1-t),
  width:size*Math.cos(radians),rise:size*Math.sin(radians)}
}
function paint(){
 cards.forEach((card,i)=>{
  if(indexed){card.hidden=false;return}
  const delta=distance(i-position),d=Math.abs(delta)
  card.hidden=d>1.99
  if(card.hidden)return
  const side=delta<0?-1:1
  let {x,z,angle,size}=geometry(d)
  let extra=0
  // Place the entering screen just beyond the outer edge of its neighbor.
  if(d>1){
   const neighbor=geometry(d-1)
   x=neighbor.x+neighbor.width+.055
   // The side panel stays on the rail. Only the center panel lifts forward.
   extra=neighbor.rise
  }
  const focus=Math.max(0,1-d*2)
  const style=card.style
  style.setProperty('--pivot',side<0?'100%':'0%')
  style.setProperty('--offset',((side<0?-1-x:x)*100)+'%')
  style.setProperty('--depth','calc('+z+'vw + '+extra+' * var(--w))')
  style.setProperty('--angle',-side*angle+'deg')
  style.setProperty('--size',size)
  style.setProperty('--light',1-.22*Math.min(1,d))
  style.setProperty('--layer',Math.round(100-30*d))
  style.setProperty('--label',(50-15*side*Math.min(1,d))+'%')
  style.setProperty('--focus',focus*focus*(3-2*focus))
 })
}
function settle(){
 cancelAnimationFrame(frame)
 frame=0
 velocity=0
 position=target=active
 stage.classList.remove('moving')
 paint()
}
function animate(now){
 const dt=Math.min(.05,Math.max(0,(now-lastTime)/1000))
 lastTime=now
 // Exact damped spring step. Preserve velocity when the target changes.
 const omega=15, error=position-target, falloff=Math.exp(-omega*dt)
 const speed=velocity+omega*error
 position=target+(error+speed*dt)*falloff
 velocity=(velocity-omega*speed*dt)*falloff
 if(Math.abs(position-target)<.0007&&Math.abs(velocity)<.012)return settle()
 paint()
 frame=requestAnimationFrame(animate)
}
function focusProject(n,instant=false,direction=0){
 active=wrap(n)
 $('main').style.setProperty('--ambient',lightColors[active])
 $('#steps').style.setProperty('--step-x',active*100+'%')
 target=direction ? target+direction : position+distance(active-position)
 cards.forEach((card,i)=>{
  const pos=distance(i-active)
  card.dataset.pos=pos
  card.setAttribute('aria-description',!indexed&&pos?'Center this project':'Open project details')
  steps[i].setAttribute('aria-pressed',i===active)
 })
 $('output').textContent=number(active)+' / '+String(count).padStart(2,'0')
 if(instant||indexed||reduced.matches)return settle()
 if(!frame){
  lastTime=performance.now()
  stage.classList.add('moving')
  frame=requestAnimationFrame(animate)
 }
}
modes.forEach((btn,i)=>btn.onclick=()=>{
 indexed=Boolean(i)
 $('main').classList.toggle('indexed',indexed)
 modes.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 focusProject(active,true)
 stage.scrollTop=0
})
function advance(direction){focusProject(active+direction,false,direction)}
$('#prev').onclick=()=>advance(-1)
$('#next').onclick=()=>advance(1)
document.addEventListener('keydown',e=>{
 if(dialog.open||indexed)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  advance(e.key==='ArrowLeft'?-1:1)
  if(cards.includes(document.activeElement))cards[active].focus({preventScroll:true})
 }
})
let dragged=false
stage.ondragstart=()=>false
stage.onpointerdown=e=>{
 dragged=false
 if(indexed||!e.isPrimary||e.button!==0)return
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,time:e.timeStamp,width:cards[active].offsetWidth}
}
stage.onpointermove=e=>{
 const g=gesture
 if(!g||g.id!==e.pointerId)return
 const dx=g.x-e.clientX
 if(!dragged){
  if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(e.clientY-g.y))return
  dragged=true
  stage.setPointerCapture(g.id)
  cancelAnimationFrame(frame)
  frame=0
  g.origin=position
  stage.classList.add('dragging','moving')
 }
 velocity=Math.max(-4,Math.min(4,(g.lastX-e.clientX)*1000/(Math.max(1,e.timeStamp-g.time)*g.width)))
 g.lastX=e.clientX
 g.time=e.timeStamp
 if(!reduced.matches){
  position=g.origin+dx/g.width
  paint()
 }
}
function release(e){
 const g=gesture
 if(!g||g.id!==e.pointerId)return
 gesture=null
 if(!dragged)return
 stage.classList.remove('dragging')
 if(e.timeStamp-g.time>85||e.type==='pointercancel')velocity=0
 const dx=(g.x-e.clientX)/g.width
 const next=Math.abs(dx)>.18||Math.abs(velocity)>1.1?
   Math.round(g.origin)+Math.sign(dx)*Math.max(1,Math.round(Math.abs(dx))):Math.round(g.origin)
 focusProject(e.type==='pointercancel'?active:next)
}
stage.onpointerup=stage.onpointercancel=release
stage.addEventListener('click',e=>{if(dragged&&e.detail)e.stopPropagation();dragged=false},true)
function selectFromLink(){
 const target=cards.findIndex(card=>card.id && card.id===location.hash.slice(1))
 focusProject(target<0?1:target,true)
}
window.addEventListener('hashchange',selectFromLink)
selectFromLink()

// Keep the standalone gallery usable when it isn't embedded in the portrait page.
if(window.parent!==window){
 const home=()=>parent.postMessage('portrait','*')
 const nextScreen=()=>parent.postMessage('experience','*')
 document.querySelectorAll('.page-links a').forEach((link,i)=>{
  link.onclick=e=>{
   if(e.metaKey||e.ctrlKey)return
   e.preventDefault()
   if(i)nextScreen()
   else home()
  }
 })
 let resumed=0
 window.addEventListener('message',e=>{
  if(e.source!==parent)return
  if(e.data==='leave'){if(dialog.open)closeProject();return}
  resumed=performance.now()
  arrival.start()
  if(e.data==='work'&&indexed)modes[0].click()
  const linked=cards.findIndex(card=>card.id===e.data)
  if(linked>=0){
   if(indexed)modes[0].click()
   focusProject(linked,true)
  }
 })
 const canAdvance=()=>!dialog.open&&!indexed&&scrollY+innerHeight>=document.documentElement.scrollHeight-2&&performance.now()-resumed>650
 const atTop=()=>!dialog.open&&scrollY<=0&&(!indexed||stage.scrollTop<=0)
 let distance=0,previous=0,touch=null
 window.addEventListener('wheel',e=>{
  const fresh=arrival.accept(e)
  if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return
  // Ignore the rest of the scroll that opened the gallery.
  if(!fresh&&!indexed&&!dialog.open){e.preventDefault();return}
  if(e.deltaY>0 ? !canAdvance() : !atTop())return
  e.preventDefault()
  if(e.timeStamp-previous>220||distance*e.deltaY<0)distance=0
  previous=e.timeStamp
  distance+=e.deltaY*(e.deltaMode===1?16:1)
  if(Math.abs(distance)>=85){
   distance>0?nextScreen():home()
   distance=0
  }
 },{passive:false})
 window.addEventListener('touchstart',e=>{touch={start:e.touches[0],top:atTop(),bottom:canAdvance()}},{passive:true})
 window.addEventListener('touchend',e=>{
  if(!touch)return
  const t=e.changedTouches[0],dy=t.clientY-touch.start.clientY
  if(Math.abs(dy)>Math.abs(t.clientX-touch.start.clientX)){
   if(dy>65&&touch.top&&atTop())home()
   if(dy< -65&&touch.bottom&&canAdvance())nextScreen()
  }
  touch=null
 },{passive:true})
 window.addEventListener('keydown',e=>{
  if(e.repeat)return
  if(canAdvance()&&['PageDown','ArrowDown'].includes(e.key)){e.preventDefault();nextScreen()}
  if(atTop()&&['Escape','Home','PageUp','ArrowUp'].includes(e.key)){e.preventDefault();home()}
 })
}
