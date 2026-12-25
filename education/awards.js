// Paired laurel branches follow the inner rim of each symbolic medal.
const leaves=Array.from({length:10},(_,i)=>`
 <g transform="rotate(${i*10-1} 50 50)">
 <path d="M41 88Q36 88 33 81Q39 82 41 88Z"/>
 <path d="M42 88Q38 92 32 90Q36 87 42 88Z"/>
 </g>`).join('')
const branch='<path fill="none" stroke="currentColor" stroke-width=".7" d="M49 90Q-4 79 20 24"/>'+leaves
for(const disc of document.querySelectorAll('.disc')){
 disc.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 100 100"><g>${branch}</g><g transform="translate(100 0) scale(-1 1)">${branch}</g></svg>`)
}
const waves=document.querySelector('#waves')
for(let i=0;i<17;i++){
 waves.insertAdjacentHTML('beforeend',`<path d="M10 ${54+i*1.8}C44 ${70-i*2} 60 ${1+i*4} 88 ${41+i*2}S131 ${22+i*4} 150 ${26+i*3}"/>`)
}
