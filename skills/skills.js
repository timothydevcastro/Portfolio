// Each SVG carries its brand colour in the root fill attribute. CSS shows it when selected.
// Logo paths from Simple Icons v15 (simpleicons.org) and Devicon v2.16 (Java).
const skills=[
 ['Python','Languages','python'],
 ['JavaScript','Languages','javascript'],
 ['TypeScript','Languages','typescript'],
 ['Java','Languages','java'],
 ['PyTorch','AI & Vision','pytorch'],
 ['YOLO','AI & Vision','yolo'],
 ['OpenCV','AI & Vision','opencv'],
 ['React','Frontend','react'],
 ['Next.js','Frontend','nextdotjs'],
 ['Flutter','Frontend','flutter'],
 ['Django','Backend','django'],
 ['FastAPI','Backend','fastapi'],
 ['Flask','Backend','flask'],
 ['PostgreSQL','Data & Cloud','postgresql'],
 ['Firebase','Data & Cloud','firebase'],
 ['Supabase','Data & Cloud','supabase'],
 ['Vercel','Data & Cloud','vercel'],
 ['Railway','Data & Cloud','railway']
]
const grid=document.querySelector('#logos')
const categories=document.querySelector('#categories')
function highlight(button){
 grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false')
 button.setAttribute('aria-pressed','true')
}
for(const group of new Set(['All',...skills.map(skill=>skill[1])])){
 const list=skills.filter(skill=>group==='All'||skill[1]===group)
 const filter=document.createElement('button')
 filter.innerHTML=group+'<span>'+String(list.length).padStart(2,'0')+'</span>'
 filter.setAttribute('aria-pressed','false')
 categories.append(filter)
 filter.onclick=()=>{
  categories.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false')
  filter.setAttribute('aria-pressed','true')
  grid.replaceChildren()
  list.forEach((skill,i)=>{
   const [name,,logo]=skill
   const button=document.createElement('button')
   button.innerHTML='<img alt="" src="logos/'+logo+'.svg">'+name
   button.setAttribute('aria-pressed','false')
   button.style.animationDelay=i*18+'ms'
   button.onfocus=button.onclick=()=>highlight(button)
   button.onpointerenter=e=>{if(e.pointerType==='mouse')highlight(button)}
   grid.append(button)
  })
  const initial=group==='All'?list.findIndex(item=>item[0]==='PyTorch'):0
  highlight(grid.children[initial])
 }
}
categories.firstChild.click()
