
import test from "node:test"; import assert from "node:assert/strict";
import { analyze, demo } from "../src/core.ts";
test("demo",()=>{ const r=demo(); assert.equal(r.moments,5); assert.equal(r.total_minutes,185);
 assert.equal(r.avg_lift,2); assert.equal(r.best_type,"call"); });
test("errors",()=>{ assert.throws(()=>analyze({moments:[]})); assert.throws(()=>analyze({moments:[{day:"x",type:"call",minutes:1,mood_before:99,mood_after:1}]})); });
