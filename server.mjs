import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {mockTranslate,normalizePrediction,urgency,MODELS} from './lib.mjs';
const root=path.dirname(fileURLToPath(import.meta.url));const pub=path.join(root,'public');const port=process.env.PORT||8787;
const send=(res,code,type,body)=>{res.writeHead(code,{'content-type':type,'cache-control':'no-store'});res.end(body)};
const json=(res,code,obj)=>send(res,code,'application/json',JSON.stringify(obj));
async function body(req){let s='';for await(const c of req){s+=c;if(s.length>40_000_000)throw new Error('clip too large')}return JSON.parse(s||'{}')}
export const server=http.createServer(async(req,res)=>{try{
 if(req.url==='/api/health')return json(res,200,{ok:true,mode:process.env.SIGN_SPEAK_API_KEY?'live':'mock',models:MODELS});
 if(req.url==='/api/recognize'&&req.method==='POST'){const b=await body(req);const model=MODELS.includes(b.model)?b.model:'iris.5.view';
  if(!process.env.SIGN_SPEAK_API_KEY){const m=mockTranslate(b.name);return json(res,200,{...m,captions:normalizePrediction(m),urgency:urgency(m.prediction[0].prediction)})}
  if(!b.payload)return json(res,400,{error:'payload base64 video required'});
  const r=await fetch('https://api.sign-speak.com/recognize-sign',{method:'POST',headers:{'x-api-key':process.env.SIGN_SPEAK_API_KEY,'content-type':'application/json'},body:JSON.stringify({payload:b.payload,request_class:'BLOCKING',single_recognition_mode:true,model,hint:b.hint||'Clinic or service counter conversation. Names and symptoms may occur.'})});
  const data=await r.json().catch(()=>({}));if(!r.ok)return json(res,r.status,{error:'Sign-Speak API error',detail:data});
  const captions=normalizePrediction(data);return json(res,200,{mode:'live',model,captions,urgency:urgency(captions.map(c=>c.text).join(' ')),rawFeedbackId:data.feedback_id||null});}
 const file=req.url==='/'?'index.html':req.url.slice(1);const fp=path.join(pub,file);
 if(!fp.startsWith(pub)||!fs.existsSync(fp))return send(res,404,'text/plain','not found');
 const types={'.html':'text/html','.css':'text/css','.js':'text/javascript'};send(res,200,types[path.extname(fp)]||'text/plain',fs.readFileSync(fp));
}catch(e){json(res,500,{error:e.message})}});
if(process.argv[1]===fileURLToPath(import.meta.url))server.listen(port,()=>console.log(`SignBridge http://localhost:${port} mode=${process.env.SIGN_SPEAK_API_KEY?'live':'mock'}`));
