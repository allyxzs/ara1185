
import test from "node:test"; import assert from "node:assert/strict";
import { readFileSync } from "node:fs"; import { PAGINA } from "../src/pagina.ts";
test("i18n page",()=>{ for(const k of ['"en"','"pt"','"es"','data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage","ara1185-lang","Companheiro de Solidão","Compañero contra la Soledad","Loneliness Companion"]) assert.ok(PAGINA.includes(k),k);
 for(const k of ["title","subtitle","demo","analyze","disclaimer","footer"]) assert.equal(PAGINA.split('"'+k+'":').length-1,3,k); });
test("readmes link",()=>{ const en=readFileSync("README.md","utf8");
 assert.ok(en.includes("README.pt-BR.md")&&en.includes("README.es.md"));
 assert.ok(readFileSync("README.pt-BR.md","utf8").includes("README.md"));
 assert.ok(readFileSync("README.es.md","utf8").includes("README.md")); });
