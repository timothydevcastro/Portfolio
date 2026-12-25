const wall=document.querySelector('.wall')
const viewer=document.querySelector('dialog')
const image=viewer.querySelector('img')
const compact=matchMedia('(max-width:850px),(max-height:650px)')
const positions=[[1,1],[2,1],[3,1],[4,1],[5,1],[5,2],[5,3],[4,3],[3,3],[2,3],[1,3],[1,2]]
let order=[],current=0
const url=file=>'photos/'+encodeURIComponent(file)
function shuffle(){
 order=photos.slice()
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[order[i],order[j]]=[order[j],order[i]]
 }
 draw()
}
function draw(){
 wall.replaceChildren()
 wall.classList.remove('enter')
 const visible=compact.matches?order:order.slice(0,positions.length)
 visible.forEach((file,i)=>{
  const [x,y]=positions[i%positions.length]
  const slot=document.createElement('div')
  slot.className='slot'
  slot.style.gridArea=y+' / '+x
  const button=document.createElement('button')
  button.className='photo'
  button.setAttribute('aria-label','Open photo '+(i+1))
  button.style.cssText='--angle:'+((i%2?1:-1)*(2+Math.random()*4))+'deg;--delay:'+Math.round(Math.random()*360)+'ms'
  const img=new Image()
  img.alt=''
  if(i>3&&compact.matches)img.loading='lazy'
  img.src=url(file)
  button.append(img)
  button.onclick=()=>openPhoto(i)
  slot.append(button)
  wall.append(slot)
 })
 wall.scrollLeft=0
 if(!compact.matches)wall.classList.add('enter')
}
function openPhoto(index){
 current=(index+order.length)%order.length
 image.src=url(order[current])
 image.alt='Gallery photo '+(current+1)
 viewer.querySelector('output').textContent=(current+1)+' / '+order.length
 if(!viewer.open){
  viewer.showModal()
  parent.postMessage('project-open','*')
 }
}
viewer.onclose=()=>parent.postMessage('project-close','*')
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
document.querySelector('#close').onclick=()=>viewer.close()
document.querySelector('#prev').onclick=()=>openPhoto(current-1)
document.querySelector('#next').onclick=()=>openPhoto(current+1)
document.querySelector('#browse').textContent='View all '+photos.length+' photos'
document.querySelector('#browse').onclick=()=>openPhoto(0)
document.querySelector('#shuffle').onclick=shuffle
window.addEventListener('keydown',e=>{
 if(!viewer.open)return
 if(e.key==='ArrowRight')openPhoto(current+1)
 if(e.key==='ArrowLeft')openPhoto(current-1)
})
let touch
image.ontouchstart=e=>{touch=e.touches[0].clientX}
image.ontouchend=e=>{
 const dx=e.changedTouches[0].clientX-touch
 if(Math.abs(dx)>45)openPhoto(current+Math.sign(-dx))
}
compact.onchange=draw
window.addEventListener('message',e=>{
 if(e.source!==parent)return
 if(e.data==='leave'&&viewer.open)viewer.close()
 if(e.data==='start'||e.data==='resume')shuffle()
})
shuffle()
