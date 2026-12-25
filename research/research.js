const shelf=document.querySelector('.shelf')
const number=n=>String(n).padStart(2,'0')
const books=studies.map((study,i)=>{
 const book=document.createElement('a')
 book.href=study.pdf
 book.target='_blank'
 book.rel='noopener'
 book.className='book'
 book.setAttribute('aria-description','Open PDF in a new tab')
 book.style.setProperty('--paper',study.paper||'#222')
 book.style.setProperty('--ink',study.ink||'#fff')
 book.style.setProperty('--accent',study.accent||study.ink||'#fff')
 const volume='VOL. '+number(i+1)
 book.innerHTML=`<span class="binding"><span class="spine" aria-hidden="true">${study.name}<em>${volume}</em></span>
 <span class="pages"></span><span class="cover"><em>${volume}</em>
 <b style="font-size:${Math.min(6.8,79/study.name.length)}cqw">${study.name}</b>
 ${coverArt(study.art,i)}</span></span>`
 book.onclick=()=>select(i)
 shelf.append(book)
 return book
})
let active=0
function select(index){
 const count=books.length
 active=(index+count)%count
 const study=studies[active]
 books.forEach((book,i)=>{
  const slot=(i-active+count)%count
  book.dataset.slot=slot
  book.inert=slot>2
  book.setAttribute('aria-current',String(i===active))
 })
 if(document.activeElement?.classList.contains('book'))books[active].focus({preventScroll:true})
 document.querySelector('article').innerHTML=`<small>${study.status}</small><h2>${study.name}</h2><p>${study.overview}</p>`+
 study.projects.map(([id,label],i)=>`<a href="../gallery/index.html#${id}"><span>${number(i+1)}</span>${label} ↗</a>`).join('')
 document.querySelector('#read').href=study.pdf
 document.querySelector('output').textContent=number(active+1)+' / '+number(count)
}
select(0)
document.querySelectorAll('.controls button').forEach((btn,i)=>btn.onclick=()=>select(active+(i?1:-1)))
window.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key))select(active+(e.key==='ArrowRight'?1:-1))
})
let startPoint
shelf.addEventListener('touchstart',e=>{startPoint=e.touches[0]},{passive:true})
shelf.addEventListener('touchend',e=>{
 if(!startPoint)return
 const dx=e.changedTouches[0].clientX-startPoint.clientX
 const dy=e.changedTouches[0].clientY-startPoint.clientY
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))select(active+(dx<0?1:-1))
 startPoint=null
},{passive:true})
