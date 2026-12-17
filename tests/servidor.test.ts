
import test from "node:test"; import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts"; import { DEMO } from "../src/core.ts";
test("health and analyze",async()=>{ const srv=criarServidor(); await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
 const port=(srv.address() as any).port;
 try{ const h=await (await fetch("http://127.0.0.1:"+port+"/api/health")).json();
  assert.deepEqual(h,{ok:true,agente:"ara1185",porta:11850});
  const a=await (await fetch("http://127.0.0.1:"+port+"/api/analyze",{method:"POST",body:JSON.stringify(DEMO)})).json();
  assert.equal(a.avg_lift,2); } finally { srv.close(); } });
