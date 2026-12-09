/* Service worker de transição do endereço antigo (/Orvalho/). O app instalado ali procura atualização neste arquivo:
   este service worker ativa na hora, cancela o próprio registro e recarrega as janelas abertas, que passam a receber a
   página de redirecionamento da rede (ela leva os dados locais e abre https://virtual.poloinovale.com.br/). Não intercepta
   requisições e não apaga caches. */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(self.clients.claim()
    .then(function(){ return self.registration.unregister(); })
    .then(function(){ return self.clients.matchAll({ type: 'window' }); })
    .then(function(janelas){ janelas.forEach(function(j){ try { j.navigate('/Orvalho/'); } catch (err) {} }); }));
});
