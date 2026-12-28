// Travagli Club — service worker para o app abrir mesmo sem internet.
// Página (index.html): tenta a versão nova na internet por até 3 s; se a internet estiver lenta ou fora, abre a cópia guardada.
// (o iPhone encerra o service worker cedo, então "atualizar por trás" deixava o app preso numa versão velha)
// Imagens, ícones e a tabela de alimentos: usa a cópia guardada e atualiza por trás.
// Dados (Supabase) nunca passam por aqui: o app já guarda os dados no próprio aparelho.
const CACHE = 'tc-v3';
const BASE = ['./', 'index.html', 'manifest.json', 'img/logo0.png', 'img/logo1.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(u => new Request(u, {cache:'reload'})))).catch(() => {}).then(() => self.skipWaiting()));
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

  // página: internet primeiro (até 3 s); a cópia guardada só quando a internet demora ou falha
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')){
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const rede = fetch(req.url, {cache:'no-store', credentials:'same-origin'}).then(r => { if (r && r.ok && r.type === 'basic') c.put('index.html', r.clone()); return r; });
      try { return await comTempo(rede, 3000); }
      catch(err){
        const hit = (await c.match('index.html')) || (await c.match('./'));
        if (hit){ e.waitUntil(rede.catch(() => {})); return hit; }
        return (await rede.catch(() => null)) || Response.error();
      }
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
