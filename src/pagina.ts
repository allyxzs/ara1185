export const PAGINA = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1185 — Loneliness Companion</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;color:#f8fafc;background:radial-gradient(900px 500px at 85% -10%,#4c1d95,transparent),linear-gradient(160deg,#0d0718,#020617);min-height:100vh}
.wrap{max-width:1080px;margin:auto;padding:28px 18px 48px}.top{display:flex;flex-wrap:wrap;gap:14px;justify-content:space-between;align-items:center}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:#ffffff14;border:1px solid #ffffff2a;border-radius:999px;padding:5px;backdrop-filter:blur(10px)}
.pill button{border:0;border-radius:999px;padding:7px 14px;background:transparent;color:#e2e8f0;cursor:pointer;font-weight:700}.pill button.on{background:#c4b5fd;color:#0f172a}
h1{font-size:clamp(30px,6vw,54px);margin:18px 0 6px;line-height:1.05}.sub{color:#c4b5fd;font-size:clamp(16px,2.6vw,21px);max-width:760px}
.grid{display:grid;grid-template-columns:1fr 1.2fr;gap:18px;margin-top:24px}@media(max-width:760px){.grid{grid-template-columns:1fr}}
.card{background:rgba(76,29,149,.34);border:1px solid #ffffff24;border-radius:24px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 18px 50px #0008}
.art{height:230px;border-radius:50%;background:radial-gradient(circle at 68% 38%,#0d0718 58%,transparent 59%),linear-gradient(135deg,#ede9fe,#c4b5fd);box-shadow:0 0 70px #c4b5fd66;margin-bottom:18px;position:relative}.art:after{content:"moon";position:absolute;left:18px;bottom:14px;letter-spacing:.18em;text-transform:uppercase;font-size:12px;color:#fff;opacity:.85}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px}.metric{background:#00000038;border-radius:18px;padding:16px}.metric b{font-size:38px;display:block;color:#c4b5fd}.metric span{color:#cbd5e1;font-size:13px}
textarea{width:100%;min-height:150px;border-radius:16px;border:1px solid #ffffff30;background:#020617cc;color:#e2e8f0;padding:14px;font-family:ui-monospace,monospace}
.btn{border:0;border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer;background:#c4b5fd;color:#0f172a;margin:12px 8px 0 0}.btn.ghost{background:#ffffff18;color:#f1f5f9}
pre{white-space:pre-wrap;word-break:break-word;background:#020617cc;border-radius:16px;padding:16px;min-height:90px;color:#e2e8f0}
.disc{border-left:4px solid #c4b5fd;color:#e2e8f0}footer{color:#94a3b8;margin-top:22px;font-size:13px}
</style></head><body><div class="wrap">
<div class="top"><span class="pill">ARA 1185 · TypeScript</span>
<span class="pill" role="group" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></span></div>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="grid"><section class="card"><div class="art"></div><p data-i18n="desc"></p>
<div class="metrics"><div class="metric"><b>5</b><span data-i18n="m1"></span></div>
<div class="metric"><b>185</b><span data-i18n="m2"></span></div>
<div class="metric"><b>+2.0</b><span data-i18n="m3"></span></div></div></section>
<section class="card"><label data-i18n="input"></label>
<textarea id="input">{"moments": [{"day": "2026-12-07", "type": "call", "minutes": 30, "mood_before": 3, "mood_after": 6}, {"day": "2026-12-08", "type": "walk", "minutes": 45, "mood_before": 4, "mood_after": 6}, {"day": "2026-12-09", "type": "message", "minutes": 10, "mood_before": 4, "mood_after": 5}, {"day": "2026-12-10", "type": "group", "minutes": 60, "mood_before": 5, "mood_after": 7}, {"day": "2026-12-11", "type": "call", "minutes": 40, "mood_before": 5, "mood_after": 7}]}</textarea>
<button class="btn ghost" id="demoBtn" data-i18n="demo"></button><button class="btn" id="goBtn" data-i18n="analyze"></button>
<h3 data-i18n="result"></h3><pre id="out"></pre></section></div>
<section class="card disc" style="margin-top:18px"><p data-i18n="disclaimer"></p></section>
<footer data-i18n="footer"></footer></div>
<script>
const I18N={"en": {"title": "ARA 1185 — Loneliness Companion", "subtitle": "A small moon to keep you company — log moments of connection and see what lifts you.", "desc": "Log moments of connection (call, walk, message, group) and see mood lift, minutes and your best connection type.", "demo": "Load demo", "analyze": "Analyze", "input": "Your data (JSON, stays local)", "result": "Result", "disclaimer": "Honest limits: this is a private self-reflection aid, not therapy, diagnosis or medical advice, and it does not replace a qualified professional or support service. If you ever feel you might harm yourself, please contact local emergency services or a trusted person right away. Nothing leaves this machine.", "footer": "Local & private · 127.0.0.1 only · no account, no tracking", "language": "Language", "m1": "Moments", "m2": "Minutes", "m3": "Avg lift", "loading": "Loading demo…", "error": "Could not analyze. Check the JSON and try again."}, "pt": {"title": "ARA 1185 — Companheiro de Solidão", "subtitle": "Uma pequena lua para fazer companhia — registre momentos de conexão e veja o que te levanta.", "desc": "Registre momentos de conexão (ligação, caminhada, mensagem, grupo) e veja ânimo, minutos e seu melhor tipo de conexão.", "demo": "Carregar demonstração", "analyze": "Analisar", "input": "Seus dados (JSON, fica local)", "result": "Resultado", "disclaimer": "Limites honestos: isto é um apoio privado de autorreflexão, não é terapia, diagnóstico nem orientação médica, e não substitui profissional qualificado ou serviço de apoio. Se algum dia sentir que pode se machucar, procure imediatamente o serviço de emergência local ou uma pessoa de confiança. Nada sai desta máquina.", "footer": "Local e privado · só 127.0.0.1 · sem conta, sem rastreamento", "language": "Idioma", "m1": "Momentos", "m2": "Minutos", "m3": "Ânimo médio", "loading": "Carregando demonstração…", "error": "Não foi possível analisar. Confira o JSON e tente de novo."}, "es": {"title": "ARA 1185 — Compañero contra la Soledad", "subtitle": "Una pequeña luna para acompañarte — registra momentos de conexión y mira qué te levanta.", "desc": "Registra momentos de conexión (llamada, paseo, mensaje, grupo) y mira ánimo, minutos y tu mejor tipo de conexión.", "demo": "Cargar demostración", "analyze": "Analizar", "input": "Tus datos (JSON, queda local)", "result": "Resultado", "disclaimer": "Límites honestos: esto es un apoyo privado de autorreflexión, no es terapia, diagnóstico ni consejo médico, y no sustituye a un profesional cualificado ni a un servicio de apoyo. Si alguna vez sientes que podrías hacerte daño, contacta de inmediato con emergencias locales o una persona de confianza. Nada sale de esta máquina.", "footer": "Local y privado · solo 127.0.0.1 · sin cuenta, sin rastreo", "language": "Idioma", "m1": "Momentos", "m2": "Minutos", "m3": "Ánimo medio", "loading": "Cargando demostración…", "error": "No se pudo analizar. Revisa el JSON e inténtalo de nuevo."}};let lang=localStorage.getItem('ara1185-lang')||'en';if(!I18N[lang])lang='en';
function apply(){document.documentElement.lang=lang==='pt'?'pt-BR':lang;document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('on',b.dataset.lang===lang));}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('ara1185-lang',lang);apply();});
async function show(url,opts){const out=document.getElementById('out');out.textContent=I18N[lang].loading;
try{const r=await fetch(url,opts);const j=await r.json();out.textContent=JSON.stringify(j,null,2);if(j.input)document.getElementById('input').value=JSON.stringify(j.input,null,2);}
catch(e){out.textContent=I18N[lang].error;}}
document.getElementById('demoBtn').onclick=()=>show('/api/demo');
document.getElementById('goBtn').onclick=()=>show('/api/analyze',{method:'POST',headers:{'Content-Type':'application/json'},body:document.getElementById('input').value});
apply();
</script></body></html>`;
