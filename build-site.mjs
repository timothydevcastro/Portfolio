import {readFileSync,writeFileSync,mkdirSync,readdirSync,copyFileSync,existsSync,renameSync,mkdtempSync} from 'node:fs'
import {dirname} from 'node:path'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const sharp=createRequire(import.meta.url)('sharp')
const out=mkdtempSync('./.release-')+'/'
const files=['index.html','motion.css','motion.js','arrival.js','screen.js','resume.pdf','favicon.svg','anton.woff2','OFL.txt','eye.png','social.jpg']
for(const dir of ['about','education','experience','gallery','research','skills','turn','turn/small','skills/logos','experience/logos','research/papers','about/photos']){
 for(const name of readdirSync(dir))if(/^[\w-]+\.(html|js|css|svg|png|webp|pdf|jpeg)$/.test(name))files.push(dir+'/'+name)
}
const gallery=files.filter(f=>f.startsWith('gallery/')).map(f=>readFileSync(f,'utf8')).join('\n')
for(const [,asset] of gallery.matchAll(/['"](?:assets\/)?([\w./-]+\.(?:png|mp4|webp|jpg))['"]/g))files.push('gallery/assets/'+asset)
const convert=files.filter(f=>f.endsWith('.png'))
for(const file of new Set(files)){
 mkdirSync(dirname(out+file),{recursive:true})
 if(file.endsWith('.png')){
  const w=file.startsWith('experience/')?300:2400
  await sharp(file).resize({width:w,withoutEnlargement:true}).webp({quality:file==='eye.png'?94:89}).toFile(out+file.replace(/\.png$/,'.webp'))
 }else if(/\.(html|js|css)$/.test(file)){
  let s=readFileSync(file,'utf8').replace(/<script src="(?:..\/)?local-cv.js"><\/script>/g,'')
  for(const asset of convert){
   const key=asset.replace('gallery/assets/','').replace('experience/','')
   s=s.replaceAll(key,key.replace(/\.png$/,'.webp'))
  }
  writeFileSync(out+file,s)
 }else copyFileSync(file,out+file)
}
if(existsSync('dist'))renameSync('dist','.release-old-'+Date.now())
renameSync(out,'dist')
