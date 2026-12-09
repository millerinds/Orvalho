# Orvalho → Inovale Virtual

O jogo **Orvalho** agora se chama **Inovale Virtual** e está em <https://virtual.poloinovale.com.br/>.
O código fica em <https://github.com/LabIA-Inovale/Inovale-Virtual>.

Este repositório só mantém o endereço antigo <https://millerinds.github.io/Orvalho/> funcionando:

- `index.html` e `404.html` levam qualquer endereço `/Orvalho/...` ao domínio, com caminho, busca e âncora. Quando o endereço não tem âncora própria, as preferências salvas no navegador (só as chaves `orvalho-*` do jogo) vão junto no fragmento `#migrar=...`, que o navegador nunca envia a servidor.
- `sw.js` é o service worker de transição do app instalado no endereço antigo: ativa, cancela o próprio registro e recarrega as janelas pela página de redirecionamento. Não apaga caches.

Não remova este repositório.
