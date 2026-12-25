// Shared helpers: a local HTTP/2 server for dist and a headless Chrome driver.
// Nothing here opens a visible window.
import {spawn,execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,existsSync,rmSync,statSync} from 'node:fs'
import {createSecureServer} from 'node:http2'
import {tmpdir} from 'node:os'
import {join,extname,normalize} from 'node:path'
import {fileURLToPath} from 'node:url'
export const root=fileURLToPath(new URL('../../../',import.meta.url))
export const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.mp4':'video/mp4','.pdf':'application/pdf','.ttf':'font/ttf','.woff2':'font/woff2'}
export async function serve(dir=join(root,'dist')){
 const t=mkdtempSync(join(tmpdir(),'verify-cert-'))
 execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','2','-subj','/CN=localhost','-keyout',t+'/k','-out',t+'/c'],{stdio:'ignore'})
 const server=createSecureServer({key:readFileSync(t+'/k'),cert:readFileSync(t+'/c'),allowHTTP1:true},(req,res)=>{
  let path=decodeURIComponent(new URL(req.url,'https://x').pathname)
  if(path.endsWith('/'))path+='index.html'
  const file=join(dir,normalize(path))
  if(!file.startsWith(dir)||!existsSync(file)||!statSync(file).isFile()){res.writeHead(404);res.end();return}
  const body=readFileSync(file),head={'content-type':types[extname(file)]||'application/octet-stream','accept-ranges':'bytes','cache-control':'public, max-age=0, must-revalidate'}
  const range=/bytes=(\d+)-(\d*)/.exec(req.headers.range||'')
  if(range){
   const a=+range[1],b=range[2]?+range[2]:body.length-1
   res.writeHead(206,{...head,'content-range':`bytes ${a}-${b}/${body.length}`,'content-length':b-a+1});res.end(body.subarray(a,b+1))
  }else{res.writeHead(200,{...head,'content-length':body.length});res.end(body)}
 })
 rmSync(t,{recursive:true})
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 return {url:'https://127.0.0.1:'+server.address().port+'/',close:()=>server.close()}
}
export async function chrome(){
 const profile=mkdtempSync(join(tmpdir(),'verify-chrome-'))
 const proc=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0','--user-data-dir='+profile,'--no-first-run','--ignore-certificate-errors','--allow-file-access-from-files','--autoplay-policy=no-user-gesture-required','--hide-scrollbars','--mute-audio','about:blank'],{stdio:'ignore'})
 let port,target
 for(let i=0;i<80&&!target;i++){
  try{port=readFileSync(profile+'/DevToolsActivePort','utf8').split('\n')[0];target=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page')}catch{}
  if(!target)await sleep(100)
 }
 const ws=new WebSocket(target.webSocketDebuggerUrl)
 await new Promise(r=>ws.onopen=r)
 let id=0;const waiting={},problems=[]
 ws.onmessage=m=>{
  const d=JSON.parse(m.data)
  if(d.id){waiting[d.id]?.(d);delete waiting[d.id]}
  else if(d.method==='Runtime.exceptionThrown')problems.push('script error: '+(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text).slice(0,300))
  else if(d.method==='Network.responseReceived'&&d.params.response.status>=400)problems.push(d.params.response.status+' '+d.params.response.url)
 }
 const send=(method,params={})=>new Promise(r=>{waiting[++id]=r;ws.send(JSON.stringify({id,method,params}))})
 const run=async expression=>{
  const r=(await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true})).result
  if(r?.exceptionDetails)throw Error((r.exceptionDetails.exception?.description||r.exceptionDetails.text)+'\n in '+expression.slice(0,120))
  return r?.result?.value
 }
 await Promise.all(['Page','Runtime','Network'].map(d=>send(d+'.enable')))
 return {send,run,problems,
  size:(width,height,mobile=false,deviceScaleFactor=1)=>send('Emulation.setDeviceMetricsOverride',{width,height,mobile,deviceScaleFactor}),
  // Leave the page first, because a hash change alone does not reload it.
  open:async url=>{await send('Page.navigate',{url:'about:blank'});await send('Page.navigate',{url})},
  until:async(expression,ms=8000)=>{const t=Date.now();while(Date.now()-t<ms){try{if(await run(expression))return true}catch{}await sleep(50)}return false},
  shot:async file=>{const r=await send('Page.captureScreenshot',{format:'jpeg',quality:82});(await import('node:fs')).writeFileSync(file,Buffer.from(r.result.data,'base64'))},
  close:async()=>{const gone=new Promise(r=>proc.once('exit',r));proc.kill();await gone;rmSync(profile,{recursive:true,force:true,maxRetries:5})}}
}
