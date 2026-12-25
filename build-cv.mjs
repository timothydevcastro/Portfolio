// Run node build-cv.mjs after replacing resume.pdf for the file:// preview.
import {readFileSync,writeFileSync} from 'node:fs'
const pdf=readFileSync(new URL('./resume.pdf',import.meta.url)).toString('base64')
writeFileSync(new URL('./local-cv.js',import.meta.url),`(()=>{
 if(location.protocol!=='file:')return
 const bytes=Uint8Array.from(atob('${pdf}'),ch=>ch.charCodeAt(0))
 const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}))
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[download="Timothy_De_Castro_Resume.pdf"]')
  if(a)a.href=url
 },true)
})()
`)
