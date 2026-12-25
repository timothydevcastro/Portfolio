// Decorative engravings, independent of the research data.
function coverArt(art,i){
 const repeat=(n,draw)=>Array.from({length:n},(_,k)=>draw(k)).join('')
 const path=d=>`<path d="${d}"/>`
 const ellipse=(x,y,w,h)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}"/>`
 const contours=repeat(24,k=>path(`M-10 ${k*13}q100 -80 170 -24t160 -26`))
 let drawing=contours
 if(art==='campus'){
  drawing=path('M4 26V4H26M274 4H296V26M4 208V230H26M274 230H296V208')
  const plane=(x,y)=>[150+.85*x-.62*y,122+.37*x+.54*y]
  const terrain=[]
  function block(x,y,w,d,h){
   const [a,b]=plane(x,y)
   const side=(s,t,l)=>`<g transform="matrix(${s} ${t} 0 1 ${a} ${b-h})"><rect width="${l}" height="${h}"/>`+
     repeat(Math.floor(h/5),n=>path(`M0 ${5*n+2}h${l}`))+
     repeat(Math.floor(l/4),n=>path(`M${4*n} 0v${h}`))+'</g>'
   terrain.push([b,`<g fill="var(--paper)" stroke-width=".72">`+side(.85,.37,w)+side(-.62,.54,d)+
     `<g transform="matrix(.85 .37 -.62 .54 ${a} ${b-h})"><rect width="${w}" height="${d}"/><rect x="2" y="2" width="${w-4}" height="${d-4}"/>`+
     repeat(Math.floor(w/4),n=>path(`M${4*n} 2v${d-4}`))+'</g></g>'])
  }
  drawing+='<g transform="matrix(.85 .37 -.62 .54 150 122)">'+
   repeat(5,n=>ellipse(0,0,132+n*2,126+n*2))+
   repeat(3,n=>ellipse(0,0,57+n*2,46+n*2))+
   path('M-139 5H-60M-139 12H-60M60 5H139M60 12H139M0 48V129M8 48V129M0 -49V-129M8 -49V-129')+'</g>'
  for(let n=0;n<96;n++){
   const t=n*2.4,r=65+(n*29)%67
   const [x,y]=plane(Math.cos(t)*r,Math.sin(t)*r)
   terrain.push([y,`<g transform="translate(${x} ${y})" stroke-width=".65">`+path('M0 0v-8')+'<circle cy="-8" r="3" fill="var(--paper)"/></g>'])
  }
  for(const args of [[-96,-75,54,19,25],[-48,-108,18,53,21],[16,-119,50,19,28],[49,-98,17,34,28],[78,-84,25,49,15],[75,-29,52,19,22],[-120,-39,47,17,23],[-112,26,25,37,19],[-80,26,15,54,14],[-60,66,41,22,18],[23,60,24,42,12],[53,48,40,24,15],[85,19,31,16,27]])block(...args)
  drawing+=terrain.sort((a,b)=>a[0]-b[0]).map(row=>row[1]).join('')
  drawing+='<text x="150" y="125" font-family="monospace" text-anchor="middle" stroke="none" fill="currentColor" font-size="13">DLSU-D</text>'
 }else if(art==='nail'){
  const outline='M92 300Q60 129 88 61C112 0 202 5 216 72Q226 109 212 300Z'
  drawing=`<g opacity=".25">${contours}</g><g transform="translate(-23 -5) scale(1.18) rotate(-15 155 140)">
  <clipPath id="tip${i}">${path(outline)}</clipPath><g fill="var(--paper)">${path(outline)}</g>
  <g stroke-width=".63" clip-path="url(#tip${i})">`+repeat(82,k=>path(`M55 ${3.6*k}q91 ${Math.sin(k*.047)*42} 180 0`))+
  repeat(14,k=>path(`M${78+10*k} 290q${(k-7)*3} -150 0 -279`))+
  '</g><g fill="var(--paper)" stroke-width="2">'+path('M103 70Q150 30 199 70L195 139Q150 172 107 139Z')+'</g>'+
  repeat(11,k=>path(`M${112+7*k} 72q${k-5} 27 0 45`))+path('M106 139Q150 104 195 139M104 76Q150 40 198 76')+
  '</g><g stroke-width="2">'+path('M59 81V44H96M191 44H228V81M59 128V165H96M191 165H228V128M130 105H156M143 92V118')+'</g>'
 }else if(art==='tank'){
  drawing=repeat(17,k=>path(`M0 ${136+k*6}q75 -40 150 0t150 0`))
  for(const [x,y,r] of [[100,57,74],[212,101,62],[94,151,68]]){
   drawing+=`<g transform="translate(${x} ${y})"><g fill="var(--paper)">`+ellipse(0,41,r,r*.43)+
   path(`M-${r} 0v41h${r*2}V0`)+ellipse(0,0,r,r*.43)+'</g>'+
   repeat(10,k=>ellipse(0,0,r-4*k,(r-4*k)*.43))+
   repeat(33,k=>path(`M${r*Math.cos(k*Math.PI/32)} ${r*.43*Math.sin(k*Math.PI/32)}v41`))+
   path(`M-${r} 0H${r}M0 -22V0`)+ellipse(0,-22,9,4)+'</g>'
  }
 }
 return `<svg viewBox="0 0 300 246" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".95">${drawing}</svg>`
}
