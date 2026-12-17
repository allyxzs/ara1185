
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo } from "./core.ts";
import { GRAFICO } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args=process.argv.slice(2);
const li=args.indexOf("--lang"); const lang=li>=0?args[li+1]:"en";
const cmd=args.find(a=>["demo","analyze","grafico","serve"].includes(a))||(args.includes("--version")?"version":"demo");
if(cmd==="version") console.log("ara1185 1.0.0");
else if(cmd==="demo"){ const t:any={en:"ARA 1185 — Loneliness Companion",pt:"ARA 1185 — Companheiro de Solidão",es:"ARA 1185 — Compañero contra la Soledad"};
  console.log(t[lang]||t.en); console.log(JSON.stringify(demo(),null,2)); }
else if(cmd==="analyze"){ const f=args.find(a=>a.endsWith(".json")); if(!f){console.error("usage: analyze exemplo/dados.json");process.exit(1);}
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(f,"utf8"))),null,2)); }
else if(cmd==="grafico"){ const out=args.find(a=>a.endsWith(".svg"))||"assets/grafico.svg"; writeFileSync(out,GRAFICO); console.log("wrote "+out); }
else if(cmd==="serve") serve();
