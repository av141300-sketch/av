const http=require('node:http'), fs=require('node:fs'), {randomUUID}=require('node:crypto')
process.chdir(__dirname)
fs.mkdirSync('.data',{recursive:true})
const log='.data/events.jsonl', people=new Set(), readers=new Set(), daily={}
let total=0
function record(e,save=true){
 if(save)fs.appendFileSync(log,JSON.stringify(e)+'\n')
 people.add(e.id)
 if(e.action==='pdf'){
  readers.add(e.id); total++
  daily[e.day]=(daily[e.day]||0)+1
 }
}
if(fs.existsSync(log))fs.readFileSync(log,'utf8').trim().split('\n').filter(Boolean).forEach(x=>record(JSON.parse(x),false))
http.createServer((req,res)=>{
 const path=req.url.split('?')[0]
 res.setHeader('Cache-Control','no-store')
 const send=(type,data)=>{res.setHeader('Content-Type',type);res.end(data)}
 const file={'/style.css':'text/css','/app.js':'text/javascript'}[path]||(/^\/design04\/lynx[0-8]\.jpg$/.test(path)&&'image/jpeg')
 if(file)return send(file,fs.readFileSync('.'+path))
 if(!/^\/(team|dev|sites|seo|ads|analytics|crm|code|stats|api|download)?$/.test(path)){res.writeHead(404);return res.end()}
 const real=fs.existsSync('resume.pdf')
 let id=req.headers.cookie?.match(/(?:^|; )visitor=([a-f0-9-]{36})(?:;|$)/)?.[1]
 if(!id){id=randomUUID();res.setHeader('Set-Cookie','visitor='+id+'; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax')}
 const track=req.method==='GET'&&!/bot|crawler|spider|preview/i.test(req.headers['user-agent']||'')
 function event(action){if(track)record({action,id,day:new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'}),time:Date.now(),real})}
 if(path==='/download'){
  const data=fs.readFileSync(real?'resume.pdf':'demo.pdf')
  res.setHeader('Content-Disposition','attachment; filename="resume.pdf"')
  res.once('finish',()=>event('pdf'))
  return send('application/pdf',data)
 }
 if(path==='/api')return send('application/json',JSON.stringify({real,total,people:people.size,unique:readers.size,daily}))
 if(!people.has(id))event('visit')
 send('text/html; charset=utf-8',fs.readFileSync('index.html'))
}).listen(process.env.PORT||3189,'127.0.0.1',()=>console.log('Ready'))


