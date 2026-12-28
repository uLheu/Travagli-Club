// avx.js — gerado por tools/gerar_avx.py a partir do app de avaliação física. Não edite à mão.
// As telas e o PDF são os mesmos do app; os dados vêm do Club (ganchos em HK).
window.AVX = (function () {
"use strict";
let ROOT = null, HK = null, CFG = null;
const FIXO = "leo";
const EVTS = [];
const EV = (t, f) => EVTS.push([t, f]);
const CSS = "#avx{position:fixed;inset:0;z-index:18;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}\n#avx :where(div,span,main,section,button,input,select,textarea,label,h1,h2,h3,h4,p,a,img,b,strong,small,em,i,table,tbody,tr,td,th,ul,ol,li,hr){all:revert}\n#avx{\n  --bg:#05070b; --card:#0d1219; --card2:#141b25; --line:#1f2a38;\n  --tx:#e9edf2; --mut:#8b95a3; --blue:#1f9fe3; --blue2:#1478b0;\n  --ok:#2fb36b; --bad:#e5534b; --warn:#d9a20b;\n}\n#avx *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}\n#avx{margin:0;background:var(--bg);color:var(--tx);font:16px/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",Roboto,Helvetica,Arial,sans-serif}\n#avx button,#avx input,#avx select,#avx textarea{font:inherit;color:inherit}\n#avx .top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(13,17,23,.94);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}\n#avx .top img{height:30px}\n#avx .top .ttl{flex:1;font-weight:700;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#avx .icon{background:none;border:0;padding:8px;border-radius:10px;color:var(--tx);font-size:20px;line-height:1;cursor:pointer}\n#avx .icon:active{background:var(--card2)}\n#avx main{max-width:720px;margin:0 auto;padding:14px 14px 120px}\n#avx h2{font-size:20px;margin:6px 0 12px}\n#avx h3{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);margin:22px 0 8px;font-weight:700}\n#avx .card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;margin-bottom:10px}\n#avx .row{display:flex;gap:10px;align-items:center}\n#avx .grow{flex:1;min-width:0}\n#avx .mut{color:var(--mut)}\n#avx .small{font-size:13px}\n#avx .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--line);background:var(--card2);border-radius:12px;padding:12px 14px;font-weight:600;cursor:pointer;min-height:46px}\n#avx .btn:active{transform:scale(.98)}\n#avx .btn.pri{background:var(--blue);border-color:var(--blue);color:#fff}\n#avx .btn.danger{color:var(--bad)}\n#avx .btn.full{width:100%}\n#avx .btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}\n#avx .btns .span2{grid-column:span 2}\n#avx .tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:12px}\n#avx .tab{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:7px 14px;white-space:nowrap;cursor:pointer;font-size:14px}\n#avx .tab[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}\n#avx .search{width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);margin-bottom:10px;font-size:16px}\n#avx .item{display:flex;align-items:center;gap:12px;cursor:pointer}\n#avx .av{width:42px;height:42px;border-radius:50%;background:var(--card2);display:grid;place-items:center;font-weight:700;color:var(--blue);flex:none;border:1px solid var(--line)}\n#avx .pill{font-size:12px;padding:2px 8px;border-radius:999px;background:var(--card2);color:var(--mut);border:1px solid var(--line)}\n#avx label.f{display:block;font-size:13px;color:var(--mut);margin:10px 0 4px}\n#avx input.in,#avx select.in,#avx textarea.in{width:100%;padding:11px 12px;border-radius:10px;border:1px solid var(--line);background:#0f141a;font-size:16px}\n#avx input.in:focus,#avx textarea.in:focus{outline:2px solid var(--blue);border-color:transparent}\n#avx textarea.in{min-height:80px;resize:vertical}\n#avx .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n#avx .grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}\n#avx .meas{display:grid;grid-template-columns:1fr 110px;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)}\n#avx .meas:last-child{border-bottom:0}\n#avx .meas.bi{grid-template-columns:1fr 84px 84px}\n#avx .meas .lbl{font-size:15px}\n#avx .meas .prev{font-size:12px;color:var(--mut)}\n#avx .meas input{text-align:center;padding:10px 6px}\n#avx .chips{display:flex;flex-wrap:wrap;gap:6px}\n#avx .chip{border:1px solid var(--line);background:#0f141a;border-radius:999px;padding:8px 13px;cursor:pointer;font-size:14px}\n#avx .chip[aria-pressed=true]{background:var(--blue);border-color:var(--blue);color:#fff}\n#avx .chip.yes[aria-pressed=true]{background:var(--warn);border-color:var(--warn);color:#111}\n#avx .q{padding:10px 0;border-bottom:1px solid var(--line)}\n#avx .q:last-child{border-bottom:0}\n#avx .q .ql{font-size:15px;margin-bottom:7px}\n#avx .q .det{margin-top:7px}\n#avx .stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}\n#avx .stat{background:var(--card2);border-radius:12px;padding:10px 12px}\n#avx .stat .k{font-size:12px;color:var(--mut)}\n#avx .stat .v{font-size:22px;font-weight:700}\n#avx .stat .d{font-size:12px;margin-top:2px}\n#avx .up{color:var(--ok)}\n#avx .down{color:var(--bad)}\n#avx .neu{color:var(--mut)}\n#avx .calcbar{position:fixed;left:0;right:0;bottom:0;z-index:6;background:rgba(22,27,34,.97);border-top:1px solid var(--line);padding:10px 14px calc(10px + env(safe-area-inset-bottom))}\n#avx .calcbar .in2{max-width:720px;margin:0 auto;display:flex;gap:10px;align-items:center}\n#avx .calcbar .res{flex:1;display:flex;gap:14px;font-size:13px;color:var(--mut);overflow-x:auto}\n#avx .calcbar .res>div{white-space:nowrap}\n#avx .calcbar .res b{display:block;color:var(--tx);font-size:17px}\n#avx .photos{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}\n#avx .ph{position:relative;aspect-ratio:3/4;border:1px dashed var(--line);border-radius:12px;overflow:hidden;background:#0f141a;display:grid;place-items:center;cursor:pointer;text-align:center;font-size:13px;color:var(--mut)}\n#avx .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#avx .ph .cap{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(transparent,rgba(0,0,0,.75));color:#fff;padding:14px 6px 6px;font-size:12px}\n#avx .ph .x{position:absolute;top:6px;right:6px;background:rgba(0,0,0,.6);border:0;color:#fff;border-radius:50%;width:28px;height:28px;cursor:pointer;z-index:2}\n#avx .ph input{display:none}\n#avx .alert{border-radius:12px;padding:10px 12px;font-size:14px;margin:8px 0;background:rgba(217,162,11,.12);border:1px solid rgba(217,162,11,.4);color:#f0c64a}\n#avx .chart{width:100%;height:auto;display:block}\n#avx .toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#24303c;border:1px solid var(--line);padding:10px 16px;border-radius:12px;z-index:20;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none;max-width:90vw;text-align:center}\n#avx .toast.on{opacity:1}\n#avx .modal{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:30;display:flex;align-items:flex-end;justify-content:center}\n#avx .modal .sheet{background:var(--card);border:1px solid var(--line);border-radius:18px 18px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));width:100%;max-width:720px}\n#avx .switch{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line)}\n#avx .switch input{width:22px;height:22px}\n#avx .empty{text-align:center;color:var(--mut);padding:40px 10px}\n#avx .logoPrev{height:60px;border-radius:8px;padding:6px;border:1px solid var(--line)}\n#avx .histrow{display:flex;justify-content:space-between;align-items:center;cursor:pointer}\n#avx table.t{width:100%;border-collapse:collapse;font-size:14px}\n#avx table.t td{padding:7px 4px;border-bottom:1px solid var(--line)}\n#avx table.t td:last-child{text-align:right;font-weight:600}\n#avx .top{padding-top:calc(10px + env(safe-area-inset-top))}\n#avx img[src^=\"about:blank\"]{visibility:hidden}";
const fotoURL = p => { const u = p && HK.urlJa(p); return u || ("about:blank#avx=" + encodeURIComponent(p || "")); };
function fecharTudo() { if (!ROOT) return; const r = ROOT; ROOT = null; r.remove(); document.documentElement.style.overflow = ""; HK.fechou && HK.fechou(); }
async function logos() {
  const b64 = async u => { try { const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 8000); const r = await fetch(u, { signal: ac.signal }); clearTimeout(tm); const buf = new Uint8Array(await r.arrayBuffer()); let s = ""; for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode.apply(null, buf.subarray(i, i + 8192)); return btoa(s); } catch (e) { return ""; } };
  for (const [k, u] of Object.entries(CFG.logos)) { if (k === "icon") { if (!LOGO_LEO_ICON) LOGO_LEO_ICON = await b64(u); } else if (!LOGOS[k]) LOGOS[k] = await b64(u); }
}
function arrumaFotos(raiz) {
  raiz.querySelectorAll('img[src^="about:blank#avx="]').forEach(im => {
    if (im._avx) return; im._avx = 1;
    const p = decodeURIComponent(im.getAttribute("src").split("#avx=")[1] || ""); if (!p) return;
    HK.url(p).then(u => { if (u) im.src = u; }).catch(() => {});
  });
}
const LOGOS = {};
let LOGO_LEO_ICON = "";

/* ---------- utilidades ---------- */
const $ = (s, el = ROOT) => el.querySelector(s);
const $$ = (s, el = ROOT) => Array.from(el.querySelectorAll(s));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const num = v => { if (v === null || v === undefined || v === "") return null; const n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : null; };
const fmtN = n => (n == null || !isFinite(n)) ? "–" : (Math.abs(n - Math.round(n)) < 1e-9 ? String(Math.round(n)) : n.toFixed(1).replace(".", ","));
const fmt = (n, d = 1) => (n == null || !isFinite(n)) ? "–" : n.toFixed(d).replace(".", ",");
const hoje = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const fData = s => s ? s.split("-").reverse().join("/") : "–";
const fDataC = s => { if (!s) return "–"; const [y, m, d] = s.split("-"); return d + "/" + m + "/" + y.slice(2); };
const waLink = (a, txt) => { let d = String(a?.whatsapp || "").replace(/\D/g, ""); if (!d) return ""; if (d.length <= 11) d = "55" + d; return "https://wa.me/" + d + "?text=" + encodeURIComponent(txt); };
const iniciais = n => String(n || "?").trim().split(/\s+/).slice(0, 2).map(p => p[0]).join("").toUpperCase();
function toast(msg, ms = 2600) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), ms); }

/* ---------- definições ---------- */
const DOBRAS = [["esc", "Escápula"], ["axi", "Axilar"], ["pei", "Peitoral"], ["tri", "Tríceps"], ["abd", "Abdômen"], ["sup", "Supra-ilíaca"], ["cox", "Perna"]];
const PERIM = [["ombro", "Ombro"], ["peitoral", "Peitoral"], ["cintura", "Cintura"], ["abd", "Abdômen"], ["quadril", "Quadril"], ["coxa", "Coxa", 1], ["braco", "Braço", 1], ["bracoC", "Braço contraído", 1, "M"], ["pant", "Panturrilha", 1]];
// perímetros por sexo: homens têm braço relaxado e contraído
const perimDe = sx => PERIM.filter(it => !it[3] || it[3] === sx).map(([k, l, bi, s]) => [k, sx === "M" && k === "braco" ? "Braço relaxado" : l, bi, s]);
const POSES = {
  F: [["frente", "Frente"], ["lado_d", "Lado"], ["costas", "Costas"], ["lado_e", "Outro lado"]],
  M: [["frente", "Frente"], ["duplo_frente", "Duplo bíceps frente"], ["lado_d", "Lado"], ["costas", "Costas"], ["duplo_costas", "Duplo bíceps costas"], ["lado_e", "Outro lado"]]
};
const PARQ = [
  "Algum médico já disse que você tem problema de coração e só deve fazer atividade física supervisionada?",
  "Sente dor no peito quando pratica atividade física?",
  "No último mês, sentiu dor no peito sem estar fazendo atividade física?",
  "Perde o equilíbrio por tontura ou já perdeu a consciência?",
  "Tem problema ósseo ou articular que pode piorar com atividade física?",
  "Toma remédio para pressão ou para o coração?",
  "Sabe de alguma outra razão para não praticar atividade física?"
];
const ANAM = [
  { sec: "Objetivo e histórico" },
  { k: "objetivo", t: "chips", multi: 1, l: "Objetivo", o: ["Emagrecimento", "Hipertrofia", "Estética", "Saúde", "Performance", "Competição"] },
  { k: "tempoTreino", t: "text", l: "Há quanto tempo treina" },
  { k: "freq", t: "chips", l: "Treinos por semana", o: ["0", "1", "2", "3", "4", "5", "6", "7"] },
  { k: "pausa", t: "yn", l: "Pausa recente nos treinos?", d: "Quanto tempo / motivo" },
  { sec: "Saúde" },
  { k: "lesoes", t: "yn", l: "Lesões ou dores atuais", d: "Onde / desde quando" },
  { k: "cirurgias", t: "yn", l: "Cirurgias", d: "Qual / quando" },
  { k: "pressao", t: "yn", l: "Pressão alta" },
  { k: "diabetes", t: "yn", l: "Diabetes" },
  { k: "cardiaco", t: "yn", l: "Problema cardíaco" },
  { k: "colesterol", t: "yn", l: "Colesterol ou triglicerídeos alterados" },
  { k: "medicamentos", t: "yn", l: "Medicamentos em uso", d: "Quais" },
  { k: "suplementos", t: "yn", l: "Suplementos", d: "Quais" },
  { k: "liberacao", t: "chips", l: "Liberação médica", o: ["Não necessária", "Apresentou", "Pendente"] },
  { sec: "PAR-Q" },
  ...PARQ.map((l, i) => ({ k: "parq" + (i + 1), t: "yn", l: (i + 1) + ". " + l })),
  { sec: "Rotina" },
  { k: "sonoHoras", t: "num", l: "Sono (horas por noite)" },
  { k: "sonoQual", t: "chips", l: "Qualidade do sono (1 a 5)", o: ["1", "2", "3", "4", "5"] },
  { k: "estresse", t: "chips", l: "Estresse (1 a 5)", o: ["1", "2", "3", "4", "5"] },
  { k: "trabalho", t: "chips", l: "Trabalho", o: ["Sentado", "Em pé", "Misto"] },
  { k: "agua", t: "num", l: "Água por dia (litros)" },
  { k: "alcool", t: "chips", l: "Álcool", o: ["Não", "Social", "Frequente"] },
  { k: "fumo", t: "yn", l: "Fuma" },
  { k: "refeicoes", t: "chips", l: "Refeições por dia", o: ["1-2", "3", "4", "5", "6+"] },
  { k: "restricao", t: "yn", l: "Restrição ou intolerância alimentar", d: "Qual" },
  { sec: "Mulheres", sexo: "F" },
  { k: "ciclo", t: "yn", l: "Ciclo menstrual regular", sexo: "F" },
  { k: "anticoncepcional", t: "yn", l: "Usa anticoncepcional", d: "Qual", sexo: "F" },
  { k: "gestacao", t: "chips", l: "Gestação", o: ["Não", "Gestante", "Pós-parto"], sexo: "F" },
  { sec: "Fechamento" },
  { k: "disponibilidade", t: "text", l: "Disponibilidade (dias e horários)" },
  { k: "obs", t: "area", l: "Observações" }
];

/* ---------- cálculos: protocolos de dobras + Siri ---------- */
const PROTOS = {
  p7: { nome: "Pollock 7 dobras", F: ["tri", "axi", "pei", "esc", "abd", "sup", "cox"], M: ["tri", "axi", "pei", "esc", "abd", "sup", "cox"],
    d: (S, id, sx) => sx === "M" ? 1.112 - 0.00043499 * S + 0.00000055 * S * S - 0.00028826 * id : 1.097 - 0.00046971 * S + 0.00000056 * S * S - 0.00012828 * id },
  p3: { nome: "Pollock 3 dobras", F: ["tri", "sup", "cox"], M: ["pei", "abd", "cox"],
    d: (S, id, sx) => sx === "M" ? 1.10938 - 0.0008267 * S + 0.0000016 * S * S - 0.0002574 * id : 1.0994921 - 0.0009929 * S + 0.0000023 * S * S - 0.0001392 * id },
  g3: { nome: "Guedes 3 dobras", F: ["esc", "sup", "cox"], M: ["tri", "sup", "abd"],
    d: (S, id, sx) => sx === "M" ? 1.17136 - 0.06706 * Math.log10(S) : 1.1665 - 0.0706 * Math.log10(S), semIdade: 1 }
};
function protoDe(av) {
  const sx = av.sexo === "M" ? "M" : "F", d = av.dobras || {}, tem = ks => ks.every(k => num(d[k]) != null);
  if (av.protocolo && PROTOS[av.protocolo]) return av.protocolo;
  for (const p of ["p7", "p3", "g3"]) if (tem(PROTOS[p][sx])) return p;
  return null;
}
function calc(av) {
  const d = av.dobras || {};
  const peso = num(av.peso), alt = num(av.altura), idade = num(av.idade);
  const out = { soma: null, dens: null, pg: null, kgG: null, kgM: null, imc: null, rcq: null, proto: null };
  if (peso && alt) out.imc = peso / Math.pow(alt / 100, 2);
  const p = av.perim || {};
  if (num(p.cintura) && num(p.quadril)) out.rcq = num(p.cintura) / num(p.quadril);
  const pk = protoDe(av); if (!pk) return out;
  const P = PROTOS[pk], sx = av.sexo === "M" ? "M" : "F";
  const vals = P[sx].map(k => num(d[k]));
  if (vals.some(v => v == null) || (idade == null && !P.semIdade)) return out;
  const S = vals.reduce((a, b) => a + b, 0);
  out.soma = S; out.proto = pk;
  out.dens = P.d(S, idade, sx);
  // truncado em 2 casas, igual ao site Saúde e Movimento, para o histórico bater
  out.pg = Math.floor(((4.95 / out.dens - 4.50) * 100) * 100 + 1e-9) / 100;
  if (peso) { out.kgG = peso * out.pg / 100; out.kgM = peso - out.kgG; }
  return out;
}

/* ---------- estado ---------- */
const DEF_CONFIG = { prof: { leo: { nome: "Leonardo Travagli", logo: "builtin", fundo: "escuro", destaque: "#1f9fe3", destaque2: "#6fd0ff", instagram: "leo.cazerta" }, noiva: { nome: "Roberta Vieira", logo: "builtin_rv", fundo: "escuro", destaque: "#b8945a", destaque2: "#f3dcae" } } };
const S = { alunos: [], config: DEF_CONFIG, avs: {}, loaded: false, err: null, stack: [{ v: "lista" }], filtro: "todos", mod: "todos", busca: "" };
let db = null, assets = null, downloads = null, userCap = null;
let unsubAvs = null, avsFor = null;
const cur = () => S.stack[S.stack.length - 1];
const aluno = id => S.alunos.find(a => a.id === id);
const profNome = k => k === "leo" ? (S.config.prof.leo.nome || "Léo") : (S.config.prof.noiva.nome || "Noiva");
const isForm = () => ["alunoForm", "anamnese", "avForm", "ajustes", "importar"].includes(cur().v);

function go(v, p = {}) { S.stack.push({ v, ...p }); render(); ROOT.scrollTop = 0; }
function back() { if (S.stack.length > 1) { S.stack.pop(); render(); ROOT.scrollTop = 0; } else fecharTudo(); }
function replace(v, p = {}) { S.stack[S.stack.length - 1] = { v, ...p }; render(); ROOT.scrollTop = 0; }

function subAvs(id) {
  if (avsFor === id) return;
  avsFor = id; recarregarAvs(id);
}
async function recarregarAvs(id) {
  try { S.avs[id] = (await Promise.race([HK.avs(id), new Promise((_, n) => setTimeout(() => n(new Error("tempo")), 15000))])).slice().sort((a, b) => (a.data || "").localeCompare(b.data || "")); }
  catch (e) { toast("Erro ao carregar avaliações"); if (!S.avs[id]) S.avs[id] = []; }
  if (ROOT && !isForm()) render();
}

/* ---------- render ---------- */
function render() {
  const c = cur();
  const al = c.id ? aluno(c.id) : null;
  const logoDe = k => { const x = S.config.prof[k]; const src = x?.logo === "builtin" ? "data:image/png;base64," + LOGO_LEO_ICON : LOGOS[x?.logo] ? "data:image/png;base64," + LOGOS[x.logo] : x?.logo ? "/_blob/" + x.logo : ""; return src ? `<img src="${src}" alt="">` : ""; };
  const tl = FIXO ? logoDe(FIXO) : al ? logoDe(al.resp || "leo") : logoDe("leo") + logoDe("noiva");
  if ($("#topLogos")._k !== tl) { $("#topLogos").innerHTML = tl; $("#topLogos")._k = tl; }
  const V = $("#view");
  if (S.err && !S.loaded) { V.innerHTML = `<div class="empty">${esc(S.err)}</div>`; return; }
  if (!S.loaded) { V.innerHTML = `<div class="empty">Carregando…</div>`; return; }
  const map = { lista: vLista, aluno: vAluno, alunoForm: vAlunoForm, anamnese: vAnamnese, avForm: vAvForm, avDet: vAvDet, compFotos: vCompFotos, ajustes: vAjustes, importar: vImportar };
  let r;
  try { r = map[c.v](c); $("#ttl").textContent = r.t; V.innerHTML = r.h; if (r.after) r.after(); }
  catch (e) { console.error(e); try { HK.erro && HK.erro(e, c.v); } catch (_) { } V.innerHTML = `<div class="empty">Não consegui mostrar esta tela.<br><span class="small">${esc((e && e.message) || e)}</span></div>`; }
}

/* lista */
function vLista() {
  const q = S.busca.trim().toLowerCase();
  let al = S.alunos.filter(a => FIXO ? (a.resp || "leo") === FIXO : (S.filtro === "todos" || a.resp === S.filtro));
  const modDe = a => a.modalidade === "consultoria" ? "consultoria" : "personal";
  const nMod = k => al.filter(a => modDe(a) === k).length;
  const modTabs = [["todos", "Todos", al.length], ["personal", "Personal", nMod("personal")], ["consultoria", "Consultoria", nMod("consultoria")]];
  if (S.mod !== "todos") al = al.filter(a => modDe(a) === S.mod);
  if (q) al = al.filter(a => (a.nome || "").toLowerCase().includes(q));
  const tabs = [["todos", "Todos"], ["leo", profNome("leo").split(" ")[0]], ["noiva", profNome("noiva").split(" ")[0]]];
  return {
    t: "Alunos",
    h: `
    ${FIXO ? "" : `<div class="tabs">${tabs.map(([k, l]) => `<button class="tab" data-act="filtro" data-k="${k}" aria-pressed="${S.filtro === k}">${esc(l)}</button>`).join("")}</div>`}
    <div class="tabs">${modTabs.map(([k, l, n]) => `<button class="tab" data-act="filtroMod" data-k="${k}" aria-pressed="${S.mod === k}">${esc(l)} <span class="mut">${n}</span></button>`).join("")}</div>
    <input class="search" id="busca" placeholder="Buscar aluno" value="${esc(S.busca)}" autocomplete="off">
    <div class="btns" style="margin-top:0"><button class="btn pri" data-act="novoAluno">+ Novo aluno</button>
    <label class="btn">📄 Importar do Word<input type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" multiple data-importdocx="1" style="display:none"></label></div>
    <div id="lista">${al.length ? al.map(a => {
      const u = a.ultima;
      return `<div class="card item" data-act="abrirAluno" data-id="${a.id}">
        <div class="av">${esc(iniciais(a.nome))}</div>
        <div class="grow"><div style="font-weight:600">${esc(a.nome)}</div>
        <div class="small mut">${u ? "Última: " + fData(u.data) + " · " + fmt(u.peso) + " kg · " + fmt(u.pg, 2) + "%" : "Sem avaliação"}</div></div>
        ${S.mod === "todos" ? `<span class="pill">${modDe(a) === "consultoria" ? "Consultoria" : "Personal"}</span>` : ""}
        ${FIXO ? "" : `<span class="pill">${esc(profNome(a.resp).split(" ")[0])}</span>`}</div>`;
    }).join("") : `<div class="empty">${al.length !== S.alunos.length && !q && FIXO ? "Nenhum aluno ainda. Toque em “Novo aluno” para começar." : S.alunos.length ? "Nenhum aluno encontrado." : "Nenhum aluno ainda. Toque em “Novo aluno” para começar."}</div>`}</div>`,
    after() {
      const b = $("#busca");
      b.addEventListener("input", () => { S.busca = b.value; const pos = b.selectionStart; render(); const nb = $("#busca"); nb.focus(); nb.setSelectionRange(pos, pos); });
    }
  };
}

/* aluno */
function delta(a, b, d = 1, sufixo = "", bomQuandoCai = null) {
  if (a == null || b == null) return "";
  const x = a - b; if (Math.abs(x) < Math.pow(10, -d) / 2) return `<span class="neu">= anterior</span>`;
  let cls = "neu"; if (bomQuandoCai === true) cls = x < 0 ? "up" : "down"; if (bomQuandoCai === false) cls = x > 0 ? "up" : "down";
  return `<span class="${cls}">${x > 0 ? "+" : "−"}${fmt(Math.abs(x), d)}${sufixo} vs anterior</span>`;
}
function svgChart(series, labels) {
  const W = 340, H = 150, pl = 34, pr = 10, pt = 12, pb = 22;
  const all = series.flatMap(s => s.vals.filter(v => v != null));
  if (all.length < 2) return `<div class="small mut">O gráfico aparece a partir da 2ª avaliação.</div>`;
  let mn = Math.min(...all), mx = Math.max(...all); const pad = (mx - mn) * 0.15 || 1; mn -= pad; mx += pad;
  const n = labels.length, X = i => pl + (n === 1 ? 0 : i * (W - pl - pr) / (n - 1)), Y = v => pt + (mx - v) * (H - pt - pb) / (mx - mn);
  let g = "";
  for (let i = 0; i <= 3; i++) { const v = mn + (mx - mn) * i / 3, y = Y(v); g += `<line x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="#2a323c"/><text x="${pl - 4}" y="${y + 3}" fill="#8b95a3" font-size="9" text-anchor="end">${fmt(v, 0)}</text>`; }
  const step = Math.ceil(n / 5);
  labels.forEach((l, i) => { if ((i % step === 0 && n - 1 - i >= Math.ceil(step / 2)) || i === n - 1) g += `<text x="${X(i)}" y="${H - 6}" fill="#8b95a3" font-size="9" text-anchor="middle">${l}</text>`; });
  series.forEach(s => {
    const pts = s.vals.map((v, i) => v == null ? null : [X(i), Y(v)]).filter(Boolean);
    g += `<polyline fill="none" stroke="${s.color}" stroke-width="2.2" points="${pts.map(p => p.join(",")).join(" ")}"/>`;
    pts.forEach(p => g += `<circle cx="${p[0]}" cy="${p[1]}" r="2.8" fill="${s.color}"/>`);
  });
  const leg = series.map(s => `<span style="color:${s.color}">●</span> ${s.label}`).join(" &nbsp; ");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg><div class="small mut" style="margin-top:4px">${leg}</div>`;
}
function vAluno(c) {
  const a = aluno(c.id); if (!a) return { t: "Aluno", h: `<div class="empty">Aluno não encontrado.</div>` };
  subAvs(a.id);
  const avs = S.avs[a.id];
  const cs = (avs || []).map(v => ({ ...v, c: calc(v) }));
  const ult = cs[cs.length - 1], ant = cs[cs.length - 2];
  const parqSim = a.anamnese && PARQ.some((_, i) => a.anamnese["parq" + (i + 1)]?.v === "Sim");
  const labels = cs.map(v => fDataC(v.data));
  return {
    t: a.nome,
    h: `
    <div class="card">
      <div class="row"><div class="av">${esc(iniciais(a.nome))}</div>
      <div class="grow"><div style="font-weight:700;font-size:18px">${esc(a.nome)}</div>
      <div class="small mut">${a.sexo === "M" ? "Masculino" : "Feminino"} · ${esc(a.idade ?? "–")} anos · ${esc(a.altura ?? "–")} cm · ${a.modalidade === "consultoria" ? "Consultoria" : "Personal"} · ${esc(profNome(a.resp))}</div>
      ${a.anamnese?.objetivo?.v?.length ? `<div class="small" style="margin-top:3px">Objetivo: ${esc([].concat(a.anamnese.objetivo.v).join(", "))}</div>` : ""}</div></div>
      ${parqSim ? `<div class="alert">PAR-Q com resposta “sim”: recomendada liberação médica.</div>` : ""}
    </div>
    <button class="btn pri full" data-act="novaAv" data-id="${a.id}">+ Nova avaliação</button>
    <div class="btns">
      <button class="btn" data-act="relatorio" data-id="${a.id}" ${cs.length ? "" : "disabled"}>📄 Relatório PDF</button>
      <button class="btn" data-act="anamnese" data-id="${a.id}">📋 Anamnese</button>
      ${false ? `<button class="btn span2" data-act="enviarClubVarias" data-id="${a.id}">📤 Enviar avaliações para o Travagli Club</button>` : ""}
      <button class="btn span2" data-act="editarAluno" data-id="${a.id}">Editar dados</button>
    </div>
    ${avs == null ? `<div class="empty">Carregando avaliações…</div>` : !cs.length ? `<div class="empty">Nenhuma avaliação ainda.</div>` : `
    <h3>Situação atual · ${fData(ult.data)}</h3>
    <div class="stats">
      <div class="stat"><div class="k">Peso</div><div class="v">${fmt(num(ult.peso))} kg</div><div class="d">${delta(num(ult.peso), ant && num(ant.peso), 1, " kg")}</div></div>
      <div class="stat"><div class="k">% Gordura</div><div class="v">${fmt(ult.c.pg, 2)}%</div><div class="d">${delta(ult.c.pg, ant?.c.pg, 2, "%", true)}</div></div>
      <div class="stat"><div class="k">Massa gorda</div><div class="v">${fmt(ult.c.kgG, 2)} kg</div><div class="d">${delta(ult.c.kgG, ant?.c.kgG, 2, " kg", true)}</div></div>
      <div class="stat"><div class="k">Massa magra</div><div class="v">${fmt(ult.c.kgM, 2)} kg</div><div class="d">${delta(ult.c.kgM, ant?.c.kgM, 2, " kg", false)}</div></div>
    </div>
    <h3>Evolução</h3>
    <div class="card">${svgChart([{ label: "% gordura", color: CFG.css.blue, vals: cs.map(v => v.c.pg) }], labels)}</div>
    <div class="card">${svgChart([{ label: "Peso (kg)", color: "#e9edf2", vals: cs.map(v => num(v.peso)) }, { label: "Massa magra (kg)", color: "#2fb36b", vals: cs.map(v => v.c.kgM) }], labels)}</div>
    <h3>Avaliações (${cs.length})</h3>
    ${cs.slice().reverse().map(v => `<div class="card histrow" data-act="abrirAv" data-id="${a.id}" data-av="${v.id}">
      <div><div style="font-weight:600">${fData(v.data)}</div><div class="small mut">${fmt(num(v.peso))} kg · ${fmt(v.c.pg, 2)}% gordura${v.fotos && Object.keys(v.fotos).length ? " · 📷 " + Object.keys(v.fotos).length : ""}</div></div><div class="mut">›</div></div>`).join("")}`}`
  };
}

/* formulário do aluno */
function vAlunoForm(c) {
  const a = c.id ? aluno(c.id) : null;
  const sx = a?.sexo || "F", rp = FIXO || a?.resp || "leo", md = a?.modalidade || (S.mod === "consultoria" ? "consultoria" : "personal");
  return {
    t: a ? "Editar aluno" : "Novo aluno",
    h: `<div class="card">
      <label class="f">Nome</label><input class="in" id="fNome" value="${esc(a?.nome || "")}" autocomplete="off">
      <label class="f">Sexo</label>
      <div class="chips" data-chips="sexo">${[["F", "Feminino"], ["M", "Masculino"]].map(([k, l]) => `<button class="chip" data-act="chip" data-v="${k}" aria-pressed="${sx === k}">${l}</button>`).join("")}</div>
      <div class="grid2"><div><label class="f">Idade</label><input class="in" id="fIdade" inputmode="numeric" value="${esc(a?.idade ?? "")}"></div>
      <div><label class="f">Altura (cm)</label><input class="in" id="fAlt" inputmode="decimal" value="${esc(a?.altura ?? "")}"></div></div>
      <label class="f">Modalidade</label>
      <div class="chips" data-chips="mod">${[["personal", "Personal"], ["consultoria", "Consultoria"]].map(([k, l]) => `<button class="chip" data-act="chip" data-v="${k}" aria-pressed="${md === k}">${l}</button>`).join("")}</div>
      <label class="f">WhatsApp (opcional)</label><input class="in" id="fZap" inputmode="tel" value="${esc(a?.whatsapp || "")}">
      <label class="f">E-mail (para convidar para o app)</label><input class="in" id="fEmail" type="email" inputmode="email" autocapitalize="off" autocorrect="off" value="${esc(a?.email || "")}" placeholder="aluno@email.com">
      <div style="display:${FIXO ? "none" : "block"}"><label class="f">Responsável</label>
      <div class="chips" data-chips="resp">${["leo", "noiva"].map(k => `<button class="chip" data-act="chip" data-v="${k}" aria-pressed="${rp === k}">${esc(profNome(k))}</button>`).join("")}</div></div>
    </div>
    <button class="btn pri full" data-act="salvarAluno" data-id="${a?.id || ""}">${a ? "Salvar" : "Salvar e ir para a anamnese"}</button>
`
  };
}
const chipVal = key => { const b = $$(`[data-chips="${key}"] .chip[aria-pressed="true"]`); return b.map(x => x.dataset.v); };

/* anamnese */
function vAnamnese(c) {
  const a = aluno(c.id); const an = a?.anamnese || {};
  let h = "", open = false;
  for (const q of ANAM) {
    if (q.sexo && q.sexo !== a.sexo) continue;
    if (q.sec) { if (open) h += "</div>"; h += `<h3>${q.sec}</h3><div class="card">`; open = true; continue; }
    const v = an[q.k] || {};
    h += `<div class="q"><div class="ql">${esc(q.l)}</div>`;
    if (q.t === "chips") {
      const sel = [].concat(v.v || []);
      h += `<div class="chips" data-chips="${q.k}" ${q.multi ? 'data-multi="1"' : ""}>${q.o.map(o => `<button class="chip" data-act="chip" data-v="${esc(o)}" aria-pressed="${sel.includes(o)}">${esc(o)}</button>`).join("")}</div>`;
    } else if (q.t === "yn") {
      h += `<div class="chips" data-chips="${q.k}" data-yn="1">${["Não", "Sim"].map(o => `<button class="chip ${o === "Sim" ? "yes" : ""}" data-act="chip" data-v="${o}" aria-pressed="${v.v === o}">${o}</button>`).join("")}</div>`;
      if (q.d) h += `<div class="det" data-det="${q.k}" style="display:${v.v === "Sim" ? "block" : "none"}"><input class="in" data-detin="${q.k}" placeholder="${esc(q.d)}" value="${esc(v.d || "")}"></div>`;
    } else if (q.t === "num") {
      h += `<input class="in" data-in="${q.k}" inputmode="decimal" value="${esc(v.v ?? "")}" style="max-width:140px">`;
    } else if (q.t === "area") {
      h += `<textarea class="in" data-in="${q.k}">${esc(v.v || "")}</textarea>`;
    } else {
      h += `<input class="in" data-in="${q.k}" value="${esc(v.v || "")}">`;
    }
    h += `</div>`;
  }
  if (open) h += "</div>";
  return {
    t: "Anamnese",
    h: `<div class="small mut">${esc(a.nome)}${a.anamneseEm ? " · atualizada em " + fData(a.anamneseEm) : ""}</div>${h}
    <div id="parqAlert"></div>
    <button class="btn pri full" data-act="salvarAnamnese" data-id="${a.id}">${c.next ? "Salvar e ir para a avaliação" : "Salvar anamnese"}</button>`,
    after: checarParq
  };
}
function checarParq() {
  const el = $("#parqAlert"); if (!el) return;
  const sim = PARQ.some((_, i) => chipVal("parq" + (i + 1))[0] === "Sim");
  el.innerHTML = sim ? `<div class="alert">Resposta “sim” no PAR-Q: recomende liberação médica antes de iniciar.</div>` : "";
}
function lerAnamnese(sexo) {
  const o = {};
  for (const q of ANAM) {
    if (q.sec || (q.sexo && q.sexo !== sexo)) continue;
    if (q.t === "chips") { const v = chipVal(q.k); o[q.k] = { v: q.multi ? v : (v[0] || "") }; }
    else if (q.t === "yn") { o[q.k] = { v: chipVal(q.k)[0] || "" }; const d = $(`[data-detin="${q.k}"]`); if (d && o[q.k].v === "Sim") o[q.k].d = d.value.trim(); }
    else { const el = $(`[data-in="${q.k}"]`); o[q.k] = { v: el ? el.value.trim() : "" }; }
  }
  return o;
}

/* formulário da avaliação */
let FORM_FOTOS = {}, FORM_PEND = {}, FORM_SWAP = null, FORM_AVID = null;
const formSexo = () => (cur().av && S.avs[cur().id]?.find(v => v.id === cur().av)?.sexo) || aluno(cur().id).sexo;
function vAvForm(c) {
  const a = aluno(c.id); const avs = S.avs[a.id] || [];
  const ed = c.av ? avs.find(v => v.id === c.av) : null;
  const prev = ed ? avs.filter(v => v.data < ed.data).pop() : avs[avs.length - 1];
  const src = ed || {};
  const sexo = ed?.sexo || a.sexo;
  FORM_FOTOS = { ...(ed?.fotos || {}) }; FORM_PEND = {}; FORM_SWAP = null; FORM_AVID = ed ? ed.id : "av" + HK.novoId();
  const pv = (grp, k) => prev && prev[grp] && prev[grp][k] != null && prev[grp][k] !== "" ? `ant.: ${esc(prev[grp][k])}` : "";
  const val = (grp, k) => esc(src[grp]?.[k] ?? "");
  return {
    t: ed ? "Editar avaliação" : "Nova avaliação",
    h: `<div id="avf"><div class="small mut">${esc(a.nome)} · ${sexo === "M" ? "Masculino" : "Feminino"}</div>
    <h3>Dados</h3>
    <div class="card"><div class="grid2">
      <div><label class="f">Data</label><input class="in" type="date" id="aData" value="${esc(src.data || hoje())}"></div>
      <div><label class="f">Idade</label><input class="in calc" id="aIdade" inputmode="numeric" value="${esc(src.idade ?? a.idade ?? "")}"></div>
      <div><label class="f">Peso (kg)</label><input class="in calc" id="aPeso" inputmode="decimal" value="${esc(src.peso ?? "")}" placeholder="${prev ? "ant.: " + esc(prev.peso) : ""}"></div>
      <div><label class="f">Altura (cm)</label><input class="in calc" id="aAlt" inputmode="decimal" value="${esc(src.altura ?? a.altura ?? "")}"></div>
    </div></div>
    <h3>Perímetros (cm)</h3>
    <div class="card">${perimDe(sexo).map(([k, l, bi]) => bi
      ? `<div class="meas bi"><div><div class="lbl">${l}</div><div class="prev">${prev?.perim?.[k + "D"] != null ? "ant.: D " + esc(prev.perim[k + "D"]) + " / E " + esc(prev.perim[k + "E"] ?? "–") : ""}</div></div>
        <input class="in" data-per="${k}D" data-pair="${k}E" inputmode="decimal" placeholder="D" value="${val("perim", k + "D")}">
        <input class="in" data-per="${k}E" inputmode="decimal" placeholder="E" value="${val("perim", k + "E")}"></div>`
      : `<div class="meas"><div><div class="lbl">${l}</div><div class="prev">${pv("perim", k)}</div></div>
        <input class="in calc" data-per="${k}" inputmode="decimal" value="${val("perim", k)}"></div>`).join("")}</div>
    <h3>Dobras cutâneas (mm)</h3>
    <div class="card"><div class="chips" data-chips="proto" style="margin-bottom:6px">${Object.entries(PROTOS).map(([k, P]) => `<button class="chip" data-act="chip" data-v="${k}" aria-pressed="${(protoDe(src.dobras ? src : { sexo, dobras: {} }) || "p7") === k}">${P.nome.replace(" dobras", "")}</button>`).join("")}</div>
    ${DOBRAS.map(([k, l]) => `<div class="meas" data-dobrow="${k}"><div><div class="lbl">${l}</div><div class="prev">${pv("dobras", k)}</div></div>
      <input class="in calc" data-dob="${k}" inputmode="decimal" value="${val("dobras", k)}"></div>`).join("")}</div>
    <h3>Fotos · ${POSES[sexo].length} poses</h3>
    ${true ? `<label class="btn pri full" style="margin-bottom:8px">📷 Selecionar as ${POSES[sexo].length} fotos de uma vez<input type="file" accept="image/*" multiple data-multifoto="1" style="display:none"></label>
    <div class="small mut" style="margin:0 2px 8px">Selecione na ordem: ${POSES[sexo].map(p => p[1].toLowerCase()).join(", ")}. Foto no lugar errado? Toque em ⇄ nela e depois na posição certa.</div>
    <div class="photos" id="photos">${fotosHTML(sexo)}</div>` : `<div class="card small mut">Para anexar fotos, a conta precisa ter acesso de Editor a este app.</div>`}
    <h3>Observações</h3>
    <div class="card"><textarea class="in" id="aObs" placeholder="Ex.: aluno em semana de recovery, retenção, etc.">${esc(src.obs || "")}</textarea></div>
    <div class="calcbar"><div class="in2"><div class="res" id="calcRes"></div>
      <button class="btn pri" data-act="salvarAv" data-id="${a.id}" data-av="${ed?.id || ""}">Salvar</button></div></div></div>`,
    after() {
      const upd = () => {
        const av = lerAv(sexo); const r = calc(av);
        const pc = prev ? calc(prev) : null;
        $("#calcRes").innerHTML = `<div>Σ dobras<b>${fmt(r.soma, 0)}</b></div><div>% gordura<b>${fmt(r.pg, 2)}%</b>${pc?.pg != null && r.pg != null ? `<span class="${r.pg <= pc.pg ? "up" : "down"}" style="font-size:11px">${r.pg - pc.pg > 0 ? "+" : "−"}${fmt(Math.abs(r.pg - pc.pg), 2)}</span>` : ""}</div><div>M. gorda<b>${fmt(r.kgG, 1)}</b></div><div>M. magra<b>${fmt(r.kgM, 1)}</b></div><div>IMC<b>${fmt(r.imc, 1)}</b></div>`;
      };
      $("#avf").addEventListener("input", e => { if (e.target.matches("input")) upd(); });
      const proto = () => { const pk = chipVal("proto")[0] || "p7"; const need = PROTOS[pk][sexo]; $$("[data-dobrow]").forEach(r => r.style.display = need.includes(r.dataset.dobrow) ? "" : "none"); upd(); };
      $$('[data-chips="proto"] .chip').forEach(b => b.addEventListener("click", () => setTimeout(proto, 0)));
      proto();
      $$("[data-pair]").forEach(inp => inp.addEventListener("blur", () => { const o = $(`[data-per="${inp.dataset.pair}"]`); if (o && !o.value && inp.value) o.value = inp.value; }));
      upd();
    }
  };
}
function fotosHTML(sexo) {
  return POSES[sexo].map(([k, l]) => {
    const id = FORM_FOTOS[k];
    if (FORM_PEND[k]) return `<div class="ph"><span>⏳<br>Enviando…</span><div class="cap">${l}</div></div>`;
    const sw = FORM_SWAP === k ? ' style="outline:3px solid var(--blue);outline-offset:-3px"' : "";
    return `<label class="ph" data-pose="${k}"${sw}>${id ? `<img src="${esc(fotoURL(id))}" alt=""><button class="x" data-act="rmFoto" data-k="${k}" aria-label="Remover">×</button><button class="x" data-act="swapFoto" data-k="${k}" aria-label="Trocar de posição" style="right:auto;left:6px">⇄</button>` : `<span>${FORM_SWAP ? "Toque para<br>mover aqui" : "📷<br>Toque para anexar"}</span>`}
      <div class="cap">${l}</div><input type="file" accept="image/*" data-foto="${k}"></label>`;
  }).join("");
}
function lerAv(sexo) {
  const dobras = {}, perim = {};
  const pk = chipVal("proto")[0] || "p7"; const need = PROTOS[pk][sexo];
  $$("[data-dob]").forEach(i => { const v = num(i.value); if (v != null && need.includes(i.dataset.dob)) dobras[i.dataset.dob] = v; });
  $$("[data-per]").forEach(i => { const v = num(i.value); if (v != null) perim[i.dataset.per] = v; });
  return { data: $("#aData").value || hoje(), idade: num($("#aIdade").value), peso: num($("#aPeso").value), altura: num($("#aAlt").value), sexo, dobras, perim, fotos: { ...FORM_FOTOS }, obs: $("#aObs").value.trim(), protocolo: pk };
}
async function redimensionar(file, max = 1400) {
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (e) { bmp = await createImageBitmap(file); }
  const sc = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas"); cv.width = Math.round(bmp.width * sc); cv.height = Math.round(bmp.height * sc);
  cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
  return await new Promise(r => cv.toBlob(r, "image/jpeg", 0.82));
}

/* detalhe da avaliação */
function vCompFotos(c) {
  const a = aluno(c.id); const avs = (S.avs[c.id] || []).filter(v => v.fotos && Object.keys(v.fotos).length);
  if (avs.length < 2) return { t: "Comparar fotos", h: `<div class="empty">É preciso ter pelo menos 2 avaliações com fotos.</div>` };
  const dep = avs.find(v => v.id === c.d) || avs[avs.length - 1];
  const ant = avs.find(v => v.id === c.a) || avs.filter(v => v.data < dep.data).pop() || avs[0];
  const sx = dep.sexo || a.sexo || "F";
  const poses = POSES[sx].filter(([k]) => ant.fotos?.[k] || dep.fotos?.[k]);
  const ca = calc(ant), cd = calc(dep);
  const opts = sel => avs.map(v => `<option value="${v.id}" ${v.id === sel.id ? "selected" : ""}>${fData(v.data)}</option>`).join("");
  const cel = (v, k, tag, d) => `<div class="ph" style="cursor:default${d ? ";border:2px solid var(--blue)" : ""}">${v.fotos?.[k] ? `<img src="${esc(fotoURL(v.fotos[k]))}" alt="">` : "sem foto"}<div class="cap">${tag}</div></div>`;
  const dif = (x, y, d, suf) => x == null || y == null ? "–" : `${y - x > 0 ? "+" : y - x < 0 ? "−" : ""}${fmt(Math.abs(y - x), d)}${suf}`;
  return {
    t: "Comparar fotos",
    h: `<div class="small mut">${esc(a.nome)}</div>
    <div class="grid2" style="margin-top:8px"><div><label class="f">Antes</label><select class="in" id="cmpA">${opts(ant)}</select></div>
    <div><label class="f">Depois</label><select class="in" id="cmpD">${opts(dep)}</select></div></div>
    <div class="stats" style="margin-top:10px">
      <div class="stat"><div class="k">Peso</div><div class="v">${dif(num(ant.peso), num(dep.peso), 1, " kg")}</div><div class="d">${fmt(num(ant.peso))} → ${fmt(num(dep.peso))} kg</div></div>
      <div class="stat"><div class="k">% Gordura</div><div class="v">${dif(ca.pg, cd.pg, 2, "%")}</div><div class="d">${fmt(ca.pg, 2)} → ${fmt(cd.pg, 2)}%</div></div>
    </div>
    ${poses.map(([k, l]) => `<h3>${l}</h3><div class="photos">${cel(ant, k, "Antes · " + fData(ant.data))}${cel(dep, k, "Depois · " + fData(dep.data), 1)}</div>`).join("")}
    <button class="btn pri full" style="margin-top:16px" data-act="relatorio" data-id="${a.id}" data-av="${dep.id}" data-comp="${ant.id}">📄 Relatório PDF com esta comparação</button>`,
    after() {
      const f = () => replace("compFotos", { id: c.id, a: $("#cmpA").value, d: $("#cmpD").value });
      $("#cmpA").onchange = f; $("#cmpD").onchange = f;
    }
  };
}
function vAvDet(c) {
  const a = aluno(c.id); const avs = S.avs[a.id] || []; const v = avs.find(x => x.id === c.av);
  if (!v) return { t: "Avaliação", h: `<div class="empty">Avaliação não encontrada.</div>` };
  const r = calc(v);
  const fotos = POSES[v.sexo || "F"].filter(([k]) => v.fotos?.[k]);
  return {
    t: fData(v.data),
    h: `<div class="small mut">${esc(a.nome)}</div>
    <h3>Composição corporal</h3>
    <div class="card"><table class="t">
      <tr><td>Peso</td><td>${fmt(num(v.peso))} kg</td></tr><tr><td>% Gordura</td><td>${fmt(r.pg, 2)}%</td></tr>
      <tr><td>Massa gorda</td><td>${fmt(r.kgG, 2)} kg</td></tr><tr><td>Massa magra</td><td>${fmt(r.kgM, 2)} kg</td></tr>
      <tr><td>Protocolo</td><td>${r.proto ? PROTOS[r.proto].nome : "–"}</td></tr>
      <tr><td>Soma das dobras</td><td>${fmtN(r.soma)} mm</td></tr><tr><td>Densidade corporal</td><td>${fmt(r.dens, 4)} g/mL</td></tr>
      <tr><td>IMC</td><td>${fmt(r.imc, 1)}</td></tr><tr><td>Relação cintura/quadril</td><td>${fmt(r.rcq, 2)}</td></tr>
      <tr><td>Idade / Altura</td><td>${esc(v.idade ?? "–")} anos · ${esc(v.altura ?? "–")} cm</td></tr></table></div>
    <h3>Perímetros (cm)</h3><div class="card"><table class="t">${perimDe(v.sexo || a.sexo).map(([k, l, bi]) => `<tr><td>${l}</td><td>${bi ? "D " + fmtN(num(v.perim?.[k + "D"])) + " · E " + fmtN(num(v.perim?.[k + "E"])) : fmtN(num(v.perim?.[k]))}</td></tr>`).join("")}</table></div>
    <h3>Dobras (mm)</h3><div class="card"><table class="t">${DOBRAS.map(([k, l]) => `<tr><td>${l}</td><td>${fmtN(num(v.dobras?.[k]))}</td></tr>`).join("")}</table></div>
    ${fotos.length ? `<h3>Fotos</h3><div class="photos">${fotos.map(([k, l]) => `<div class="ph"><img src="${esc(fotoURL(v.fotos[k]))}" alt=""><div class="cap">${l}</div></div>`).join("")}</div>` : ""}
    ${v.obs ? `<h3>Observações</h3><div class="card">${esc(v.obs)}</div>` : ""}
    <div class="btns" style="margin-top:16px">
      <button class="btn pri span2" data-act="relatorio" data-id="${a.id}" data-av="${v.id}">📄 Relatório até esta data</button>
      ${false ? `<button class="btn span2" data-act="enviarClub" data-id="${a.id}" data-av="${v.id}">📤 Enviar para o Travagli Club</button>` : ""}
      <button class="btn" data-act="editarAv" data-id="${a.id}" data-av="${v.id}">Editar</button>
      <button class="btn danger" data-act="excluirAv" data-id="${a.id}" data-av="${v.id}">Excluir</button>
    </div>`
  };
}

/* ajustes */
function vAjustes() {
  const p = S.config.prof;
  const bloco = k => {
    const x = p[k]; const logoSrc = LOGOS[x.logo] ? "data:image/png;base64," + LOGOS[x.logo] : x.logo ? "/_blob/" + x.logo : "";
    return `<div class="card">
      <label class="f">Nome que aparece no relatório</label><input class="in" id="pn_${k}" value="${esc(x.nome || "")}" placeholder="${k === "noiva" ? "Nome da sua noiva" : ""}">
      <label class="f">Logo (PNG ou JPG)</label>
      <div class="row" id="logoBox_${k}" data-logo="${esc(x.logo || "")}">${logoSrc ? `<img class="logoPrev" src="${logoSrc}" style="background:${x.fundo === "claro" ? "#fff" : "#11151c"}">` : `<span class="small mut">Sem logo</span>`}
        ${assets ? `<label class="btn" style="margin-left:auto">Trocar<input type="file" accept="image/png,image/jpeg" data-logoin="${k}" style="display:none"></label>` : ""}</div>
      <div class="grid2"><div><label class="f">Instagram (no relatório)</label><input class="in" id="pig_${k}" value="${esc(x.instagram || "")}" placeholder="@seuperfil" autocomplete="off"></div>
      <div><label class="f">WhatsApp (no relatório)</label><input class="in" id="pzap_${k}" inputmode="tel" value="${esc(x.whatsapp || "")}" placeholder="(14) 99999-9999"></div></div>
      <label class="f">Cor de destaque do relatório</label><input type="color" id="pc_${k}" value="${esc(x.destaque || "#1580dc")}" style="width:64px;height:40px;border:0;background:none">
      <label class="f">Fundo do cabeçalho do relatório</label>
      <div class="chips" data-chips="fundo_${k}">${[["escuro", "Escuro"], ["claro", "Claro"]].map(([v, l]) => `<button class="chip" data-act="chip" data-v="${v}" aria-pressed="${(x.fundo || "escuro") === v}">${l}</button>`).join("")}</div>
    </div>`;
  };
  return {
    t: "Ajustes",
    h: `${FIXO ? `<h3>Sua marca</h3>${bloco(FIXO)}` : `<h3>Profissional 1</h3>${bloco("leo")}<h3>Profissional 2</h3>${bloco("noiva")}`}
    <div class="small mut" style="margin:8px 2px 14px">Use fundo escuro para logos claros (como o do Léo) e fundo claro para logos escuros.</div>
    <button class="btn pri full" data-act="salvarAjustes">Salvar ajustes</button>`
  };
}

/* ---------- ações ---------- */
function modal(html) { const r = $("#modalRoot"); r.innerHTML = `<div class="modal" data-act="fecharModal"><div class="sheet" onclick="event.stopPropagation()">${html}</div></div>`; }
function fecharModal() { $("#modalRoot").innerHTML = ""; }
function confirmar(msg, okTxt = "Excluir") {
  return new Promise(res => {
    modal(`<div style="font-weight:600;margin-bottom:14px">${esc(msg)}</div><div class="btns"><button class="btn" id="mNo">Cancelar</button><button class="btn pri" id="mOk" style="background:var(--bad);border-color:var(--bad)">${esc(okTxt)}</button></div>`);
    $("#mNo").onclick = () => { fecharModal(); res(false); }; $("#mOk").onclick = () => { fecharModal(); res(true); };
  });
}
async function guardar(fn, msgErr = "Não foi possível salvar") {
  try { await fn(); return true; }
  catch (e) {
    if (e && e.code === "unavailable") { await new Promise(r => setTimeout(r, 600 + Math.random() * 600)); try { await fn(); return true; } catch (e2) { e = e2; } }
    toast(msgErr + (e?.code === "invalid_argument" ? ": sem permissão de edição." : e?.code === "quota_exceeded" ? ": limite de armazenamento atingido." : "."));
    return false;
  }
}
async function atualizarUltima(id) { }

EV("click", async e => {
  if (FORM_SWAP && !e.target.closest('[data-act="swapFoto"]')) {
    const ph = e.target.closest(".ph[data-pose]");
    e.preventDefault();
    if (ph && ph.dataset.pose !== FORM_SWAP) {
      const a1 = FORM_SWAP, b1 = ph.dataset.pose, t = FORM_FOTOS[b1];
      if (FORM_FOTOS[a1]) FORM_FOTOS[b1] = FORM_FOTOS[a1]; else delete FORM_FOTOS[b1];
      if (t) FORM_FOTOS[a1] = t; else delete FORM_FOTOS[a1];
      toast("Fotos trocadas de lugar");
    }
    FORM_SWAP = null; const p = $("#photos"); if (p) p.innerHTML = fotosHTML(formSexo());
    return;
  }
  const el = e.target.closest("[data-act]"); if (!el) return;
  const act = el.dataset.act, id = el.dataset.id, avId = el.dataset.av;
  if (act !== "chip" && el.tagName !== "LABEL") e.preventDefault();
  switch (act) {
    case "back": return back();
    case "ajustes": if (cur().v !== "ajustes") go("ajustes"); return;
    case "fecharModal": if (e.target === el) fecharModal(); return;
    case "fecharModal2": return fecharModal();
    case "confirmarImport": return confirmarImport(el);
    case "filtro": S.filtro = el.dataset.k; return render();
    case "filtroMod": S.mod = el.dataset.k; return render();
    case "novoAluno": return go("alunoForm");
    case "abrirAluno": return go("aluno", { id });
    case "editarAluno": return go("alunoForm", { id });
    case "anamnese": return go("anamnese", { id });
    case "novaAv": subAvs(id); return go("avForm", { id });
    case "abrirAv": return go("avDet", { id, av: avId });
    case "editarAv": return go("avForm", { id, av: avId });
    case "relatorio": return abrirRelatorio(id, avId, el.dataset.comp);
    case "compFotos": return go("compFotos", { id });
    case "enviarClub": return enviarClub(id, avId);
    case "enviarClubVarias": return enviarClubVarias(id);
    case "chip": {
      e.preventDefault();
      const box = el.closest("[data-chips]"); const multi = box.dataset.multi;
      if (multi) el.setAttribute("aria-pressed", el.getAttribute("aria-pressed") !== "true");
      else { const was = el.getAttribute("aria-pressed") === "true"; $$(".chip", box).forEach(b => b.setAttribute("aria-pressed", "false")); if (!was || !box.dataset.yn) el.setAttribute("aria-pressed", "true"); if (was && box.dataset.yn) el.setAttribute("aria-pressed", "false"); }
      if (box.dataset.yn) { const det = $(`[data-det="${box.dataset.chips}"]`); if (det) det.style.display = chipVal(box.dataset.chips)[0] === "Sim" ? "block" : "none"; checarParq(); }
      return;
    }
    case "salvarAluno": {
      const nome = $("#fNome").value.trim(); if (!nome) return toast("Informe o nome");
      const dados = { nome, sexo: chipVal("sexo")[0] || "F", idade: num($("#fIdade").value), altura: num($("#fAlt").value), whatsapp: $("#fZap").value.trim(), email: ($("#fEmail")?.value || "").trim().toLowerCase(), resp: chipVal("resp")[0] || "leo", modalidade: chipVal("mod")[0] || "personal" };
      el.disabled = true;
      if (id) { if (await guardar(() => HK.salvarAluno(id, dados))) { Object.assign(aluno(id), dados); toast("Dados salvos"); back(); } else el.disabled = false; }
      else {
        const ref = db.collection("alunos").doc();
        if (await guardar(() => ref.set({ ...dados, criadoEm: hoje(), ultima: null }))) { S.alunos.push({ id: ref.id, ...dados }); replace("aluno", { id: ref.id }); go("anamnese", { id: ref.id, next: 1 }); }
        else el.disabled = false;
      }
      return;
    }
    case "excluirAluno": {
      const a = aluno(id); if (!(await confirmar(`Excluir ${a.nome} e todas as avaliações? Não dá para desfazer.`))) return;
      const snap = await db.collection("alunos/" + id + "/avaliacoes").get();
      for (const d of snap.docs) { const f = d.data().fotos || {}; for (const aid of Object.values(f)) { try { await assets?.delete(aid); } catch (_) { } } await guardar(() => db.doc("alunos/" + id + "/avaliacoes/" + d.id).delete()); }
      await guardar(() => db.doc("alunos/" + id).delete());
      S.stack = [{ v: "lista" }]; toast("Aluno excluído"); render(); return;
    }
    case "salvarAnamnese": {
      const a = aluno(id); const an = lerAnamnese(a.sexo);
      el.disabled = true;
      if (await guardar(() => HK.salvarAnamnese(id, an, hoje()))) {
        a.anamnese = an; a.anamneseEm = hoje(); toast("Anamnese salva");
        if (cur().next) { replace("avForm", { id }); subAvs(id); } else back();
      } else el.disabled = false;
      return;
    }
    case "swapFoto": { e.stopPropagation(); FORM_SWAP = FORM_SWAP === el.dataset.k ? null : el.dataset.k; $("#photos").innerHTML = fotosHTML(formSexo()); if (FORM_SWAP) toast("Agora toque na posição certa"); return; }
    case "rmFoto": { e.stopPropagation(); delete FORM_FOTOS[el.dataset.k]; $("#photos").innerHTML = fotosHTML(formSexo()); return; }
    case "salvarAv": {
      const a = aluno(id); const sexo = (avId && S.avs[id]?.find(v => v.id === avId)?.sexo) || a.sexo;
      const av = lerAv(sexo);
      if (!av.peso) return toast("Informe o peso");
      if (Object.keys(FORM_PEND).length) return toast("Aguarde as fotos terminarem de enviar");
      const r = calc(av); if (r.pg == null && !(await confirmar("As dobras do protocolo escolhido não estão completas, então o % de gordura não será calculado. Salvar mesmo assim?", "Salvar"))) return;
      el.disabled = true; el.textContent = "Salvando…";
      const ref = { id: avId || FORM_AVID };
      if (await guardar(() => HK.salvarAv(id, ref.id, av))) {
        await recarregarAvs(id);
        await guardar(() => atualizarUltima(id), "Avaliação salva, mas a lista não atualizou");
        toast("Avaliação salva"); FORM_FOTOS = {};
        replace("avDet", { id, av: ref.id });
      } else { el.disabled = false; el.textContent = "Salvar"; }
      return;
    }
    case "excluirAv": {
      if (!(await confirmar("Excluir esta avaliação?"))) return;
      const v = S.avs[id]?.find(x => x.id === avId);
      if (await guardar(() => HK.excluirAv(id, avId, v))) { await recarregarAvs(id); toast("Avaliação excluída"); back(); }
      return;
    }
    case "salvarAjustes": {
      const prof = {};
      for (const k of ["leo", "noiva"]) if (!$("#pn_" + k)) prof[k] = S.config.prof[k]; else prof[k] = { nome: $("#pn_" + k).value.trim(), logo: $("#logoBox_" + k).dataset.logo || null, fundo: chipVal("fundo_" + k)[0] || "escuro", destaque: $("#pc_" + k).value, destaque2: S.config.prof[k]?.destaque2 || null, instagram: $("#pig_" + k).value.trim(), whatsapp: $("#pzap_" + k).value.trim() };
      el.disabled = true;
      if (await guardar(() => db.doc("config/geral").set({ prof }))) { S.config = { prof }; toast("Ajustes salvos"); back(); } else el.disabled = false;
      return;
    }
  }
});

EV("change", async e => {
  const inp = e.target;
  if (inp.dataset.importdocx) {
    const files = Array.from(inp.files || []); inp.value = ""; if (!files.length) return;
    toast("Lendo " + (files.length === 1 ? "arquivo" : files.length + " arquivos") + "…");
    IMPORT = [];
    for (const f of files) { try { IMPORT.push(await lerDocx(f)); } catch (err) { IMPORT.push({ arquivo: f.name, erro: err.message || "Não consegui ler este arquivo" }); } }
    go("importar"); return;
  }
  if (inp.dataset.multifoto) {
    const files = Array.from(inp.files || []); inp.value = ""; if (!files.length) return;
    const sexo = formSexo(); const poses = POSES[sexo].map(p => p[0]);
    let alvo = poses.filter(k => !FORM_FOTOS[k] && !FORM_PEND[k]);
    if (files.length > alvo.length) alvo = poses.slice();
    const pares = files.slice(0, alvo.length).map((f, i) => [alvo[i], f]);
    if (files.length > poses.length) toast("Usei só as " + poses.length + " primeiras fotos");
    pares.forEach(([k]) => FORM_PEND[k] = 1); $("#photos").innerHTML = fotosHTML(sexo);
    let falhas = 0;
    await Promise.all(pares.map(async ([k, f]) => {
      try { FORM_FOTOS[k] = await HK.upload(cur().id, FORM_AVID, k, await redimensionar(f)); } catch (_) { falhas++; }
      delete FORM_PEND[k]; const ph = $("#photos"); if (ph) ph.innerHTML = fotosHTML(sexo);
    }));
    toast(falhas ? falhas + " foto(s) não enviaram. Toque no espaço vazio para tentar de novo." : "Fotos anexadas");
    return;
  }
  if (inp.dataset.foto) {
    const f = inp.files[0]; if (!f) return;
    const box = inp.closest(".ph"); box.querySelector("span") && (box.querySelector("span").innerHTML = "Enviando…");
    try {
      const blob = await redimensionar(f);
      FORM_FOTOS[inp.dataset.foto] = await HK.upload(cur().id, FORM_AVID, inp.dataset.foto, blob);
      $("#photos").innerHTML = fotosHTML(formSexo());
    } catch (err) { toast("Não foi possível enviar a foto"); const sp = box.querySelector("span"); if (sp) sp.innerHTML = "📷<br>Toque para anexar"; }
  }
  if (inp.dataset.logoin) {
    const k = inp.dataset.logoin, f = inp.files[0]; if (!f) return;
    if (!/image\/(png|jpeg)/.test(f.type)) return toast("Use PNG ou JPG");
    try {
      const r = await assets.upload(f);
      const box = $("#logoBox_" + k); box.dataset.logo = r.id;
      const img = box.querySelector("img") || Object.assign(document.createElement("img"), { className: "logoPrev" });
      img.src = r.url || "/_blob/" + r.id; if (!img.parentNode) { box.querySelector("span")?.remove(); box.prepend(img); }
      toast("Logo enviado. Toque em Salvar ajustes.");
    } catch (err) { toast("Não foi possível enviar o logo"); }
  }
});


/* ---------- importação do Word (.docx) ---------- */
let IMPORT = [];
async function lerZip(buf, nome) {
  const dv = new DataView(buf);
  let e = buf.byteLength - 22; while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error("Arquivo não é um Word (.docx) válido");
  const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true);
  for (let i = 0; i < n; i++) {
    const met = dv.getUint16(p + 10, true), cs = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
    const fn = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl));
    if (fn === nome) {
      const data = new Uint8Array(buf, lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true), cs);
      if (met === 0) return new TextDecoder().decode(data);
      if (typeof DecompressionStream === "undefined") throw new Error("Atualize o navegador para importar");
      const out = await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();
      return new TextDecoder().decode(out);
    }
    p += 46 + nl + el + cl;
  }
  throw new Error("Não achei o conteúdo do documento");
}
const normTxt = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z%]/g, "");
const nDoc = t => { const m = String(t || "").match(/-?\d+(?:[.,]\d+)?/); return m ? parseFloat(m[0].replace(",", ".")) : null; };
const dDoc = t => { const m = String(t || "").match(/(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4}|\d{2})(?!\d)/); if (!m) return null; const y = m[3].length === 2 ? "20" + m[3] : m[3]; return y + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0"); };
const ladoDoc = (t, L) => { const m = String(t || "").match(new RegExp(L + "\\s*:\\s*(-?\\d+(?:[.,]\\d+)?)", "i")); return m ? parseFloat(m[1].replace(",", ".")) : null; };
const MAP_DOB = { triceps: "tri", axilar: "axi", axilarmedia: "axi", peitoral: "pei", escapula: "esc", subescapular: "esc", abdomen: "abd", abdominal: "abd", suprailiaca: "sup", supraiiiaca: "sup", supraiiliaca: "sup", perna: "cox", coxa: "cox" };
const MAP_PER = { ombro: "ombro", ombros: "ombro", peitoral: "peitoral", torax: "peitoral", cintura: "cintura", quadril: "quadril", abd: "abd", abdomen: "abd", coxa: "coxa:", braco: "braco:", panturrilha: "pant:" };
async function lerDocx(file) {
  const xml = await lerZip(await file.arrayBuffer(), "word/document.xml");
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const txtP = p => Array.from(p.getElementsByTagName("w:t")).map(t => t.textContent).join("");
  const txtC = c => Array.from(c.getElementsByTagName("w:p")).map(txtP).join("\n");
  const info = {};
  const todos = Array.from(doc.getElementsByTagName("w:p")).map(txtP);
  todos.forEach(t => {
    let m;
    if ((m = t.match(/^\s*Nome\s*:\s*(.+)$/i))) info.nome = m[1].trim();
    if ((m = t.match(/^\s*Altura\s*:\s*(.+)$/i))) info.altura = nDoc(m[1]);
    if ((m = t.match(/^\s*Idade\s*:\s*(.+)$/i))) info.idade = nDoc(m[1]);
    if ((m = t.match(/^\s*Sexo\s*:\s*(.+)$/i))) info.sexo = /^\s*m/i.test(m[1]) ? "M" : "F";
  });
  const comp = [], dob = [], per = [];
  const grupos = [];
  for (const tb of Array.from(doc.getElementsByTagName("w:tbl"))) {
    // uma tabela pode ter vários blocos de colunas, um embaixo do outro: começa bloco novo quando o rótulo se repete
    let g = [], vistos = new Set();
    for (const tr of Array.from(tb.getElementsByTagName("w:tr"))) {
      const r = Array.from(tr.getElementsByTagName("w:tc")).map(txtC); const l = normTxt(r[0]);
      if (!l) continue;
      if (vistos.has(l)) { grupos.push(g); g = []; vistos = new Set(); }
      vistos.add(l); g.push(r);
    }
    if (g.length) grupos.push(g);
  }
  for (const rows of grupos) {
    const labels = rows.map(r => normTxt(r[0]));
    if (labels.includes("data")) {
      const nc = Math.max(...rows.map(r => r.length)) - 1;
      for (let j = 1; j <= nc; j++) {
        const col = {}; rows.forEach((r, i) => { col[labels[i]] = r[j]; });
        const d = dDoc(col.data); if (!d) continue;
        comp.push({ data: d, peso: nDoc(col.pesoatual ?? col.peso), idade: nDoc(col.idade), altura: nDoc(col.altura), pgArq: nDoc(col["%degordura"] ?? col["%gordura"]) });
      }
    } else if (labels.some(l => l in MAP_DOB) && rows.some(r => r.slice(1).some(c => /mm/i.test(c)))) {
      const nc = Math.max(...rows.map(r => r.length)) - 1;
      for (let j = 1; j <= nc; j++) { const o = {}; rows.forEach((r, i) => { const k = MAP_DOB[labels[i]]; const v = nDoc(r[j]); if (k && v != null) o[k] = v; }); if (Object.keys(o).length) dob.push(o); }
    } else if (labels.some(l => l in MAP_PER)) {
      const nc = Math.max(...rows.map(r => r.length)) - 1;
      for (let j = 1; j <= nc; j++) {
        const o = {};
        rows.forEach((r, i) => {
          const k = MAP_PER[labels[i]]; if (!k || r[j] == null) return;
          if (k.endsWith(":")) { const b = k.slice(0, -1); let D = ladoDoc(r[j], "D"), E = ladoDoc(r[j], "E"); if (D == null && E == null) D = E = nDoc(r[j]); if (D != null) o[b + "D"] = D; if (E != null) o[b + "E"] = E; }
          else { const v = nDoc(r[j]); if (v != null) o[k] = v; }
        });
        if (Object.keys(o).length) per.push(o);
      }
    }
  }
  if (!comp.length) throw new Error("Não encontrei a tabela de composição corporal com as datas");
  const sexo = info.sexo || "F";
  const vistos = {};
  const avs = comp.map((c, i) => {
    vistos[c.data] = (vistos[c.data] || 0) + 1;
    const av = { id: vistos[c.data] > 1 ? c.data + "-" + vistos[c.data] : c.data, data: c.data, peso: c.peso, idade: c.idade ?? info.idade ?? null, altura: c.altura ?? info.altura ?? null, sexo, dobras: dob[i] || {}, perim: per[i] || {}, fotos: {}, obs: "" };
    const r = calc(av); return { av, pg: r.pg, pgArq: c.pgArq, difere: r.pg != null && c.pgArq != null && Math.abs(r.pg - c.pgArq) > 0.015 };
  });
  const rep = Object.entries(vistos).filter(([, n]) => n > 1).map(([d]) => fData(d));
  const avisos = [];
  if (rep.length) avisos.push("Data repetida no arquivo: " + rep.join(", ") + ". Importei as duas; confira se uma delas não era outra data.");
  if (dob.length !== comp.length) avisos.push(`O arquivo tem ${comp.length} datas, mas ${dob.length} colunas de dobras.`);
  if (per.length && per.length !== comp.length) avisos.push(`O arquivo tem ${comp.length} datas, mas ${per.length} colunas de perímetros.`);
  return { arquivo: file.name, nome: info.nome || file.name.replace(/\.docx$/i, "").replace(/^Avalia\S*\s*/i, ""), sexo, idade: comp[comp.length - 1].idade ?? info.idade, altura: comp[comp.length - 1].altura ?? info.altura, avs, avisos };
}
function vImportar() {
  if (!IMPORT.length) return { t: "Importar", h: `<div class="empty">Nada para importar.</div>` };
  return {
    t: "Importar do Word",
    h: IMPORT.map((it, i) => {
      if (it.erro) return `<div class="card"><div style="font-weight:600">${esc(it.arquivo)}</div><div class="alert">${esc(it.erro)}</div></div>`;
      const ex = S.alunos.find(a => normTxt(a.nome) === normTxt(it.nome));
      const exAvs = ex ? (S.avs[ex.id] || null) : null;
      const novas = ex && exAvs ? it.avs.filter(x => !exAvs.some(v => v.data === x.av.data)).length : it.avs.length;
      const dif = it.avs.filter(x => x.difere);
      return `<div class="card">
        <div class="row"><div class="av">${esc(iniciais(it.nome))}</div><div class="grow">
          <label class="f" style="margin-top:0">Nome do aluno</label><input class="in" data-impnome="${i}" value="${esc(it.nome)}"></div></div>
        <div class="small mut" style="margin-top:8px">${it.sexo === "M" ? "Masculino" : "Feminino"} · ${esc(it.idade ?? "–")} anos · ${esc(it.altura ?? "–")} cm · ${it.avs.length} avaliações</div>
        <div class="small" style="margin-top:4px">${ex ? "Já existe no app: vou adicionar só as avaliações de datas novas." : "Aluno novo."}</div>
        ${it.avisos.map(a => `<div class="alert">${esc(a)}</div>`).join("")}
        ${dif.length ? `<div class="alert">⚠ ${dif.length === 1 ? "1 avaliação" : dif.length + " avaliações"} com % de gordura diferente do arquivo. O app usa o valor calculado pelas dobras:<br>${dif.map(x => `${fData(x.av.data)}: arquivo ${fmt(x.pgArq, 2)}% · dobras dão ${fmt(x.pg, 2)}%`).join("<br>")}</div>` : `<div class="small up" style="margin-top:6px">✓ Contas conferidas: todas batem com o arquivo.</div>`}
        <table class="t" style="margin-top:8px">${it.avs.map(x => `<tr><td>${fData(x.av.data)}</td><td>${fmt(x.av.peso)} kg · ${fmt(x.pg, 2)}%</td></tr>`).join("")}</table>
      </div>`;
    }).join("") + `<button class="btn pri full" data-act="confirmarImport">Importar ${IMPORT.filter(x => !x.erro).length === 1 ? "aluno" : IMPORT.filter(x => !x.erro).length + " alunos"}</button>`,
    after() { IMPORT.forEach((it, i) => { if (!it.erro) { const ex = S.alunos.find(a => normTxt(a.nome) === normTxt(it.nome)); if (ex) subAvs(ex.id); } }); }
  };
}
async function confirmarImport(btn) {
  btn.disabled = true; btn.textContent = "Importando…";
  let ok = 0;
  for (let i = 0; i < IMPORT.length; i++) {
    const it = IMPORT[i]; if (it.erro) continue;
    const nome = ($(`[data-impnome="${i}"]`)?.value || it.nome).trim();
    let al = S.alunos.find(a => normTxt(a.nome) === normTxt(nome)), id;
    if (al) id = al.id;
    else {
      const ref = db.collection("alunos").doc(); id = ref.id;
      if (!(await guardar(() => ref.set({ nome, sexo: it.sexo, idade: it.idade ?? null, altura: it.altura ?? null, whatsapp: "", resp: FIXO || "leo", criadoEm: hoje(), ultima: null })))) continue;
    }
    const usados = new Set((await db.collection("alunos/" + id + "/avaliacoes").get()).docs.map(d => d.id));
    for (const x of it.avs) {
      const { id: avid, ...dados } = x.av;
      if (usados.has(avid)) continue;
      usados.add(avid);
      await guardar(() => db.doc("alunos/" + id + "/avaliacoes/" + avid).set(dados));
    }
    await guardar(() => atualizarUltima(id));
    ok++;
  }
  IMPORT = [];
  S.stack = [{ v: "lista" }]; render();
  toast(ok ? (ok === 1 ? "Aluno importado" : ok + " alunos importados") : "Nada foi importado");
}

/* ---------- envio para o Travagli Club ---------- */
function codigoClub(a, v) {
  const r = calc(v);
  const obj = { k: "TRVG", v: 1, nome: a.nome, sexo: v.sexo || a.sexo, data: v.data, idade: num(v.idade), altura: num(v.altura), peso: num(v.peso),
    proto: r.proto ? PROTOS[r.proto].nome : null, pg: r.pg, kgG: r.kgG, kgM: r.kgM, soma: r.soma, imc: r.imc, rcq: r.rcq,
    dobras: { ...(v.dobras || {}) }, perim: { ...(v.perim || {}) }, src: v.id };
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = ""; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return "TRAVAGLI-AV:" + btoa(bin);
}
function enviarClub(id, avId) {
  const a = aluno(id); const v = (S.avs[id] || []).find(x => x.id === avId);
  if (!a || !v) return toast("Avaliação não encontrada");
  const cod = codigoClub(a, v);
  modal(`<div style="font-weight:700;font-size:18px;margin-bottom:4px">📤 Enviar para o Travagli Club</div>
    <div class="small mut" style="margin-bottom:10px">${esc(a.nome)} · ${fData(v.data)}. Copie o código e cole no Travagli Club. Fotos, anamnese e observações não vão junto.</div>
    <textarea class="in" id="clubCod" readonly style="min-height:110px;font-family:ui-monospace,Menlo,monospace;font-size:12px;word-break:break-all">${esc(cod)}</textarea>
    <button class="btn pri full" id="clubCopiar" style="margin-top:10px">Copiar código</button>
    <button class="btn full" style="margin-top:8px" onclick="AVX_fm()">Fechar</button>`);
  const ta = $("#clubCod");
  ta.addEventListener("focus", () => ta.select());
  $("#clubCopiar").onclick = async () => {
    const b = $("#clubCopiar");
    try { await navigator.clipboard.writeText(cod); b.textContent = "✓ Copiado"; toast("Código copiado"); }
    catch (_) {
      ta.focus(); ta.select(); ta.setSelectionRange(0, cod.length);
      let ok = false; try { ok = document.execCommand("copy"); } catch (__) { }
      if (ok) { b.textContent = "✓ Copiado"; toast("Código copiado"); }
      else toast("Não deu pra copiar sozinho: o código está selecionado, toque e segure para copiar");
    }
  };
}

function enviarClubVarias(id) {
  const a = aluno(id); const avs = (S.avs[id] || []).slice().reverse();
  if (!a || !avs.length) return toast("Sem avaliações");
  modal(`<div style="font-weight:700;font-size:18px;margin-bottom:4px">📤 Enviar para o Travagli Club</div>
    <div class="small mut" style="margin-bottom:8px">${esc(a.nome)}. Escolha as avaliações, copie o código e cole na ficha do aluno no Club. Fotos, anamnese e observações não vão junto.</div>
    <div class="switch"><b>Selecionar todas</b><input type="checkbox" id="clubTodas" checked></div>
    <div id="clubLista" style="max-height:34vh;overflow:auto">${avs.map(v => { const r = calc(v); return `<label class="switch" style="cursor:pointer"><span>${fData(v.data)} <span class="small mut">· ${fmt(num(v.peso))} kg · ${fmt(r.pg, 2)}%</span></span><input type="checkbox" data-clubav="${esc(v.id)}" checked></label>`; }).join("")}</div>
    <textarea class="in" id="clubCod" readonly style="min-height:70px;margin-top:10px;font-family:ui-monospace,Menlo,monospace;font-size:11px;word-break:break-all"></textarea>
    <button class="btn pri full" id="clubCopiar" style="margin-top:10px">Copiar código</button>
    <button class="btn full" style="margin-top:8px" onclick="AVX_fm()">Fechar</button>`);
  const ta = $("#clubCod"), btn = $("#clubCopiar");
  let cod = "";
  const atualizar = () => {
    const sel = $$("[data-clubav]").filter(c => c.checked).map(c => c.dataset.clubav);
    const escolhidas = avs.filter(v => sel.includes(v.id)).reverse();
    cod = escolhidas.map(v => codigoClub(a, v)).join("\n");
    ta.value = cod;
    $("#clubTodas").checked = sel.length === avs.length;
    btn.disabled = !escolhidas.length;
    btn.textContent = escolhidas.length ? `Copiar código (${escolhidas.length} ${escolhidas.length === 1 ? "avaliação" : "avaliações"})` : "Selecione ao menos uma";
  };
  $("#clubTodas").addEventListener("change", e => { $$("[data-clubav]").forEach(c => c.checked = e.target.checked); atualizar(); });
  $("#clubLista").addEventListener("change", atualizar);
  ta.addEventListener("focus", () => ta.select());
  btn.onclick = async () => {
    if (!cod) return;
    try { await navigator.clipboard.writeText(cod); btn.textContent = "✓ Copiado"; toast("Código copiado"); }
    catch (_) {
      ta.focus(); ta.select(); ta.setSelectionRange(0, cod.length);
      let ok = false; try { ok = document.execCommand("copy"); } catch (__) { }
      if (ok) { btn.textContent = "✓ Copiado"; toast("Código copiado"); }
      else toast("Não deu pra copiar sozinho: o código está selecionado, toque e segure para copiar");
    }
  };
  atualizar();
}

/* ---------- recado automático para o aluno ---------- */
function msgAuto(a, avs) {
  const cs = (avs || []).map(v => ({ ...v, c: calc(v) })).filter(v => v.c.pg != null || num(v.peso) != null);
  if (!cs.length) return "";
  const nm = (a.nome || "").split(" ")[0];
  const ult = cs[cs.length - 1], ant = cs[cs.length - 2], pri = cs[0];
  const f1 = (x, d = 1) => fmt(Math.abs(x), d);
  if (!ant) return `${nm}, essa é a sua primeira avaliação e ela é o nosso ponto de partida. Agora sabemos exatamente onde você está e para onde vamos. Seguindo o treino e o plano alimentar com constância, na próxima avaliação já vamos enxergar os primeiros resultados. Bora!`;
  const dPg = ult.c.pg != null && ant.c.pg != null ? ult.c.pg - ant.c.pg : null;
  const dG = ult.c.kgG != null && ant.c.kgG != null ? ult.c.kgG - ant.c.kgG : null;
  const dM = ult.c.kgM != null && ant.c.kgM != null ? ult.c.kgM - ant.c.kgM : null;
  const dC = num(ult.perim?.cintura) != null && num(ant.perim?.cintura) != null ? num(ult.perim.cintura) - num(ant.perim.cintura) : null;
  const dP = num(ult.peso) != null && num(ant.peso) != null ? num(ult.peso) - num(ant.peso) : null;
  const bons = [], ruins = [], focos = [];
  if (dPg != null && dPg <= -0.3) bons.push(`seu percentual de gordura caiu ${f1(dPg, 2)} pontos`);
  if (dG != null && dG <= -0.3) bons.push(`você eliminou ${f1(dG)} kg de gordura`);
  if (dM != null && dM >= 0.3) bons.push(`ganhou ${f1(dM)} kg de massa magra`);
  if (dC != null && dC <= -1) bons.push(`a cintura diminuiu ${f1(dC)} cm`);
  if (dPg != null && dPg >= 0.3) ruins.push(`o percentual de gordura subiu ${f1(dPg, 2)} pontos`);
  if (dG != null && dG >= 0.3) ruins.push(`a gordura aumentou ${f1(dG)} kg`);
  if (dM != null && dM <= -0.5) ruins.push(`houve perda de ${f1(dM)} kg de massa magra`);
  if (dC != null && dC >= 1) ruins.push(`a cintura aumentou ${f1(dC)} cm`);
  if ((dG != null && dG >= 0.3) || (dPg != null && dPg >= 0.3)) focos.push("seguir o plano alimentar com mais regularidade, principalmente nos finais de semana, e evitar beliscos, doces e bebida alcoólica fora do planejado");
  if (dC != null && dC >= 1) focos.push("reduzir açúcar, ultraprocessados e álcool, que favorecem o acúmulo de gordura na região abdominal");
  if (dM != null && dM <= -0.5) focos.push("garantir a proteína de todas as refeições e manter a intensidade e a frequência dos treinos de força");
  if (!focos.length && ruins.length) focos.push("manter a constância no treino e na alimentação");
  const lista = arr => arr.length > 1 ? arr.slice(0, -1).join(", ") + " e " + arr[arr.length - 1] : arr[0];
  let t = "";
  if (bons.length && !ruins.length) {
    t = `Parabéns, ${nm}! Desde a última avaliação ${lista(bons)}. Isso é resultado direto da sua dedicação no treino e na alimentação. Continue assim, porque o caminho está certo e os resultados vão aparecer cada vez mais.`;
  } else if (bons.length && ruins.length && ((dG != null && dG < 0) || (dPg != null && dPg < 0))) {
    t = `Parabéns, ${nm}! Desde a última avaliação ${lista(bons)}. Ótimo trabalho! Um ponto de atenção: ${lista(ruins)}. Para a próxima avaliação, o foco é ${lista(focos)}. Ajustando esse detalhe, o resultado fica ainda melhor.`;
  } else if (bons.length && ruins.length) {
    t = `${nm}, tivemos pontos positivos: ${lista(bons)}. Por outro lado, ${lista(ruins)}. Para a próxima avaliação, o foco é ${lista(focos)}. Você já mostrou que consegue, agora é ajustar esses detalhes.`;
  } else if (ruins.length) {
    t = `${nm}, dessa vez os resultados não foram os que a gente queria: ${lista(ruins)}. Isso acontece e faz parte do processo, o importante é ajustar a rota. Para a próxima avaliação, precisamos melhorar em: ${lista(focos)}. Conto com você, vamos virar esse jogo!`;
  } else {
    t = `${nm}, seus resultados ficaram estáveis em relação à última avaliação${dP != null && Math.abs(dP) >= 0.3 ? ` (peso ${dP < 0 ? "-" : "+"}${f1(dP)} kg)` : ""}. Manter é importante, mas o nosso objetivo é evoluir: para a próxima avaliação, vamos caprichar ainda mais na constância do treino e no plano alimentar.`;
  }
  if (cs.length > 2 && pri.c.kgG != null && ult.c.kgG != null && ult.c.kgG - pri.c.kgG <= -1) t += ` Desde o início do acompanhamento você já eliminou ${f1(ult.c.kgG - pri.c.kgG)} kg de gordura. Olha o quanto você já evoluiu!`;
  return t;
}

/* ---------- relatório PDF ---------- */
function lerEstilo() { if (ESTILO_MEM) return ESTILO_MEM; try { return localStorage.getItem("estiloPDF") || "moderno"; } catch (_) { return "moderno"; } }
function escolherEstilo(b) { $$(".chip", b.parentNode).forEach(x => x.setAttribute("aria-pressed", x === b)); try { localStorage.setItem("estiloPDF", b.dataset.v); } catch (_) { } ESTILO_MEM = b.dataset.v; }
let ESTILO_MEM = null;
function abrirRelatorio(id, avId, compOpt) {
  const a = aluno(id); const avs = S.avs[id] || [];
  const alvo = avId ? avs.find(v => v.id === avId) : avs[avs.length - 1];
  if (!alvo) return toast("Sem avaliações");
  const temFotos = alvo.fotos && Object.keys(alvo.fotos).length;
  const comFotos = avs.filter(v => v.data < alvo.data && v.fotos && Object.keys(v.fotos).length);
  const primeiraComFotos = comFotos[0], penultComFotos = comFotos[comFotos.length - 1];
  const compOpts = [["", "Não comparar"]];
  if (penultComFotos) compOpts.push([penultComFotos.id, "Anterior (" + fData(penultComFotos.data) + ")"]);
  if (primeiraComFotos && primeiraComFotos !== penultComFotos) compOpts.push([primeiraComFotos.id, "1ª com fotos (" + fData(primeiraComFotos.data) + ")"]);
  comFotos.forEach(v => { if (v !== primeiraComFotos && v !== penultComFotos) compOpts.push([v.id, fData(v.data)]); });
  const compSel = compOpt && comFotos.some(v => v.id === compOpt) ? compOpt : (temFotos && penultComFotos ? penultComFotos.id : "");
  modal(`<div style="font-weight:700;font-size:18px;margin-bottom:4px">Relatório PDF</div>
    <div class="small mut" style="margin-bottom:8px">${esc(a.nome)} · até ${fData(alvo.data)} · ${avs.filter(v => v.data <= alvo.data).length} avaliações</div>
    <div class="small mut" style="margin-top:4px">Visual</div>
    <div class="chips" data-chips="estilo" style="margin:6px 0 4px">${[["moderno", "Moderno (escuro)"], ["classico", "Clássico (branco)"]].map(([k, l]) => `<button class="chip" data-v="${k}" aria-pressed="${(lerEstilo() === k)}" onclick="AVX_ee(this)">${l}</button>`).join("")}</div>
    <div class="switch"><span>Incluir fotos</span><input type="checkbox" id="oFotos" ${temFotos ? "checked" : "disabled"}></div>
    <div class="small mut" style="margin-top:10px">Comparar fotos com</div>
    <select class="in" id="oComp" style="margin-top:6px" ${temFotos && comFotos.length ? "" : "disabled"}>${compOpts.map(([k, l]) => `<option value="${k}" ${k === compSel ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>
    <div class="small mut" style="margin-top:12px">Recado para o aluno (pode editar ou apagar)</div>
    <textarea class="in" id="oMsg" style="margin-top:6px;min-height:150px">${esc(msgAuto(a, avs.filter(v => v.data <= alvo.data)))}</textarea>
    <div class="small mut" style="margin:10px 0">No iPhone, depois de gerar, escolha WhatsApp na tela de compartilhar.</div>
    <button class="btn pri full" id="oGerar">Gerar PDF</button>`);
  $("#oGerar").onclick = async () => {
    const b = $("#oGerar"); b.disabled = true; b.textContent = "Gerando…";
    try {
      await HK.pdfLib(); if (!window.PDFLib) throw new Error("lib");
      const recado = ($("#oMsg").value || "").trim();
      const bytes = await (lerEstilo() === "classico" ? gerarPDF : gerarPDFModerno)(a, avs.filter(v => v.data <= alvo.data), { fotos: $("#oFotos").checked, comp: avs.find(v => v.id === $("#oComp").value) || null, msg: recado.replace(/\s+/g, " ").trim() });
      const nome = "Avaliacao_" + a.nome.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "_") + "_" + alvo.data + ".pdf";
      fecharModal();
      HK.salvarMsg(id, alvo.id, recado);
      await HK.salvarPdf(new Blob([bytes], { type: "application/pdf" }), nome);
      const link = waLink(a, "Olá, " + a.nome.split(" ")[0] + "! Segue o relatório da sua avaliação física de " + fData(alvo.data) + ".");
      modal(`<div style="font-weight:700;font-size:18px;margin-bottom:6px">Relatório salvo ✅</div>
        ${link ? `<div class="small mut" style="margin-bottom:12px">Toque abaixo para abrir a conversa com ${esc(a.nome.split(" ")[0])} já com a mensagem pronta. Depois é só anexar o PDF pelo clipe 📎 → Documento.</div>
        <a class="btn pri full" href="${link}" target="_blank" rel="noopener" style="text-decoration:none;background:#25d366;border-color:#25d366">Abrir WhatsApp de ${esc(a.nome.split(" ")[0])}</a>
        <div class="small mut" style="margin-top:8px;word-break:break-all">Se não abrir: ${esc(link.split("?")[0])}</div>`
        : `<div class="small mut" style="margin-bottom:12px">Cadastre o WhatsApp do aluno em “Editar dados” para ter o botão que abre a conversa direto.</div>`}
        <button class="btn full" style="margin-top:10px" onclick="AVX_fm()">Fechar</button>`);
    } catch (err) {
      fecharModal();
      if (err?.code === "declined") return;
      toast(err?.message === "lib" ? "O gerador de PDF não carregou. Verifique a internet." : err?.message === "dl" ? "Este aparelho não permite baixar arquivos aqui." : "Erro ao gerar o PDF.");
      console.error(err);
    }
  };
}

const PDFTXT = s => String(s ?? "").normalize("NFC").replace(/[−–—]/g, "-").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
async function gerarPDF(a, avs, opt) {
  const { PDFDocument, StandardFonts, rgb } = PDFLib;
  const pdf = await PDFDocument.create();
  pdf.setTitle(PDFTXT("Avaliação Física - " + a.nome));
  const F = await pdf.embedFont(StandardFonts.Helvetica), B = await pdf.embedFont(StandardFonts.HelveticaBold);
  const hex = h => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
  const prof0 = S.config.prof[a.resp] || S.config.prof.leo;
  const C = { dark: hex("#11151c"), blue: hex(/^#[0-9a-f]{6}$/i.test(prof0.destaque || "") ? prof0.destaque : "#1580dc"), tx: hex("#1d232b"), mut: hex("#6b7480"), line: hex("#dfe4ea"), soft: hex("#f3f6f9"), ok: hex("#1f9d58"), bad: hex("#d0433b"), white: rgb(1, 1, 1), green: hex("#2fb36b"), gray: hex("#9aa3ad") };
  const W = 595.28, H = 841.89, M = 40;
  const prof = S.config.prof[a.resp] || S.config.prof.leo;
  const profNm = PDFTXT(prof.nome || profNome(a.resp));
  const fundoClaro = prof.fundo === "claro";
  let logo = null;
  try {
    let bytes = null;
    if (LOGOS[prof.logo]) bytes = Uint8Array.from(atob(LOGOS[prof.logo]), c => c.charCodeAt(0));
    else if (prof.logo) bytes = new Uint8Array(await (await fetch("/_blob/" + prof.logo)).arrayBuffer());
    if (bytes) logo = bytes[0] === 0x89 ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
  } catch (_) { logo = null; }

  const cs = avs.map(v => ({ ...v, c: calc(v) }));
  const ult = cs[cs.length - 1], ant = cs[cs.length - 2], pri = cs[0];
  const pages = [];
  const T = (pg, s, x, y, o = {}) => {
    const f = o.b ? B : F, sz = o.s || 10; s = PDFTXT(s);
    let w = f.widthOfTextAtSize(s, sz);
    if (o.max && w > o.max) { while (s.length > 1 && f.widthOfTextAtSize(s + "…", sz) > o.max) s = s.slice(0, -1); s += "…"; w = f.widthOfTextAtSize(s, sz); }
    const xx = o.al === "r" ? x - w : o.al === "c" ? x - w / 2 : x;
    pg.drawText(s, { x: xx, y, size: sz, font: f, color: o.c || C.tx });
    return w;
  };
  const novaPagina = (titulo) => {
    const pg = pdf.addPage([W, H]); pages.push(pg);
    const bandH = titulo ? 56 : 112;
    pg.drawRectangle({ x: 0, y: H - bandH, width: W, height: bandH, color: fundoClaro ? C.white : C.dark });
    pg.drawRectangle({ x: 0, y: H - bandH - 3, width: W, height: 3, color: C.blue });
    const txc = fundoClaro ? C.tx : C.white, mc = fundoClaro ? C.mut : C.gray;
    if (logo) { const lh = titulo ? 36 : 76, lw = logo.width * lh / logo.height; pg.drawImage(logo, { x: M, y: H - bandH / 2 - lh / 2, width: lw, height: lh }); }
    if (titulo) T(pg, titulo, W - M, H - 34, { s: 13, b: 1, c: txc, al: "r" });
    else { T(pg, "AVALIAÇÃO FÍSICA", W - M, H - 50, { s: 18, b: 1, c: txc, al: "r" }); T(pg, profNm, W - M, H - 68, { s: 10, c: mc, al: "r" }); T(pg, "Avaliação de " + fData(ult.data), W - M, H - 82, { s: 10, c: mc, al: "r" }); }
    return pg;
  };
  const secao = (pg, s, y) => { pg.drawRectangle({ x: M, y: y - 2, width: 3, height: 13, color: C.blue }); T(pg, s.toUpperCase(), M + 9, y, { s: 10, b: 1 }); return y - 18; };

  /* gráfico de linhas */
  const grafico = (pg, x, y, w, h, titulo, series, labels, dec = 1, unid = "") => {
    pg.drawRectangle({ x, y, width: w, height: h, color: C.soft });
    T(pg, titulo, x + 10, y + h - 16, { s: 9.5, b: 1 });
    let lx = x + w - 10;
    series.slice().reverse().forEach(s => { const tw = T(pg, s.label, lx, y + h - 16, { s: 8, c: C.mut, al: "r" }); lx -= tw + 4; pg.drawCircle({ x: lx - 3, y: y + h - 13, size: 3, color: s.color }); lx -= 14; });
    const all = series.flatMap(s => s.vals.filter(v => v != null));
    const px = x + 38, py = y + 22, pw = w - 52, ph = h - 50;
    if (all.length < 2) { T(pg, "Gráfico disponível a partir da 2ª avaliação.", x + w / 2, y + h / 2 - 10, { s: 9, c: C.mut, al: "c" }); return; }
    let mn = Math.min(...all), mx = Math.max(...all); const pad = (mx - mn) * 0.18 || 1; mn -= pad; mx += pad;
    const n = labels.length, X = i => px + (n === 1 ? pw / 2 : i * pw / (n - 1)), Y = v => py + (v - mn) * ph / (mx - mn);
    for (let i = 0; i <= 4; i++) { const v = mn + (mx - mn) * i / 4, yy = Y(v); pg.drawLine({ start: { x: px, y: yy }, end: { x: px + pw, y: yy }, thickness: .5, color: C.line }); T(pg, fmt(v, dec > 0 ? 1 : 0), px - 5, yy - 3, { s: 7, c: C.mut, al: "r" }); }
    const step = Math.ceil(n / 8);
    labels.forEach((l, i) => { if ((i % step === 0 && n - 1 - i >= Math.ceil(step / 2)) || i === n - 1) T(pg, l, X(i), y + 8, { s: 7, c: C.mut, al: "c" }); });
    series.forEach(s => {
      const pts = s.vals.map((v, i) => v == null ? null : { x: X(i), y: Y(v), v }).filter(Boolean);
      for (let i = 1; i < pts.length; i++) pg.drawLine({ start: pts[i - 1], end: pts[i], thickness: 1.8, color: s.color });
      pts.forEach(p => pg.drawCircle({ x: p.x, y: p.y, size: 2.4, color: s.color }));
      const l = pts[pts.length - 1], f0 = pts[0];
      const lt = fmt(l.v, dec) + unid, ltw = B.widthOfTextAtSize(PDFTXT(lt), 8), lxx = l.x > px + pw - 20 ? l.x + 4 - ltw : l.x - ltw / 2;
      pg.drawRectangle({ x: lxx - 2, y: l.y + 7, width: ltw + 4, height: 11, color: C.soft });
      T(pg, lt, lxx, l.y + 9.5, { s: 8, b: 1, c: s.color });
      if (pts.length > 2) T(pg, fmt(f0.v, dec) + unid, f0.x, f0.y + 6, { s: 7.5, c: C.mut, al: "l" });
    });
  };

  /* ---- página 1 ---- */
  let pg = novaPagina(null), y = H - 140;
  y = secao(pg, "Informações gerais", y);
  const obj = a.anamnese?.objetivo?.v; const objTxt = Array.isArray(obj) ? obj.join(", ") : (obj || "");
  const info = [["Nome", a.nome], ["Idade", (ult.idade ?? a.idade ?? "-") + " anos"], ["Altura", (ult.altura ?? a.altura ?? "-") + " cm"], ["Sexo", (ult.sexo || a.sexo) === "M" ? "Masculino" : "Feminino"], ["Objetivo", objTxt || "-"], ["Avaliações", String(cs.length) + (cs.length > 1 ? " (desde " + fData(pri.data) + ")" : "")]];
  pg.drawRectangle({ x: M, y: y - 52, width: W - 2 * M, height: 58, color: C.soft });
  info.forEach(([k, v], i) => { const cx = M + 12 + (i % 3) * ((W - 2 * M) / 3), cy = y - 10 - Math.floor(i / 3) * 26; T(pg, k, cx, cy, { s: 7.5, c: C.mut }); T(pg, v, cx, cy - 11, { s: 10, b: 1, max: (W - 2 * M) / 3 - 16 }); });
  y -= 76;
  y = secao(pg, "Resultado atual", y);
  const cards = [
    ["Peso", fmt(num(ult.peso)) + " kg", num(ult.peso), ant && num(ant.peso), num(pri.peso), 1, " kg", null],
    ["% Gordura", fmt(ult.c.pg, 2) + "%", ult.c.pg, ant?.c.pg, pri.c.pg, 2, "%", true],
    ["Massa gorda", fmt(ult.c.kgG, 2) + " kg", ult.c.kgG, ant?.c.kgG, pri.c.kgG, 2, " kg", true],
    ["Massa magra", fmt(ult.c.kgM, 2) + " kg", ult.c.kgM, ant?.c.kgM, pri.c.kgM, 2, " kg", false]
  ];
  const cw = (W - 2 * M - 24) / 4;
  cards.forEach(([k, v, cu, ca, cp, d, u, cai], i) => {
    const x = M + i * (cw + 8), h = 74;
    pg.drawRectangle({ x, y: y - h + 6, width: cw, height: h, color: C.white, borderColor: C.line, borderWidth: 1 });
    pg.drawRectangle({ x, y: y + 4, width: cw, height: 2, color: C.blue });
    T(pg, k, x + 9, y - 10, { s: 8, c: C.mut });
    T(pg, v, x + 9, y - 30, { s: 15, b: 1 });
    const dl = (ref, lab, yy) => {
      if (ref == null || cu == null) return;
      const dx = cu - ref; let col = C.mut; if (cai === true) col = dx < 0 ? C.ok : dx > 0 ? C.bad : C.mut; if (cai === false) col = dx > 0 ? C.ok : dx < 0 ? C.bad : C.mut;
      T(pg, (dx > 0 ? "+" : dx < 0 ? "-" : "") + fmt(Math.abs(dx), d) + u + " " + lab, x + 9, yy, { s: 7.5, b: 1, c: col, max: cw - 14 });
    };
    if (ant) dl(ca, "vs anterior", y - 45);
    if (cs.length > 2) dl(cp, "vs início", y - 57);
  });
  y -= 88;
  const extra = [["Soma das dobras" + (ult.c.proto ? " (" + PROTOS[ult.c.proto].nome.replace(" dobras", "") + ")" : ""), fmtN(ult.c.soma) + " mm"], ["Densidade corporal", fmt(ult.c.dens, 4) + " g/mL"], ["IMC", fmt(ult.c.imc, 1)], ["Cintura / quadril", fmt(ult.c.rcq, 2)]];
  extra.forEach(([k, v], i) => { const x = M + i * (cw + 8); T(pg, k, x + 2, y, { s: 7.5, c: C.mut }); T(pg, v, x + 2, y - 12, { s: 10, b: 1 }); });
  y -= 32;
  y = secao(pg, "Evolução", y);
  const labs = cs.map(v => fDataC(v.data));
  const gh = 150, gw = (W - 2 * M - 10) / 2;
  grafico(pg, M, y - gh, gw, gh, "% de gordura", [{ label: "% gordura", color: C.blue, vals: cs.map(v => v.c.pg) }], labs, 2, "%");
  grafico(pg, M + gw + 10, y - gh, gw, gh, "Peso", [{ label: "Peso", color: C.tx, vals: cs.map(v => num(v.peso)) }], labs, 1, "");
  y -= gh + 10;
  grafico(pg, M, y - gh, gw, gh, "Massa magra x massa gorda (kg)", [{ label: "Magra", color: C.green, vals: cs.map(v => v.c.kgM) }, { label: "Gorda", color: C.bad, vals: cs.map(v => v.c.kgG) }], labs, 1, "");
  grafico(pg, M + gw + 10, y - gh, gw, gh, "Cintura e abdômen (cm)", [{ label: "Cintura", color: C.blue, vals: cs.map(v => num(v.perim?.cintura)) }, { label: "Abdômen", color: C.gray, vals: cs.map(v => num(v.perim?.abd)) }], labs, 0, "");
  y -= gh + 14;
  if (ult.obs) { y = secao(pg, "Observações", y); T(pg, ult.obs, M, y, { s: 9.5, max: W - 2 * M }); }

  /* ---- tabelas de histórico ---- */
  const POR = 6, lw = 112, colw = (W - 2 * M - lw) / POR;
  const blocos = []; for (let i = 0; i < cs.length; i += POR) blocos.push(cs.slice(i, i + POR));
  const linhasComp = [["Protocolo", v => v.c.proto ? PROTOS[v.c.proto].nome.replace(" dobras", "") : "-"], ["% de gordura", v => fmt(v.c.pg, 2) + "%", 1], ["Peso gordo", v => fmt(v.c.kgG, 2) + " kg"], ["Peso magro", v => fmt(v.c.kgM, 2) + " kg"], ["Peso atual", v => fmt(num(v.peso)) + " kg", 1], ["Idade", v => String(v.idade ?? "-")], ["Altura", v => (v.altura ?? "-") + " cm"]];
  const linhasDob = [...DOBRAS.map(([k, l]) => [l, v => v.dobras?.[k] != null ? fmtN(num(v.dobras[k])) + " mm" : "-"]), ["Soma", v => fmtN(v.c.soma) + " mm", 1]];
  const lr = (v, k) => v.perim?.[k + "D"] == null ? (v.perim?.[k + "E"] == null ? "-" : "E " + fmtN(num(v.perim[k + "E"]))) : (num(v.perim[k + "D"]) === num(v.perim[k + "E"]) || v.perim[k + "E"] == null ? fmtN(num(v.perim[k + "D"])) : fmtN(num(v.perim[k + "D"])) + " / " + fmtN(num(v.perim[k + "E"])));
  const linhasPer = perimDe((ult.sexo || a.sexo) === "M" ? "M" : "F").map(([k, l, bi]) => [l + (bi ? " (D/E)" : ""), v => bi ? lr(v, k) : (v.perim?.[k] != null ? fmtN(num(v.perim[k])) : "-")]);
  const tabela = (titulo, linhas) => {
    for (const bl of blocos) {
      const altura = 18 + 16 * linhas.length + 30;
      if (y - altura < 50) { pg = novaPagina("Histórico de avaliações"); y = H - 90; }
      y = secao(pg, titulo + (blocos.length > 1 ? " (" + (cs.indexOf(bl[0]) + 1) + "-" + (cs.indexOf(bl[bl.length - 1]) + 1) + ")" : ""), y);
      pg.drawRectangle({ x: M, y: y - 6, width: W - 2 * M, height: 18, color: C.dark });
      T(pg, "Data", M + 8, y, { s: 8.5, b: 1, c: C.white });
      bl.forEach((v, j) => T(pg, fData(v.data), M + lw + colw * j + colw / 2, y, { s: 8.5, b: 1, c: C.white, al: "c" }));
      y -= 18;
      linhas.forEach(([l, f, dest], r) => {
        if (r % 2 === 0) pg.drawRectangle({ x: M, y: y - 5, width: W - 2 * M, height: 16, color: C.soft });
        T(pg, l, M + 8, y, { s: 8.5, b: dest ? 1 : 0 });
        bl.forEach((v, j) => { const isU = v === ult; T(pg, f(v), M + lw + colw * j + colw / 2, y, { s: 8.5, b: dest || isU ? 1 : 0, c: isU ? C.blue : C.tx, al: "c", max: colw - 4 }); });
        y -= 16;
      });
      y -= 16;
    }
  };
  if (opt.msg) {
    pg = novaPagina("Recado do seu personal"); y = H - 100;
    y = secao(pg, "Recado do seu personal", y);
    const pal = PDFTXT(opt.msg).split(" "), maxW = W - 2 * M - 24; let lin = "", linhas = [];
    pal.forEach(w => { const t = lin ? lin + " " + w : w; if (F.widthOfTextAtSize(t, 11) > maxW && lin) { linhas.push(lin); lin = w; } else lin = t; });
    if (lin) linhas.push(lin);
    const h = linhas.length * 16 + 24;
    pg.drawRectangle({ x: M, y: y - h + 8, width: W - 2 * M, height: h, color: C.soft });
    pg.drawRectangle({ x: M, y: y - h + 8, width: 3, height: h, color: C.blue });
    linhas.forEach((l, i) => T(pg, l, M + 14, y - 10 - i * 16, { s: 11 }));
  }
  pg = novaPagina("Histórico de avaliações"); y = H - 90;
  tabela("Composição corporal", linhasComp);
  tabela("Dobras cutâneas", linhasDob);
  tabela("Perímetros (cm)", linhasPer);

  /* ---- fotos ---- */
  if (opt.fotos && ult.fotos && Object.keys(ult.fotos).length) {
    const sx = ult.sexo || a.sexo; const poses = POSES[sx].filter(([k]) => ult.fotos[k]);
    const cache = {};
    const img = async id => { if (!id) return null; if (cache[id] !== undefined) return cache[id]; try { const b = new Uint8Array(await (await fetch(await HK.url(id))).arrayBuffer()); cache[id] = b[0] === 0x89 ? await pdf.embedPng(b) : await pdf.embedJpg(b); } catch (_) { cache[id] = null; } return cache[id]; };
    const cover = async (id, w, h) => {
      if (!id) return null; const key = id + "|" + w + "x" + h; if (cache[key] !== undefined) return cache[key];
      try {
        const bmp = await createImageBitmap(await (await fetch(await HK.url(id))).blob());
        const cw = Math.round(w * 3), ch = Math.round(h * 3);
        // preenche o quadro cortando as laterais; nunca corta cabeça e pés (no máximo 6% da altura)
        let sc = Math.max(cw / bmp.width, ch / bmp.height);
        if ((bmp.height * sc - ch) / (bmp.height * sc) > 0.06) sc = ch / bmp.height * 1.06;
        const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch;
        const cx = cv.getContext("2d"); cx.fillStyle = "#e9edf2"; cx.fillRect(0, 0, cw, ch);
        cx.drawImage(bmp, (cw - bmp.width * sc) / 2, (ch - bmp.height * sc) / 2, bmp.width * sc, bmp.height * sc);
        const blob = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.86));
        cache[key] = await pdf.embedJpg(new Uint8Array(await blob.arrayBuffer()));
      } catch (_) { cache[key] = await img(id); }
      return cache[key];
    };
    const foto = async (pg, id, x, y, w, h, tag, destaque) => {
      const im = await cover(id, w, h);
      if (!im) { pg.drawRectangle({ x, y, width: w, height: h, color: C.soft }); T(pg, "sem foto", x + w / 2, y + h / 2, { s: 8, c: C.mut, al: "c" }); }
      else { const sc = Math.min(w / im.width, h / im.height); pg.drawImage(im, { x: x + (w - im.width * sc) / 2, y: y + (h - im.height * sc) / 2, width: im.width * sc, height: im.height * sc }); }
      if (tag) { const tw = B.widthOfTextAtSize(PDFTXT(tag), 8.5) + 12; pg.drawRectangle({ x: x + 6, y: y + 6, width: tw, height: 15, color: destaque ? C.blue : C.dark, opacity: 0.9 }); T(pg, tag, x + 12, y + 10.5, { s: 8.5, b: 1, c: C.white }); }
    };
    const comp = opt.comp;
    const gap = 4, cellW = (W - 2 * M - gap) / 2, cellH = 318;
    let i = 0;
    while (i < poses.length) {
      pg = novaPagina(comp ? "Comparação de fotos" : "Fotos da avaliação"); y = H - 90;
      if (comp) {
        for (let r = 0; r < 2 && i < poses.length; r++, i++) {
          const [k, l] = poses[i];
          y = secao(pg, l, y);
          await foto(pg, comp.fotos?.[k], M, y - cellH - 2, cellW, cellH, "Antes · " + fData(comp.data));
          await foto(pg, ult.fotos[k], M + cellW + gap, y - cellH - 2, cellW, cellH, "Agora · " + fData(ult.data), true);
          y -= cellH + 22;
        }
      } else {
        for (let r = 0; r < 4 && i < poses.length; r++, i++) {
          const [k, l] = poses[i]; const cx = M + (r % 2) * (cellW + gap), cy = y - Math.floor(r / 2) * (cellH + 14);
          await foto(pg, ult.fotos[k], cx, cy - cellH, cellW, cellH, l);
        }
      }
    }
  }

  /* rodapé */
  pages.forEach((p, i) => {
    p.drawLine({ start: { x: M, y: 30 }, end: { x: W - M, y: 30 }, thickness: .5, color: C.line });
    T(p, profNm + " · " + a.nome, M, 18, { s: 7.5, c: C.mut, max: 380 });
    const protos = [...new Set(cs.map(v => v.c.proto).filter(Boolean))].map(k => PROTOS[k].nome);
    T(p, (protos.join(" / ") || "Dobras cutâneas") + " · Siri   |   " + (i + 1) + "/" + pages.length, W - M, 18, { s: 7.5, c: C.mut, al: "r" });
  });
  return await pdf.save();
}

/* ---------- relatório PDF · estilo moderno (escuro) ---------- */
async function gerarPDFModerno(a, avs, opt) {
  const { PDFDocument, StandardFonts, rgb } = PDFLib;
  const pdf = await PDFDocument.create();
  pdf.setTitle(PDFTXT("Avaliação Física - " + a.nome));
  const F = await pdf.embedFont(StandardFonts.Helvetica), B = await pdf.embedFont(StandardFonts.HelveticaBold);
  const hx = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
  const col = h => rgb(...hx(h));
  const mix = (h1, h2, t) => { const p = hx(h1), q = hx(h2); return rgb(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t); };
  const prof = S.config.prof[a.resp] || S.config.prof.leo;
  const AC = /^#[0-9a-f]{6}$/i.test(prof.destaque || "") ? prof.destaque : "#1580dc";
  const AC2 = /^#[0-9a-f]{6}$/i.test(prof.destaque2 || "") ? prof.destaque2 : (AC.toLowerCase() === "#b8945a" ? "#f3dcae" : "#6fd0ff");
  const C = { bg: col("#05070b"), card: col("#0d1219"), card2: col("#141b25"), line: col("#1f2a38"), tx: col("#eef2f7"), mut: col("#8a96a8"), dim: col("#5d6878"),
    ac: col(AC), ac2: col(AC2), ok: col("#34d399"), bad: col("#f87171"), fat: col("#fb7185"), lean: col(AC), white: rgb(1, 1, 1) };
  const W = 595.28, H = 841.89, M = 36;
  const profNm = PDFTXT(prof.nome || profNome(a.resp));
  let logo = null;
  try {
    let bytes = null;
    if (LOGOS[prof.logo]) bytes = Uint8Array.from(atob(LOGOS[prof.logo]), c => c.charCodeAt(0));
    else if (prof.logo) bytes = new Uint8Array(await (await fetch("/_blob/" + prof.logo)).arrayBuffer());
    if (bytes) logo = bytes[0] === 0x89 ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
  } catch (_) { logo = null; }

  const cs = avs.map(v => ({ ...v, c: calc(v) }));
  const ult = cs[cs.length - 1], ant = cs[cs.length - 2], pri = cs[0];
  const pages = [];

  /* helpers */
  const T = (pg, s, x, y, o = {}) => {
    const f = o.b ? B : F, sz = o.s || 10; s = PDFTXT(s);
    if (o.sp) s = s.split("").join(String.fromCharCode(0x2009)).replace(/ /g, " ");
    let w = f.widthOfTextAtSize(s, sz);
    if (o.max && w > o.max) { while (s.length > 1 && f.widthOfTextAtSize(s + "…", sz) > o.max) s = s.slice(0, -1); s += "…"; w = f.widthOfTextAtSize(s, sz); }
    const xx = o.al === "r" ? x - w : o.al === "c" ? x - w / 2 : x;
    pg.drawText(s, { x: xx, y, size: sz, font: f, color: o.c || C.tx, opacity: o.op ?? 1 });
    return w;
  };
  const TW = (s, sz, b) => (b ? B : F).widthOfTextAtSize(PDFTXT(s), sz);
  const rr = (pg, x, y, w, h, r, o = {}) => {
    r = Math.min(r, w / 2, h / 2);
    const p = `M ${r} 0 H ${w - r} A ${r} ${r} 0 0 1 ${w} ${r} V ${h - r} A ${r} ${r} 0 0 1 ${w - r} ${h} H ${r} A ${r} ${r} 0 0 1 0 ${h - r} V ${r} A ${r} ${r} 0 0 1 ${r} 0 Z`;
    pg.drawSvgPath(p, { x, y: y + h, color: o.fill, opacity: o.op ?? 1, borderColor: o.stroke, borderWidth: o.sw || 0, borderOpacity: o.sop ?? 1 });
  };
  const card = (pg, x, y, w, h, o = {}) => rr(pg, x, y, w, h, o.r ?? 12, { fill: o.fill || C.card, stroke: C.line, sw: 0.7 });
  const grad = (pg, x, y, w, h, c1, c2, n = 60) => { for (let i = 0; i < n; i++) pg.drawRectangle({ x: x + w * i / n, y, width: w / n + 0.4, height: h, color: mix(c1, c2, i / (n - 1)) }); };
  const pill = (pg, x, y, txt, cor, al = "l") => {
    const s = 7.5, w = TW(txt, s, 1) + 12; const xx = al === "r" ? x - w : x;
    rr(pg, xx, y - 4, w, 14, 7, { fill: cor, op: 0.18 });
    T(pg, txt, xx + 6, y, { s, b: 1, c: cor });
    return w;
  };
  const deltaTxt = (cu, ref, d, u) => { if (cu == null || ref == null) return null; const x = cu - ref; if (Math.abs(x) < Math.pow(10, -d) / 2) return "= " + fmt(0, d) + u; return (x > 0 ? "+" : "-") + fmt(Math.abs(x), d) + u; };
  const deltaCor = (cu, ref, cai) => { if (cu == null || ref == null || cai == null) return C.mut; const x = cu - ref; if (Math.abs(x) < 1e-9) return C.mut; return (cai ? x < 0 : x > 0) ? C.ok : C.bad; };

  const novaPagina = (titulo, sub) => {
    const pg = pdf.addPage([W, H]); pages.push(pg);
    pg.drawRectangle({ x: 0, y: 0, width: W, height: H, color: C.bg });
    // brilho sutil no canto
    for (let i = 0; i < 14; i++) pg.drawCircle({ x: W - 40, y: H - 30, size: 260 - i * 17, color: C.ac, opacity: 0.012 });
    if (titulo) {
      if (logo) { const lh = 26, lw = logo.width * lh / logo.height; pg.drawImage(logo, { x: M, y: H - 52, width: lw, height: lh }); }
      T(pg, titulo.toUpperCase(), W - M, H - 38, { s: 9, b: 1, c: C.ac2, al: "r" });
      if (sub) T(pg, sub, W - M, H - 50, { s: 8, c: C.mut, al: "r" });
      grad(pg, M, H - 64, W - 2 * M, 1.2, AC, AC2);
    }
    return pg;
  };
  const secao = (pg, s, x, y) => { pg.drawCircle({ x: x + 3, y: y + 3, size: 3, color: C.ac }); T(pg, s.toUpperCase(), x + 12, y, { s: 8.5, b: 1, c: C.mut }); };

  /* gráfico em card escuro, com área preenchida */
  const grafico = (pg, x, y, w, h, titulo, series, labels, dec = 1, unid = "") => {
    card(pg, x, y, w, h);
    T(pg, titulo, x + 14, y + h - 22, { s: 10, b: 1 });
    let lx = x + w - 14;
    series.slice().reverse().forEach(s => { const tw = T(pg, s.label, lx, y + h - 22, { s: 7.5, c: C.mut, al: "r" }); lx -= tw + 5; rr(pg, lx - 8, y + h - 22, 8, 7, 2, { fill: s.color }); lx -= 18; });
    const all = series.flatMap(s => s.vals.filter(v => v != null));
    const px = x + 40, py = y + 26, pw = w - 58, ph = h - 64;
    if (all.length < 2) { T(pg, "Disponível a partir da 2ª avaliação", x + w / 2, y + h / 2 - 8, { s: 8.5, c: C.mut, al: "c" }); return; }
    let mn = Math.min(...all), mx = Math.max(...all); const pad = (mx - mn) * 0.2 || 1; mn -= pad; mx += pad;
    const n = labels.length, X = i => px + (n === 1 ? pw / 2 : i * pw / (n - 1)), Y = v => py + (v - mn) * ph / (mx - mn);
    for (let i = 0; i <= 3; i++) { const v = mn + (mx - mn) * i / 3, yy = Y(v); pg.drawLine({ start: { x: px, y: yy }, end: { x: px + pw, y: yy }, thickness: .4, color: C.line, dashArray: [2, 3] }); T(pg, fmt(v, dec > 0 ? 1 : 0), px - 6, yy - 2.5, { s: 6.5, c: C.dim, al: "r" }); }
    const step = Math.ceil(n / 7);
    labels.forEach((l, i) => { if ((i % step === 0 && n - 1 - i >= Math.ceil(step / 2)) || i === n - 1) T(pg, l, X(i), y + 10, { s: 6.5, c: C.dim, al: "c" }); });
    series.forEach((s, si) => {
      const pts = s.vals.map((v, i) => v == null ? null : { x: X(i), y: Y(v), v }).filter(Boolean);
      if (pts.length < 1) return;
      if (series.length === 1 && pts.length > 1) {
        // área: faixas verticais com opacidade
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1], p1 = pts[i];
          const path = `M ${p0.x - x} ${y + h - p0.y} L ${p1.x - x} ${y + h - p1.y} L ${p1.x - x} ${y + h - py} L ${p0.x - x} ${y + h - py} Z`;
          pg.drawSvgPath(path, { x, y: y + h, color: s.color, opacity: 0.13 });
        }
      }
      for (let i = 1; i < pts.length; i++) {
        pg.drawLine({ start: pts[i - 1], end: pts[i], thickness: 5, color: s.color, opacity: 0.12 });
        pg.drawLine({ start: pts[i - 1], end: pts[i], thickness: 1.8, color: s.color });
      }
      pts.forEach((p, i) => { const last = i === pts.length - 1; if (last) pg.drawCircle({ x: p.x, y: p.y, size: 6, color: s.color, opacity: 0.25 }); pg.drawCircle({ x: p.x, y: p.y, size: last ? 3.2 : 2, color: last ? C.white : s.color, borderColor: s.color, borderWidth: last ? 1.6 : 0 }); });
      const l = pts[pts.length - 1];
      const lt = fmt(l.v, dec) + unid, ltw = TW(lt, 8, 1) + 10;
      const lxx = Math.min(l.x - ltw / 2, x + w - 10 - ltw);
      rr(pg, lxx, l.y + 8, ltw, 13, 6, { fill: s.color });
      T(pg, lt, lxx + 5, l.y + 11.5, { s: 8, b: 1, c: C.bg });
    });
  };

  /* ---- textos explicativos (botões ?) ---- */
    const wrap = (txt, sz, maxW, bold) => {
      const out = []; let line = "";
      for (const w of PDFTXT(txt).split(/\s+/)) { const t = line ? line + " " + w : w; if (TW(t, sz, bold) > maxW && line) { out.push(line); line = w; } else line = t; }
      if (line) out.push(line); return out;
    };
    const sg = (x, d, u) => (x > 0 ? "+" : x < 0 ? "-" : "") + fmt(Math.abs(x), d) + u;
    const itens = [];
    if (opt.msg) itens.push(["Recado do seu personal", opt.msg, C.ac, "recado"]);
    const pgU = ult.c.pg;
    if (pgU != null) {
      let t = `Hoje ${fmt(pgU, 2)}% do seu peso é gordura: de cada 10 kg do seu corpo, cerca de ${fmt(pgU / 10, 1)} kg são gordura (${fmt(ult.c.kgG, 1)} kg no total).`;
      let cor = C.ac;
      if (ant && ant.c.pg != null) {
        const d = pgU - ant.c.pg;
        if (Math.abs(d) < 0.05) t += ` Em relação à avaliação anterior (${fData(ant.data)}), ficou praticamente igual.`;
        else {
          t += ` Desde a avaliação anterior (${fData(ant.data)}), ${d < 0 ? "caiu" : "subiu"} de ${fmt(ant.c.pg, 2)}% para ${fmt(pgU, 2)}%: ${fmt(Math.abs(d), 2)} ${Math.abs(d) >= 2 ? "pontos percentuais" : "ponto percentual"} a ${d < 0 ? "menos" : "mais"}.`;
          t += ` "Ponto percentual" (pts) é a diferença direta entre dois percentuais, e não uma porcentagem do valor anterior.`;
          cor = d < 0 ? C.ok : C.bad;
        }
      }
      itens.push(["Percentual de gordura", t, cor, "pg"]);
    }
    if (ant && ult.c.kgG != null && ant.c.kgG != null) {
      const dP = num(ult.peso) - num(ant.peso), dG = ult.c.kgG - ant.c.kgG, dM = ult.c.kgM - ant.c.kgM;
      let t = Math.abs(dP) < 0.3 ? `Seu peso ficou praticamente igual (${fmt(num(ant.peso))} kg para ${fmt(num(ult.peso))} kg), mas a composição do corpo mudou.`
        : `Você ${dP < 0 ? "perdeu" : "ganhou"} ${fmt(Math.abs(dP))} kg (${fmt(num(ant.peso))} kg para ${fmt(num(ult.peso))} kg).`;
      t += ` Dessa diferença: gordura ${sg(dG, 1, " kg")} e massa magra ${sg(dM, 1, " kg")}.`;
      if (dG < 0 && dM >= 0) t += " É o melhor cenário: menos gordura sem perder massa magra.";
      else if (dG < 0 && dM < 0 && Math.abs(dM) > Math.abs(dG)) t += " A maior parte da perda veio da massa magra; o ideal é que a gordura seja a principal a diminuir.";
      t += " Massa magra é tudo o que não é gordura: músculos, ossos, órgãos e água.";
      itens.push(["O que mudou no seu peso", t, dG < 0 ? C.ok : dG > 0 ? C.bad : C.mut, "peso"]);
    } else if (ult.c.kgM != null) {
      itens.push(["Peso, massa magra e massa gorda", `Hoje você pesa ${fmt(num(ult.peso))} kg: ${fmt(ult.c.kgM, 1)} kg de massa magra e ${fmt(ult.c.kgG, 1)} kg de gordura. Massa magra é tudo o que não é gordura: músculos, ossos, órgãos e água. A partir da próxima avaliação, aqui aparece quanto de cada um mudou.`, C.mut, "peso"]);
    }
    if (ant) {
      const nomes = { ombro: "ombro", peitoral: "peitoral", cintura: "cintura", quadril: "quadril", abd: "abdômen", coxaD: "coxa D", coxaE: "coxa E", bracoD: "braço D", bracoE: "braço E", pantD: "panturrilha D", pantE: "panturrilha E" };
      const menos = [], mais = [];
      Object.entries(nomes).forEach(([k, l]) => { const u = num(ult.perim?.[k]), p0 = num(ant.perim?.[k]); if (u == null || p0 == null) return; const d = u - p0; if (Math.abs(d) >= 0.5) (d < 0 ? menos : mais).push(`${l} (${sg(d, 1, " cm").replace(",0 ", " ")})`); });
      let t = !menos.length && !mais.length ? "Suas medidas ficaram praticamente iguais em relação à avaliação anterior." : "";
      if (menos.length) t += `Diminuíram: ${menos.join(", ")}. `;
      if (mais.length) t += `Aumentaram: ${mais.join(", ")}. `;
      t += "Cintura e abdômen costumam acompanhar a perda de gordura; braços, coxas e ombros podem aumentar com o ganho muscular.";
      itens.push(["Suas medidas (perímetros)", t.trim(), C.ac2, "medidas"]);
    }
    if (cs.length > 2 && pri.c.kgG != null) {
      const dias = Math.round((new Date(ult.data) - new Date(pri.data)) / 864e5);
      const tempo = dias >= 60 ? Math.round(dias / 30.4) + " meses" : dias + " dias";
      itens.push(["Desde o início", `Em ${tempo} de acompanhamento (desde ${fData(pri.data)}): peso ${sg(num(ult.peso) - num(pri.peso), 1, " kg")}, gordura ${sg(ult.c.kgG - pri.c.kgG, 1, " kg")}, massa magra ${sg(ult.c.kgM - pri.c.kgM, 1, " kg")} e percentual de gordura ${sg(ult.c.pg - pri.c.pg, 2, " pontos")}.`, ult.c.kgG < pri.c.kgG ? C.ok : C.mut, "inicio"]);
    }
    if (ult.c.dens != null) itens.push(["Densidade corporal", `${fmt(ult.c.dens, 4)} g/mL (gramas por mililitro, o mesmo que gramas por centímetro cúbico). É a densidade estimada do seu corpo, calculada a partir das dobras cutâneas pelo protocolo ${ult.c.proto ? PROTOS[ult.c.proto].nome : "de dobras"}. Como a gordura é menos densa que músculos e ossos, quanto maior a densidade, menor a proporção de gordura. É a partir dela que o percentual de gordura é calculado (equação de Siri). A soma das dobras é o total, em milímetros, das dobras medidas no protocolo.`, C.mut, "dens"]);
    if (ult.c.imc != null) itens.push(["IMC e relação cintura/quadril", `IMC ${fmt(ult.c.imc, 1)}: relação entre peso e altura (peso dividido pela altura ao quadrado). Ele não diferencia músculo de gordura, por isso o percentual de gordura é a referência mais precisa.${ult.c.rcq != null ? ` Relação cintura/quadril ${fmt(ult.c.rcq, 2)}: a cintura dividida pelo quadril; mostra onde a gordura tende a se concentrar.` : ""}`, C.mut, "imc"]);
    itens.push(["Como ler as cores", "Verde: mudança a favor do resultado (menos gordura, mais massa magra, cintura menor). Vermelho: ponto de atenção. Cinza: neutro ou sem mudança. O peso aparece em cinza porque subir ou descer pode ser bom, dependendo do seu objetivo.", C.dim, "cores"]);

  const qLinks = [], voltar = [];
  const temTxt = k => itens.some(it => it[3] === k);
  const q = (p, x, y, key) => {
    if (!temTxt(key)) return;
    p.drawCircle({ x, y, size: 5.2, borderColor: C.mut, borderWidth: 0.9 });
    T(p, "?", x, y - 2.6, { s: 7, b: 1, c: C.mut, al: "c" });
    qLinks.push([p, x - 8, y - 8, 16, 16, key]);
  };
  /* ================= página 1: visão geral ================= */
  let pg = novaPagina(null), y;
  if (logo) { const lh = 58, lw = logo.width * lh / logo.height; pg.drawImage(logo, { x: M, y: H - 78, width: lw, height: lh }); }
  T(pg, "RELATÓRIO DE AVALIAÇÃO FÍSICA", W - M, H - 40, { s: 8.5, b: 1, c: C.ac2, al: "r" });
  T(pg, profNm, W - M, H - 53, { s: 8, c: C.mut, al: "r" });
  y = H - 126;
  T(pg, a.nome, M, y, { s: 28, b: 1, max: W - 2 * M });
  const sx = (ult.sexo || a.sexo) === "M" ? "Masculino" : "Feminino";
  T(pg, `${sx}  ·  ${ult.idade ?? a.idade ?? "-"} anos  ·  ${ult.altura ?? a.altura ?? "-"} cm  ·  Avaliação de ${fData(ult.data)}`, M, y - 20, { s: 9.5, c: C.mut });
  grad(pg, M, y - 34, 120, 2.5, AC, AC2);
  const obj = a.anamnese?.objetivo?.v; const objTxt = Array.isArray(obj) ? obj.join(" · ") : (obj || "");
  let px0 = M + 132;
  if (objTxt) px0 += pill(pg, px0, y - 37, "Objetivo: " + objTxt, C.ac2) + 6;
  pill(pg, px0, y - 37, cs.length + (cs.length === 1 ? " avaliação" : " avaliações") + (cs.length > 1 ? " desde " + fData(pri.data) : ""), C.mut);

  /* bloco principal: anel de % gordura + cards */
  y = H - 400;
  const bw = 228, bh = 230;
  card(pg, M, y, bw, bh, { fill: C.card });
  secao(pg, "% de gordura", M + 16, y + bh - 24); q(pg, M + 38 + TW("% DE GORDURA", 8.5, 1), y + bh - 21, "pg");
  const cx = M + bw / 2, cy = y + bh / 2 - 6, R = 66;
  pg.drawCircle({ x: cx, y: cy, size: R, borderColor: C.card2, borderWidth: 14 });
  const pgv = ult.c.pg;
  if (pgv != null) {
    const frac = Math.max(0.002, Math.min(0.998, pgv / 50));
    const N = 48, tot = frac * 2 * Math.PI;
    for (let i = 0; i < N; i++) {
      const t0 = tot * i / N, t1 = Math.min(tot, tot * (i + 1) / N + 0.01);
      const P = t => `${(R * Math.sin(t)).toFixed(2)} ${(-R * Math.cos(t)).toFixed(2)}`;
      pg.drawSvgPath(`M ${P(t0)} A ${R} ${R} 0 0 1 ${P(t1)}`, { x: cx, y: cy, borderColor: mix(AC, AC2, i / (N - 1)), borderWidth: 14 });
    }
    const te = tot; pg.drawCircle({ x: cx + R * Math.sin(te), y: cy + R * Math.cos(te), size: 7, color: mix(AC, AC2, 1) });
    pg.drawCircle({ x: cx, y: cy + R, size: 7, color: C.ac });
  }
  T(pg, fmt(pgv, 2) + "%", cx, cy - 4, { s: 26, b: 1, al: "c" });
  T(pg, "gordura corporal", cx, cy - 20, { s: 8, c: C.mut, al: "c" });
  const dA = deltaTxt(pgv, ant?.c.pg, 2, " pts"), dP = cs.length > 2 ? deltaTxt(pgv, pri.c.pg, 2, " pts") : null;
  let pyy = y + 16;
  if (dA || dP) {
    const parts = [];
    if (dA) parts.push([dA + " vs anterior", deltaCor(pgv, ant?.c.pg, true)]);
    if (dP) parts.push([dP + " vs início", deltaCor(pgv, pri.c.pg, true)]);
    const tot = parts.reduce((s, [t]) => s + TW(t, 7.5, 1) + 12, 0) + (parts.length - 1) * 6;
    let xx = cx - tot / 2; parts.forEach(([t, c]) => { xx += pill(pg, xx, pyy, t, c) + 6; });
  }

  const kx = M + bw + 12, kw = W - M - kx, kh = (bh - 16) / 3;
  const kpis = [
    ["Peso", num(ult.peso), ant && num(ant.peso), num(pri.peso), 1, " kg", null],
    ["Massa magra", ult.c.kgM, ant?.c.kgM, pri.c.kgM, 2, " kg", false],
    ["Massa gorda", ult.c.kgG, ant?.c.kgG, pri.c.kgG, 2, " kg", true]
  ];
  kpis.forEach(([k, cu, ca, cp, d, u, cai], i) => {
    const yy = y + bh - (i + 1) * kh - i * 8;
    card(pg, kx, yy, kw, kh, { r: 10 });
    rr(pg, kx, yy + 10, 3, kh - 20, 1.5, { fill: i === 2 ? C.fat : i === 1 ? C.lean : C.ac2 });
    T(pg, k.toUpperCase(), kx + 16, yy + kh - 18, { s: 7.5, b: 1, c: C.mut }); q(pg, kx + 26 + TW(k.toUpperCase(), 7.5, 1), yy + kh - 15.5, "peso");
    T(pg, fmt(cu, d), kx + 16, yy + 14, { s: 22, b: 1 });
    T(pg, u.trim(), kx + 20 + TW(fmt(cu, d), 22, 1), yy + 14, { s: 10, c: C.mut });
    let rx = kx + kw - 12;
    if (cs.length > 2) { const t = deltaTxt(cu, cp, d, u); if (t) rx -= pill(pg, rx, yy + kh / 2 - 12, t + " início", deltaCor(cu, cp, cai), "r") + 0; }
    if (ant) { const t = deltaTxt(cu, ca, d, u); if (t) pill(pg, kx + kw - 12, yy + kh / 2 + 4, t + " anterior", deltaCor(cu, ca, cai), "r"); }
  });

  /* barra de composição */
  y -= 70;
  card(pg, M, y, W - 2 * M, 58);
  secao(pg, "Composição corporal", M + 16, y + 38); q(pg, M + 38 + TW("COMPOSIÇÃO CORPORAL", 8.5, 1), y + 41, "peso");
  if (ult.c.kgM != null) {
    const bx = M + 16, bwid = W - 2 * M - 32, by = y + 12, bhh = 12;
    const fm = ult.c.kgM / num(ult.peso);
    rr(pg, bx, by, bwid, bhh, 6, { fill: C.fat });
    rr(pg, bx, by, Math.max(12, bwid * fm), bhh, 6, { fill: C.lean });
    T(pg, "Massa magra " + fmt(ult.c.kgM, 1) + " kg (" + fmt(fm * 100, 1) + "%)", bx + 200, y + 38, { s: 8, b: 1, c: C.lean });
    T(pg, "Massa gorda " + fmt(ult.c.kgG, 1) + " kg (" + fmt(100 - fm * 100, 1) + "%)", W - M - 16, y + 38, { s: 8, b: 1, c: C.fat, al: "r" });
  }

  /* chips de métricas */
  y -= 62;
  const chips = [["Soma das dobras", fmtN(ult.c.soma) + " mm"], ["Protocolo", ult.c.proto ? PROTOS[ult.c.proto].nome.replace(" dobras", "") : "-"], ["Densidade corporal", fmt(ult.c.dens, 4) + " g/mL"], ["IMC", fmt(ult.c.imc, 1)], ["Cintura/quadril", fmt(ult.c.rcq, 2)]];
  const chw = (W - 2 * M - 4 * 8) / 5;
  chips.forEach(([k, v], i) => { const x = M + i * (chw + 8); card(pg, x, y, chw, 50, { r: 10, fill: C.card2 }); T(pg, k.toUpperCase(), x + 9, y + 32, { s: 6.1, b: 1, c: C.mut, max: chw - 22 }); T(pg, v, x + 9, y + 12, { s: 13, b: 1, max: chw - 16 }); q(pg, x + chw - 9, y + 35, i < 3 ? "dens" : "imc"); });

  /* jornada desde o início */
  if (cs.length > 1) {
    y -= 128;
    card(pg, M, y, W - 2 * M, 116);
    grad(pg, M + 1, y + 115, W - 2 * M - 2, 1, AC, AC2);
    secao(pg, "Sua evolução desde " + fData(pri.data), M + 16, y + 92); q(pg, M + 38 + TW(("Sua evolução desde " + fData(pri.data)).toUpperCase(), 8.5, 1), y + 95, "inicio");
    const dias = Math.round((new Date(ult.data) - new Date(pri.data)) / 864e5);
    T(pg, (dias >= 60 ? Math.round(dias / 30.4) + " meses" : dias + " dias") + " de acompanhamento", W - M - 16, y + 92, { s: 8, c: C.mut, al: "r" });
    const jor = [["Peso", num(ult.peso), num(pri.peso), 1, " kg", null], ["% gordura", ult.c.pg, pri.c.pg, 2, " pts", true], ["Massa gorda", ult.c.kgG, pri.c.kgG, 1, " kg", true], ["Massa magra", ult.c.kgM, pri.c.kgM, 1, " kg", false], ["Cintura", num(ult.perim?.cintura), num(pri.perim?.cintura), 1, " cm", true]];
    const jw = (W - 2 * M - 32) / 5;
    jor.forEach(([k, cu, cp, d, u, cai], i) => {
      const x = M + 16 + i * jw;
      if (i) pg.drawLine({ start: { x: x - 6, y: y + 18 }, end: { x: x - 6, y: y + 72 }, thickness: .5, color: C.line });
      T(pg, k, x, y + 66, { s: 8, c: C.mut });
      const t = cu != null && cp != null ? (cu - cp > 0 ? "+" : cu - cp < 0 ? "-" : "") + fmt(Math.abs(cu - cp), d) : "-";
      T(pg, t, x, y + 38, { s: 19, b: 1, c: deltaCor(cu, cp, cai) === C.mut ? C.tx : deltaCor(cu, cp, cai) });
      T(pg, u.trim(), x, y + 24, { s: 8, c: C.mut });
    });
    T(pg, "pts = pontos percentuais.  Toque no ? ao lado de cada número para ver o que ele significa.", W - M - 16, y + 8, { s: 7, c: C.dim, al: "r" });
  }
  if (ult.obs) { y -= 52; card(pg, M, y, W - 2 * M, 42, { fill: C.card2 }); T(pg, "OBSERVAÇÕES", M + 14, y + 26, { s: 7, b: 1, c: C.mut }); T(pg, ult.obs, M + 14, y + 12, { s: 9, max: W - 2 * M - 28 }); }

  const p1 = pages[0], destinos = {};
  /* ================= página 2: gráficos ================= */
  pg = novaPagina("Evolução", a.nome); destinos.evolucao = pg;
  const labs = cs.map(v => fDataC(v.data));
  const gw = (W - 2 * M - 12) / 2, gh = 208;
  y = H - 86 - gh;
  grafico(pg, M, y, gw, gh, "% de gordura", [{ label: "% gordura", color: C.ac, vals: cs.map(v => v.c.pg) }], labs, 2, "%");
  grafico(pg, M + gw + 12, y, gw, gh, "Peso (kg)", [{ label: "Peso", color: C.ac2, vals: cs.map(v => num(v.peso)) }], labs, 1);
  y -= gh + 12;
  grafico(pg, M, y, gw, gh, "Massa magra x gorda (kg)", [{ label: "Magra", color: C.lean, vals: cs.map(v => v.c.kgM) }, { label: "Gorda", color: C.fat, vals: cs.map(v => v.c.kgG) }], labs, 1);
  grafico(pg, M + gw + 12, y, gw, gh, "Cintura e abdômen (cm)", [{ label: "Cintura", color: C.ac2, vals: cs.map(v => num(v.perim?.cintura)) }, { label: "Abdômen", color: C.mut, vals: cs.map(v => num(v.perim?.abd)) }], labs, 0);
  y -= gh + 12;
  grafico(pg, M, y, W - 2 * M, gh - 20, "Soma das dobras (mm)", [{ label: "Soma", color: C.ac, vals: cs.map(v => v.c.soma) }], labs, 0);

  /* ================= página 3: medidas atuais ================= */
  pg = novaPagina("Medidas", "Avaliação de " + fData(ult.data)); destinos.medidas = pg;
  const tabela = (titulo, linhas, x, y0, w) => {
    const hdr = ["Inicial", "Anterior", "Atual", "Variação"];
    const lw = w * 0.34, cw2 = (w - lw - 16) / 4, rh = 22;
    const h = 44 + rh * linhas.length;
    card(pg, x, y0 - h, w, h);
    secao(pg, titulo, x + 14, y0 - 22);
    hdr.forEach((t, i) => T(pg, t.toUpperCase(), x + lw + cw2 * i + cw2 / 2, y0 - 38, { s: 6.5, b: 1, c: C.dim, al: "c" }));
    linhas.forEach(([l, f, cai], r) => {
      const yy = y0 - 44 - rh * (r + 1) + 7;
      if (r % 2 === 0) rr(pg, x + 6, yy - 7, w - 12, rh, 6, { fill: C.card2 });
      T(pg, l, x + 16, yy, { s: 9 });
      const vI = f(pri), vA = ant ? f(ant) : null, vU = f(ult);
      T(pg, cs.length > 1 ? fmtN(vI) : "-", x + lw + cw2 * 0.5, yy, { s: 9, c: C.mut, al: "c" });
      T(pg, vA != null ? fmtN(vA) : "-", x + lw + cw2 * 1.5, yy, { s: 9, c: C.mut, al: "c" });
      T(pg, fmtN(vU), x + lw + cw2 * 2.5, yy, { s: 9.5, b: 1, al: "c" });
      if (vU != null && vA != null) { const dd = vU - vA; const t = Math.abs(dd) < 0.05 ? "=" : (dd > 0 ? "+" : "-") + fmtN(Math.round(Math.abs(dd) * 10) / 10); T(pg, t, x + lw + cw2 * 3.5, yy, { s: 9, b: 1, c: Math.abs(dd) < 0.05 || cai == null ? C.mut : ((cai ? dd < 0 : dd > 0) ? C.ok : C.bad), al: "c" }); }
      else T(pg, "-", x + lw + cw2 * 3.5, yy, { s: 9, c: C.dim, al: "c" });
    });
    return y0 - h - 12;
  };
  const per = [];
  perimDe((ult.sexo || a.sexo) === "M" ? "M" : "F").forEach(([k, l, bi]) => { if (bi) { per.push([l + " D", v => num(v.perim?.[k + "D"]), null]); per.push([l + " E", v => num(v.perim?.[k + "E"]), null]); } else per.push([l, v => num(v.perim?.[k]), ["cintura", "abd"].includes(k) ? true : null]); });
  const protoU = ult.c.proto || "p7"; const dobKeys = PROTOS[protoU][(ult.sexo || a.sexo) === "M" ? "M" : "F"];
  const dob = DOBRAS.filter(([k]) => dobKeys.includes(k)).map(([k, l]) => [l, v => num(v.dobras?.[k]), true]);
  dob.push(["Soma", v => v.c.soma, true]);
  y = H - 82;
  y = tabela("Perímetros (cm)", per, M, y, W - 2 * M);
  y = tabela("Dobras cutâneas (mm)", dob, M, y, W - 2 * M);
  T(pg, "Variação = atual menos anterior.  Verde: a favor do resultado  ·  Vermelho: atenção  ·  Cinza: neutro (perímetros de membros variam com músculo e gordura).", M + 4, y - 2, { s: 7.5, c: C.mut, max: W - 2 * M - 8 });

  /* ================= histórico ================= */
  const POR = 6;
  const blocos = []; for (let i = 0; i < cs.length; i += POR) blocos.push(cs.slice(i, i + POR));
  const linhasH = [["% gordura", v => fmt(v.c.pg, 2) + "%", 1], ["Peso", v => fmt(num(v.peso)) + " kg", 1], ["Massa magra", v => fmt(v.c.kgM, 1) + " kg"], ["Massa gorda", v => fmt(v.c.kgG, 1) + " kg"], ["Soma dobras", v => fmtN(v.c.soma) + " mm"], ["Cintura", v => v.perim?.cintura != null ? fmtN(num(v.perim.cintura)) + " cm" : "-"], ["Protocolo", v => v.c.proto ? PROTOS[v.c.proto].nome.replace(" dobras", "").replace("Pollock", "Pollock") : "-"]];
  pg = novaPagina("Histórico", cs.length + " avaliações"); y = H - 82; destinos.historico = pg;
  for (const bl of blocos) {
    const lw = 100, cw3 = (W - 2 * M - lw - 16) / POR, rh = 20, h = 46 + rh * linhasH.length;
    if (y - h < 50) { pg = novaPagina("Histórico", cs.length + " avaliações"); y = H - 82; }
    card(pg, M, y - h, W - 2 * M, h);
    bl.forEach((v, j) => { const xx = M + lw + cw3 * j; if (v === ult) rr(pg, xx + 2, y - h + 6, cw3 - 4, h - 12, 8, { fill: C.ac, op: 0.12 }); T(pg, fData(v.data), xx + cw3 / 2, y - 22, { s: 8, b: 1, c: v === ult ? C.ac2 : C.mut, al: "c" }); });
    linhasH.forEach(([l, f, dest], r) => {
      const yy = y - 44 - rh * r;
      pg.drawLine({ start: { x: M + 12, y: yy + 14 }, end: { x: W - M - 12, y: yy + 14 }, thickness: .4, color: C.line });
      T(pg, l, M + 14, yy, { s: 8.5, c: C.mut });
      bl.forEach((v, j) => T(pg, f(v), M + lw + cw3 * j + cw3 / 2, yy, { s: 8.5, b: dest || v === ult ? 1 : 0, c: v === ult ? C.tx : (dest ? C.tx : C.mut), al: "c", max: cw3 - 4 }));
    });
    y -= h + 12;
  }

  /* ================= fotos ================= */
  if (opt.fotos && ult.fotos && Object.keys(ult.fotos).length) {
    const sx2 = ult.sexo || a.sexo; const poses = POSES[sx2].filter(([k]) => ult.fotos[k]);
    const cache = {};
    const cover = async (id, w, h) => {
      if (!id) return null; const key = id + "|" + w + "x" + h; if (cache[key] !== undefined) return cache[key];
      try {
        const bmp = await createImageBitmap(await (await fetch(await HK.url(id))).blob());
        const cw = Math.round(w * 3), ch = Math.round(h * 3);
        let sc = Math.max(cw / bmp.width, ch / bmp.height);
        if ((bmp.height * sc - ch) / (bmp.height * sc) > 0.06) sc = ch / bmp.height * 1.06;
        const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch;
        const cx2 = cv.getContext("2d"); cx2.fillStyle = "#121821"; cx2.fillRect(0, 0, cw, ch);
        cx2.drawImage(bmp, (cw - bmp.width * sc) / 2, (ch - bmp.height * sc) / 2, bmp.width * sc, bmp.height * sc);
        const blob = await new Promise(r => cv.toBlob(r, "image/jpeg", 0.86));
        cache[key] = await pdf.embedJpg(new Uint8Array(await blob.arrayBuffer()));
      } catch (_) { cache[key] = null; }
      return cache[key];
    };
    const foto = async (pg, id, x, y, w, h, tag, dest) => {
      rr(pg, x - 1, y - 1, w + 2, h + 2, 10, { fill: dest ? C.ac : C.line });
      const im = await cover(id, w, h);
      if (im) pg.drawImage(im, { x, y, width: w, height: h });
      else { pg.drawRectangle({ x, y, width: w, height: h, color: C.card }); T(pg, "sem foto", x + w / 2, y + h / 2, { s: 8, c: C.mut, al: "c" }); }
      if (tag) { const tw = TW(tag, 8, 1) + 14; rr(pg, x + 8, y + 8, tw, 16, 8, { fill: dest ? C.ac : C.bg, op: 0.92 }); T(pg, tag, x + 15, y + 13, { s: 8, b: 1, c: dest ? C.bg : C.tx }); }
    };
    const comp = opt.comp;
    const gap = 6, cellW = (W - 2 * M - gap) / 2, cellH = 320;
    let i = 0;
    while (i < poses.length) {
      pg = novaPagina(comp ? "Antes e depois" : "Fotos", comp ? fData(comp.data) + "  >  " + fData(ult.data) : fData(ult.data)); y = H - 84; if (!destinos.fotos) destinos.fotos = [pg, comp ? "Antes e depois" : "Fotos"];
      if (comp) {
        for (let r = 0; r < 2 && i < poses.length; r++, i++) {
          const [k, l] = poses[i];
          secao(pg, l, M, y - 4); y -= 14;
          await foto(pg, comp.fotos?.[k], M, y - cellH, cellW, cellH, "Antes · " + fData(comp.data));
          await foto(pg, ult.fotos[k], M + cellW + gap, y - cellH, cellW, cellH, "Agora · " + fData(ult.data), true);
          y -= cellH + 20;
        }
      } else {
        for (let r = 0; r < 4 && i < poses.length; r++, i++) {
          const [k, l] = poses[i]; const cx2 = M + (r % 2) * (cellW + gap), cy2 = y - Math.floor(r / 2) * (cellH + 14);
          await foto(pg, ult.fotos[k], cx2, cy2 - cellH, cellW, cellH, l);
        }
      }
    }
  }

  /* ================= página: entenda seus resultados (fim do relatório) ================= */
  const posTxt = {};
  {
    pg = novaPagina("Entenda seus resultados", a.nome); destinos.entenda = pg; y = H - 82;
    const tw = W - 2 * M - 40, lh = 13.2;
    for (const [tit, txt, cor, key] of itens) {
      const linhas = wrap(txt, 9.5, tw, false);
      const h = 34 + linhas.length * lh + 6;
      if (y - h < 40) { pg = novaPagina("Entenda seus resultados", a.nome); y = H - 82; }
      card(pg, M, y - h, W - 2 * M, h);
      rr(pg, M, y - h + 10, 3, h - 20, 1.5, { fill: cor });
      T(pg, tit, M + 20, y - 22, { s: 11, b: 1 });
      linhas.forEach((l, i) => T(pg, l, M + 20, y - 40 - i * lh, { s: 9.5, c: col("#c9d3e0") }));
      if (key) { posTxt[key] = { pg, top: y + 6 }; voltar.push([pg, W - M - 92, y - 28, 80, 16]); T(pg, "< voltar ao resumo", W - M - 14, y - 22, { s: 7.5, b: 1, c: C.ac, al: "r" }); }
      y -= h + 10;
    }
  }

  /* ---- links clicáveis ---- */
  const { PDFString } = PDFLib;
  const addLink = (p, x, y, w, h, alvo) => {
    const dict = { Type: "Annot", Subtype: "Link", Rect: [x, y, x + w, y + h], Border: [0, 0, 0] };
    if (typeof alvo === "string") dict.A = { Type: "Action", S: "URI", URI: PDFString.of(alvo) };
    else if (alvo.pg) dict.Dest = [alvo.pg.ref, "XYZ", null, alvo.top, null];
    else dict.Dest = [alvo.ref, "XYZ", null, null, null];
    p.node.addAnnot(pdf.context.register(pdf.context.obj(dict)));
  };
  {
    const nav = [["Evolução", destinos.evolucao], ["Medidas", destinos.medidas], ["Histórico", destinos.historico]];
    if (destinos.fotos) nav.push([destinos.fotos[1], destinos.fotos[0]]);
    nav.push(["Entenda", destinos.entenda]);
    qLinks.forEach(([p, x, y, w, h, key]) => { if (posTxt[key]) addLink(p, x, y, w, h, posTxt[key]); });
    voltar.forEach(([p, x, y, w, h]) => addLink(p, x, y, w, h, p1));
    const ig = String(prof.instagram || "").trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/.*$/, "");
    let zap = String(prof.whatsapp || "").replace(/\D/g, ""); if (zap && zap.length <= 11) zap = "55" + zap;
    const by = 40, bh2 = 74;
    card(p1, M, by, W - 2 * M, bh2);
    secao(p1, "Neste relatório · toque para ir", M + 16, by + bh2 - 22);
    let x = M + 16; const yb = by + 12;
    nav.forEach(([t, dest]) => {
      const w = TW(t, 8.5, 1) + 26;
      rr(p1, x, yb, w, 20, 10, { fill: C.card2, stroke: C.line, sw: .7 });
      T(p1, t, x + 10, yb + 6.5, { s: 8.5, b: 1 }); T(p1, ">", x + w - 11, yb + 6.5, { s: 8.5, b: 1, c: C.ac });
      addLink(p1, x, yb, w, 20, dest); x += w + 6;
    });
    let xr = W - M - 16;
    const ybC = by + bh2 - 28;
    const contato = [];
    if (zap) contato.push(["WhatsApp", "https://wa.me/" + zap, "wa"]);
    if (ig) contato.push(["@" + ig, "https://instagram.com/" + ig, "ig"]);
    const icone = (tipo, x, y, cor) => {
      // ícone 12x12 com canto inferior esquerdo em (x, y)
      if (tipo === "ig") {
        rr(p1, x, y, 12, 12, 3.6, { stroke: cor, sw: 1.3 });
        p1.drawCircle({ x: x + 6, y: y + 6, size: 2.7, borderColor: cor, borderWidth: 1.3 });
        p1.drawCircle({ x: x + 9.3, y: y + 9.3, size: 0.8, color: cor });
      } else {
        p1.drawCircle({ x: x + 6.3, y: y + 6.3, size: 5.6, borderColor: cor, borderWidth: 1.2 });
        p1.drawSvgPath("M 0 12 L 1.1 8.2 L 3.6 10.9 Z", { x, y: y + 12, color: cor });
        p1.drawSvgPath("M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z", { x: x + 2.7, y: y + 10, scale: 0.3, color: cor });
      }
    };
    contato.forEach(([t, url, tipo]) => {
      const w = TW(t, 8.5, 1) + 34; xr -= w;
      rr(p1, xr, ybC, w, 20, 10, { fill: C.ac });
      icone(tipo, xr + 9, ybC + 4, C.bg);
      T(p1, t, xr + 25, ybC + 6.5, { s: 8.5, b: 1, c: C.bg });
      addLink(p1, xr, ybC, w, 20, url); xr -= 6;
    });
    // nas outras páginas, a logo volta para o resumo
    pages.slice(1).forEach(p => addLink(p, M, H - 56, 120, 34, p1));
  }

  /* rodapé */
  pages.forEach((p, i) => {
    T(p, profNm + "  ·  " + a.nome, M, 18, { s: 7, c: C.dim, max: 360 });
    const t = (i + 1) + " / " + pages.length; T(p, t, W - M, 18, { s: 7, b: 1, c: C.mut, al: "r" });
    p.drawCircle({ x: W - M - TW(t, 7, 1) - 8, y: 20.5, size: 2.2, color: C.ac });
  });
  return await pdf.save();
}


async function abrir(hooks, cfg, al, stack) {
  HK = hooks; CFG = cfg;
  S.config = { prof: { leo: cfg.prof, noiva: cfg.prof } };
  if (!document.getElementById("avxCss")) { const st = document.createElement("style"); st.id = "avxCss"; st.textContent = CSS; document.head.appendChild(st); }
  document.querySelectorAll("#avx").forEach(x => x.remove());
  ROOT = document.createElement("div"); ROOT.id = "avx";
  const v = cfg.css; ROOT.style.cssText = `--bg:${v.bg};--card:${v.card};--card2:${v.card2};--line:${v.line};--blue:${v.blue};--blue2:${v.blue2}`;
  ROOT.innerHTML = `<div class="top"><button class="icon" data-act="back" aria-label="Voltar">‹</button><span id="topLogos" style="display:flex;gap:8px;align-items:center"></span><div class="ttl" id="ttl">Avaliação Física</div><span style="width:36px"></span></div><main id="view"><div class="empty">Carregando…</div></main><div class="toast" id="toast"></div><div id="modalRoot"></div>`;
  for (const [t, f] of EVTS) ROOT.addEventListener(t, f);
  new MutationObserver(() => ROOT && arrumaFotos(ROOT)).observe(ROOT, { childList: true, subtree: true });
  document.body.appendChild(ROOT); document.documentElement.style.overflow = "hidden";
  window.AVX_fm = fecharModal; window.AVX_ee = escolherEstilo;
  S.alunos = [al]; S.loaded = true; S.err = null; avsFor = al.id;
  S.stack = stack;
  const ja = hooks.avsJa && hooks.avsJa(al.id);
  const vaiLogos = logos().then(() => { if (ROOT && !isForm()) render(); else if (ROOT) { const t = $("#topLogos"); if (t) t._k = null; } });
  if (ja) { S.avs[al.id] = ja.slice().sort((a, b) => (a.data || "").localeCompare(b.data || "")); render(); recarregarAvs(al.id); }
  else { await recarregarAvs(al.id); render(); }
  vaiLogos;
  if (stack.length && stack[stack.length - 1].v === "relatorio") { S.stack.pop(); render(); await vaiLogos; abrirRelatorio(al.id); }
}
// PDF que o aluno baixa na área dele: o mesmo relatório moderno
async function pdfDoAluno(hooks, cfg, al, avs) {
  HK = hooks; CFG = cfg; S.config = { prof: { leo: cfg.prof, noiva: cfg.prof } };
  await logos(); await HK.pdfLib();
  const ord = avs.slice().sort((a, b) => (a.data || "").localeCompare(b.data || ""));
  const alvo = ord[ord.length - 1];
  const temFotos = alvo && alvo.fotos && Object.keys(alvo.fotos).length;
  const comFotos = ord.filter(v => v.data < alvo.data && v.fotos && Object.keys(v.fotos).length);
  const comp = temFotos && comFotos.length ? comFotos[comFotos.length - 1] : null;
  const msg = (alvo.msg != null ? alvo.msg : msgAuto(al, ord)).replace(/\s+/g, " ").trim();
  return await gerarPDFModerno(al, ord, { fotos: !!temFotos, comp, msg });
}
return { abrir, pdfDoAluno, calc, msgAuto, PROTOS, aberto: () => !!ROOT };
})();
