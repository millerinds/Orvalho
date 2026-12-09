/* Service worker de transição do endereço antigo (/Orvalho/). O app instalado do Orvalho procura atualização aqui: este
   service worker ativa na hora, cancela o próprio registro e leva as janelas abertas para o Inovale Virtual. Não apaga
   caches (o service worker do endereço novo descarta os antigos ao ativar). */
var NOVO = 'https://millerinds.github.io/Inovale-Virtual/';
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(self.clients.claim()
    .then(function(){ return self.registration.unregister(); })
    .then(function(){ return self.clients.matchAll({ type: 'window' }); })
    .then(function(janelas){ janelas.forEach(function(j){ try { j.navigate(NOVO); } catch (err) {} }); }));
});
self.addEventListener('fetch', function(e){
  if (e.request.mode === 'navigate') e.respondWith(Response.redirect(NOVO, 302));
});
