
import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export function criarServidor(){
 return createServer((req,res)=>{
  const send=(code:number,ct:string,body:string)=>{res.writeHead(code,{"Content-Type":ct});res.end(body);};
  if(req.url==="/") return send(200,"text/html; charset=utf-8",PAGINA);
  if(req.url==="/api/health") return send(200,"application/json",'{"ok":true,"agente":"ara1185","porta":11850}');
  if(req.url==="/api/demo") return send(200,"application/json",JSON.stringify(demo()));
  if(req.url==="/api/analyze"&&req.method==="POST"){ let b=""; req.on("data",c=>b+=c); req.on("end",()=>{
    try{ send(200,"application/json",JSON.stringify(analyze(JSON.parse(b)))); }
    catch(e:any){ send(400,"application/json",JSON.stringify({error:String(e.message||e)})); } }); return; }
  return send(404,"application/json",'{"error":"not found"}'); }); }
export function serve(){ criarServidor().listen(11850,"127.0.0.1",()=>console.log("ARA 1185 Loneliness Companion at http://127.0.0.1:11850")); }
