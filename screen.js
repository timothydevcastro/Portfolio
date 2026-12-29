// The parent owns navigation. Each screen handles its scroll boundaries.
;(()=>{
 const route=document.currentScript.dataset.route
 const order=['work','experience','education','skills','research','about']
 const index=order.indexOf(route)
 const go=destination=>{if(destination)parent.postMessage(destination,'*')}
 let distance=0,last=0,touch
 const atBottom=()=>scrollY+innerHeight>=document.documentElement.scrollHeight-2
 window.addEventListener('message',e=>{
  if(e.source!==parent)return
  if(e.data?.sceneEntry){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
   const groups={
    experience:['.work h1','.timeline article','.orgs details'],
    education:['.heading','.certs','.tier figure'],
    skills:['.intro','#categories','#logos button'],
    research:['.intro','.library'],
    about:['main section']
   }
   const direction=e.data.sceneEntry
   const items=[...document.querySelectorAll(groups[route].join(','))]
   items.forEach((item,i)=>{
    item.getAnimations().filter(a=>a.id==='scene-entry').forEach(a=>a.cancel())
    const delay=215+(items.length>1?i/(items.length-1)*160:0)
    item.animate([{opacity:0,translate:'0 '+(direction*22)+'px'},{opacity:1,translate:'0 0px'}],
     {id:'scene-entry',duration:425,delay,easing:'cubic-bezier(.16,.76,.27,1)',fill:'backwards'})
   })
   return
  }
  arrival.start()
  distance=0
  if(e.data==='start')scrollTo(0,0)
 })
 document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(!a||a.hasAttribute('download')||a.target||e.ctrlKey||e.metaKey)return
  const target=a.hash.slice(1)||a.getAttribute('href').split('/')[1]
  if(!target)return
  e.preventDefault()
  go(target==='gallery'?'work':target)
 })
 window.addEventListener('wheel',e=>{
  if(!arrival.accept(e)){distance=0;return}
  if(document.querySelector('dialog[open]')||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
  const direction=Math.sign(e.deltaY)
  if(direction<0?scrollY>0:!atBottom()){distance=0;return}
  if(last&&e.timeStamp-last>200||distance*direction<0)distance=0
  last=e.timeStamp
  distance+=e.deltaY*(e.deltaMode===1?16:1)
  if(Math.abs(distance)>90){distance=0;go(order[index+direction])}
 },{passive:true})
 window.addEventListener('touchstart',e=>{
  touch={point:e.touches[0],top:scrollY<=0,bottom:atBottom()}
 },{passive:true})
 window.addEventListener('touchend',e=>{
  if(!touch||document.querySelector('dialog[open]'))return
  const t=e.changedTouches[0],dy=t.clientY-touch.point.clientY
  if(Math.abs(dy)>Math.abs(t.clientX-touch.point.clientX)){
   if(touch.top&&dy>65)go(order[index-1])
   if(touch.bottom&&dy< -65)go(order[index+1])
  }
  touch=null
 },{passive:true})
 window.addEventListener('keydown',e=>{
  if(e.repeat||document.querySelector('dialog[open]'))return
  if(e.key==='Escape'||(scrollY<=0&&['PageUp','ArrowUp'].includes(e.key))){e.preventDefault();go(order[index-1])}
  if(atBottom()&&['PageDown','ArrowDown'].includes(e.key)&&order[index+1]){e.preventDefault();go(order[index+1])}
 })
})()
