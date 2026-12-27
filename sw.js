// Travagli Club — service worker para o app abrir mesmo sem internet.
// Página (index.html): abre na hora com a cópia guardada e busca a versão nova por trás; se mudou, o app mostra o botão de atualizar.
// Imagens, ícones e a tabela de alimentos: usa a cópia guardada e atualiza por trás.
// Dados (Supabase) nunca passam por aqui: o app já guarda os dados no próprio aparelho.
const CACHE = 'tc-v2';
const BASE = ['./', 'index.html', 'manifest.json', 'img/logo0.png', 'img/logo1.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

const comTempo = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('tempo')), ms))]);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Supabase, fontes, CDN: direto da internet

  // página: cópia guardada na hora; a versão nova vem por trás e o app avisa
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')){
    e.respondWith((async () => {
      const c = await caches.open(CACHE), hit = await c.match('index.html');
      const rede = fetch(req.url, {cache:'no-store', credentials:'same-origin'}).then(async r => {
        if (r && r.ok && r.type === 'basic'){
          const novo = await r.clone().text(), velho = hit ? await hit.clone().text() : null;
          await c.put('index.html', r.clone());
          if (velho !== null && velho !== novo) for (const cl of await self.clients.matchAll({type:'window'})) cl.postMessage({tipo:'versao-nova'});
        }
        return r;
      }).catch(() => null);
      if (hit){ e.waitUntil(rede); return hit; }
      return (await comTempo(rede, 15000).catch(() => null)) || Response.error();
    })());
    return;
  }

  // arquivos (imagens, ícones, alimentos.js): cópia guardada na hora + atualiza por trás
  if (/\.(png|jpe?g|webp|svg|js|json)$/i.test(url.pathname) && !url.pathname.endsWith('sw.js')){
    e.respondWith((async () => {
      const c = await caches.open(CACHE), hit = await c.match(req);
      const rede = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
      if (hit){ e.waitUntil(rede); return hit; }
      return (await rede) || Response.error();
    })());
  }
});
