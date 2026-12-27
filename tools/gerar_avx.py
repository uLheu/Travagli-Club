#!/usr/bin/env python3
"""Gera o avx.js: o app de avaliação física (artifact do Léo) rodando dentro do Club.

O código das telas e do PDF é copiado do app de avaliação sem mudar o visual;
só a parte de dados (banco, fotos, download) é trocada pelos ganchos do Club.

    python3 tools/gerar_avx.py caminho/do/app-de-avaliacao.html

Gera avx.js e img/avx-*.png na raiz do repositório.
"""
import base64, json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(sys.argv[1], encoding='utf-8').read()
L = src.split('\n')

# logos embutidos -> arquivos
for nome, arq in [('LOGO_LEO', 'avx-leo.png'), ('LOGO_LEO_ICON', 'avx-leo-icon.png'), ('LOGO_RV', 'avx-rv.png')]:
    linha = next(l for l in L if l.startswith('const ' + nome + ' = "'))
    open(os.path.join(RAIZ, 'img', arq), 'wb').write(base64.b64decode(re.search(r'"([A-Za-z0-9+/=]+)"', linha).group(1)))

# CSS
i0 = L.index('<style>') + 1; i1 = L.index('</style>')
css = '\n'.join(L[i0:i1])

def escopo(css):
    out = []
    for m in re.finditer(r'([^{}]+)\{([^{}]*)\}', css):
        sel, corpo = m.group(1).strip(), m.group(2)
        novos = []
        for s in sel.split(','):
            s = s.strip()
            if s in (':root', 'html', 'body'): novos.append('#avx')
            else: novos.append('#avx ' + s)
        out.append(','.join(dict.fromkeys(novos)) + '{' + corpo + '}')
    return '\n'.join(out)
css = escopo(css)
css = ('#avx{position:fixed;inset:0;z-index:18;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}\n'
       '#avx :where(div,span,main,section,button,input,select,textarea,label,h1,h2,h3,h4,p,a,img,b,strong,small,em,i,table,tbody,tr,td,th,ul,ol,li,hr){all:revert}\n' + css +
       '\n#avx .top{padding-top:calc(10px + env(safe-area-inset-top))}\n#avx img[src^="about:blank"]{visibility:hidden}')

# código: da linha do FIXO até antes do window.addEventListener("load", init)
a = next(i for i, l in enumerate(L) if l.startswith('const FIXO = '))
b = next(i for i, l in enumerate(L) if l.startswith('window.addEventListener("load", init);'))
code = '\n'.join(L[a + 1:b])

def troca(velho, novo, n=1):
    global code
    c = code.count(velho)
    if c != n: sys.exit('gerar_avx: esperava %d, achei %d: %s' % (n, c, velho[:90]))
    code = code.replace(velho, novo)

troca('const LOGOS = { builtin: LOGO_LEO, builtin_rv: LOGO_RV };', 'const LOGOS = {};\nlet LOGO_LEO_ICON = "";')
troca('const $ = (s, el = document) => el.querySelector(s);', 'const $ = (s, el = ROOT) => el.querySelector(s);')
troca('const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));', 'const $$ = (s, el = ROOT) => Array.from(el.querySelectorAll(s));')
troca('window.scrollTo(0, 0)', 'ROOT.scrollTop = 0', 3)
troca('function back() { if (S.stack.length > 1) { S.stack.pop(); render(); ROOT.scrollTop = 0; } }',
      'function back() { if (S.stack.length > 1) { S.stack.pop(); render(); ROOT.scrollTop = 0; } else fecharTudo(); }')
# avaliações vêm do Club
i = code.index('function subAvs(id) {'); j = code.index('async function init() {')
code = code[:i] + '''function subAvs(id) {
  if (avsFor === id) return;
  avsFor = id; recarregarAvs(id);
}
async function recarregarAvs(id) {
  try { S.avs[id] = (await Promise.race([HK.avs(id), new Promise((_, n) => setTimeout(() => n(new Error("tempo")), 15000))])).slice().sort((a, b) => (a.data || "").localeCompare(b.data || "")); }
  catch (e) { toast("Erro ao carregar avaliações"); if (!S.avs[id]) S.avs[id] = []; }
  if (ROOT && !isForm()) render();
}

''' + code[j:]
i = code.index('async function init() {'); j = code.index('/* ---------- render ---------- */')
code = code[:i] + code[j:]
troca('''  $("#backBtn").style.visibility = S.stack.length > 1 ? "visible" : "hidden";\n''', '')
troca('''  window.fotoURL = id => String(id).includes("/") ? String(id) : "/_blob/" + id;\n''', '')
# telas fora do Club
troca('${FIXO !== "noiva" && cs.length ? `<button class="btn span2" data-act="enviarClubVarias"', '${false ? `<button class="btn span2" data-act="enviarClubVarias"')
troca('${FIXO !== "noiva" ? `<button class="btn span2" data-act="enviarClub"', '${false ? `<button class="btn span2" data-act="enviarClub"')
troca('''    ${a ? `<button class="btn danger full" style="margin-top:10px" data-act="excluirAluno" data-id="${a.id}">Excluir aluno</button>` : ""}`''', '''`''')
troca('color: FIXO === "noiva" ? "#b8945a" : "#1f9fe3"', 'color: CFG.css.blue')
troca('${assets ? `<label class="btn pri full"', '${true ? `<label class="btn pri full"')
# gravações
troca('''      if (id) { if (await guardar(() => db.doc("alunos/" + id).update(dados))) { toast("Dados salvos"); back(); } else el.disabled = false; }''',
      '''      if (id) { if (await guardar(() => HK.salvarAluno(id, dados))) { Object.assign(aluno(id), dados); toast("Dados salvos"); back(); } else el.disabled = false; }''')
troca('''if (await guardar(() => db.doc("alunos/" + id).update({ anamnese: an, anamneseEm: hoje() }))) {''',
      '''if (await guardar(() => HK.salvarAnamnese(id, an, hoje()))) {''')
troca('''      const ref = avId ? db.doc("alunos/" + id + "/avaliacoes/" + avId) : db.collection("alunos/" + id + "/avaliacoes").doc();
      if (await guardar(() => ref.set(av))) {''',
      '''      const ref = { id: avId || FORM_AVID };
      if (await guardar(() => HK.salvarAv(id, ref.id, av))) {
        await recarregarAvs(id);''')
troca('''      for (const aid of Object.values(v?.fotos || {})) { try { await assets?.delete(aid); } catch (_) { } }
      if (await guardar(() => db.doc("alunos/" + id + "/avaliacoes/" + avId).delete())) { await guardar(() => atualizarUltima(id)); toast("Avaliação excluída"); back(); }''',
      '''      if (await guardar(() => HK.excluirAv(id, avId, v))) { await recarregarAvs(id); toast("Avaliação excluída"); back(); }''')
i = code.index('async function atualizarUltima(id) {'); j = code.index('document.addEventListener("click"')
code = code[:i] + 'async function atualizarUltima(id) { }\n\n' + code[j:]
troca('FORM_FOTOS = { ...(ed?.fotos || {}) }; FORM_PEND = {}; FORM_SWAP = null;',
      'FORM_FOTOS = { ...(ed?.fotos || {}) }; FORM_PEND = {}; FORM_SWAP = null; FORM_AVID = ed ? ed.id : "av" + HK.novoId();')
troca('let FORM_FOTOS = {}, FORM_PEND = {}, FORM_SWAP = null;', 'let FORM_FOTOS = {}, FORM_PEND = {}, FORM_SWAP = null, FORM_AVID = null;')
troca('try { const r = await assets.upload(await redimensionar(f)); FORM_FOTOS[k] = r.id; } catch (_) { falhas++; }',
      'try { FORM_FOTOS[k] = await HK.upload(cur().id, FORM_AVID, k, await redimensionar(f)); } catch (_) { falhas++; }')
troca('''      const r = await assets.upload(blob);
      FORM_FOTOS[inp.dataset.foto] = r.id;''', '''      FORM_FOTOS[inp.dataset.foto] = await HK.upload(cur().id, FORM_AVID, inp.dataset.foto, blob);''')
troca('  const r = map[c.v](c);\n  $("#ttl").textContent = r.t;\n  V.innerHTML = r.h;\n  if (r.after) r.after();', '  let r;\n  try { r = map[c.v](c); $("#ttl").textContent = r.t; V.innerHTML = r.h; if (r.after) r.after(); }\n  catch (e) { console.error(e); try { HK.erro && HK.erro(e, c.v); } catch (_) { } V.innerHTML = `<div class="empty">Não consegui mostrar esta tela.<br><span class="small">${esc((e && e.message) || e)}</span></div>`; }')
troca('document.addEventListener("click", async e => {', 'EV("click", async e => {')
troca('document.addEventListener("change", async e => {', 'EV("change", async e => {')
# botões com onclick no HTML
troca('onclick="fecharModal()"', 'onclick="AVX_fm()"', 3)
troca('onclick="escolherEstilo(this)"', 'onclick="AVX_ee(this)"')
# relatório
troca('      if (!window.PDFLib) throw new Error("lib");', '      await HK.pdfLib(); if (!window.PDFLib) throw new Error("lib");')
troca('      if (!downloads) throw new Error("dl");\n', '')
troca('      await downloads.save({ filename: nome, data: new Blob([bytes], { type: "application/pdf" }) });',
      '      HK.salvarMsg(id, alvo.id, ($("#oMsg")?.value || "").trim());\n      await HK.salvarPdf(new Blob([bytes], { type: "application/pdf" }), nome);')
troca('fetch(fotoURL(id))', 'fetch(await HK.url(id))', 3)

# o recado é lido antes do fecharModal: guarda numa variável
troca('''      const bytes = await (lerEstilo() === "classico" ? gerarPDF : gerarPDFModerno)(a, avs.filter(v => v.data <= alvo.data), { fotos: $("#oFotos").checked, comp: avs.find(v => v.id === $("#oComp").value) || null, msg: ($("#oMsg").value || "").replace(/\\s+/g, " ").trim() });''',
      '''      const recado = ($("#oMsg").value || "").trim();
      const bytes = await (lerEstilo() === "classico" ? gerarPDF : gerarPDFModerno)(a, avs.filter(v => v.data <= alvo.data), { fotos: $("#oFotos").checked, comp: avs.find(v => v.id === $("#oComp").value) || null, msg: recado.replace(/\\s+/g, " ").trim() });''')
troca('HK.salvarMsg(id, alvo.id, ($("#oMsg")?.value || "").trim());', 'HK.salvarMsg(id, alvo.id, recado);')

out = '''// avx.js — gerado por tools/gerar_avx.py a partir do app de avaliação física. Não edite à mão.
// As telas e o PDF são os mesmos do app; os dados vêm do Club (ganchos em HK).
window.AVX = (function () {
"use strict";
let ROOT = null, HK = null, CFG = null;
const FIXO = "leo";
const EVTS = [];
const EV = (t, f) => EVTS.push([t, f]);
const CSS = %s;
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
%s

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
  const msg = (alvo.msg != null ? alvo.msg : msgAuto(al, ord)).replace(/\\s+/g, " ").trim();
  return await gerarPDFModerno(al, ord, { fotos: !!temFotos, comp, msg });
}
return { abrir, pdfDoAluno, calc, msgAuto, PROTOS, aberto: () => !!ROOT };
})();
''' % (json.dumps(css, ensure_ascii=False), code)
open(os.path.join(RAIZ, 'avx.js'), 'w', encoding='utf-8').write(out)
print('avx.js:', len(out), 'bytes')
