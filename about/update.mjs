import {readdirSync, readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
process.chdir(new URL('.',import.meta.url).pathname)
const seen=new Set(), photos=[]
for(const file of readdirSync('photos').sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))){
 if(!/\.(jpe?g|png|webp|avif)$/i.test(file))continue
 const hash=createHash('sha256').update(readFileSync('photos/'+file)).digest('hex')
 if(seen.has(hash))continue
 seen.add(hash)
 photos.push(file)
}
writeFileSync('photos.js','const photos = '+JSON.stringify(photos,null,2)+'\n')
console.log(photos.length+' unique images')
