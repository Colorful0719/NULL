import {createRequire} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import http from 'node:http'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('../',import.meta.url))
const out=path.resolve(process.argv[2] || '../NULL-QA/browser')
fs.mkdirSync(out,{recursive:true})
const browser=[process.env.NULL_BROWSER,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/chromium'].find(f=>f&&fs.existsSync(f))
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'null-browser-'))
const image=path.join(out,'browser.png')
const mime={html:'text/html',js:'text/javascript',css:'text/css',png:'image/png',webp:'image/webp',svg:'image/svg+xml',mp3:'audio/mpeg',json:'application/json'}
const logs=[]
let hold,report
const server=http.createServer(async(req,res)=>{
  const p=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)
  if(!p){
    res.setHeader('Content-Type','text/html; charset=utf-8')
    return res.end('<style>body{margin:0}iframe{width:100vw;height:100vh;border:none;display:block}</style><img hidden src="/hold"><iframe></iframe><script type="module" src="/work/player-smoke.js"></script>')
  }
  if(p==='hold'){hold=res;return}
  if(p==='result' && req.method==='POST'){
    let data=''
    for await(const part of req)data+=part
    report=JSON.parse(data)
    hold?.end()
    return res.end()
  }
  if(p==='favicon.ico'){res.writeHead(204);return res.end()}
  const f=path.resolve(root,p)
  if(!f.startsWith(root)||!/^((assets|css|js|data)\/|chapter3\.html$|work\/player-smoke\.js$)/.test(p)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile()){
    logs.push('missing '+p);res.writeHead(404);return res.end()
  }
  res.setHeader('Content-Type',mime[path.extname(f).slice(1)]||'application/octet-stream')
  fs.createReadStream(f).pipe(res)
})
try {
  if(!browser&&!(process.env.NULL_WEBKIT&&process.env.NULL_PLAYWRIGHT)) throw Error('未找到瀏覽器，請設定 NULL_BROWSER 執行檔路徑')
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const start=Date.now()
  if(process.env.NULL_WEBKIT&&process.env.NULL_PLAYWRIGHT){
    const {webkit}=createRequire(import.meta.url)(process.env.NULL_PLAYWRIGHT)
    const instance=await webkit.launch({executablePath:process.env.NULL_WEBKIT})
    try{
      const page=await instance.newPage({viewport:{width:1280,height:800}})
      page.on('pageerror',error=>logs.push(error.message))
      const result=page.waitForResponse(r=>r.url().endsWith('/result'),{timeout:120000})
      await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'})
      await result
      await page.screenshot({path:image})
    }finally{await instance.close()}
  }else await promisify(execFile)(browser,['--headless','--user-data-dir='+profile,'--window-size=1280,860','--screenshot='+image,'http://127.0.0.1:'+server.address().port+'/'],{timeout:65000,windowsHide:true})
  if(!report?.steps?.length || !fs.existsSync(image)||fs.statSync(image).mtimeMs<start)logs.push('缺少本次操作紀錄或截圖')
} catch(e){logs.push(e.message.slice(0,300))}
finally{
  server.closeAllConnections();server.close()
  if(path.dirname(profile)===path.resolve(os.tmpdir())&&path.basename(profile).startsWith('null-browser-')){
    try{fs.rmSync(profile,{recursive:true,maxRetries:3,retryDelay:200})}catch{console.warn('暫存測試設定檔仍在',profile)}
  }
}
const errors=[...logs,...(report?.errors||[])]
const result={status:errors.length?'FAIL':'PASS',runAt:new Date().toISOString(),...report,errors}
fs.writeFileSync(path.join(out,'browser.json'),JSON.stringify(result,null,2))
console.log(result)
if(errors.length)process.exitCode=1
