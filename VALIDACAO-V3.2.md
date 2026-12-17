# WibeIT V3.2 — validação

## Verificações executadas
- `node --check` em `js/main.js`, `js/config.js` e `js/premium.js`: aprovados.
- Chromium / Playwright: 14 serviços visíveis inicialmente; atalhos Bento Creative e Infrastructure (3 e 5 resultados), filtro Development (6), pesquisa chatbot, expansão de escopo, seleção automática do serviço, preparação de orçamento, ocultação do WhatsApp sem configuração, reset, busca sem acentos, combinação de filtros sem resultado e seleção Outro.
- Menu mobile aberto por botão e fechado com Escape.
- Verificação de ausência de rolagem horizontal do documento nas larguras 320, 360, 390, 768, 1024, 1366 e 1920 px (altura 900 px).
- Preferência de movimento reduzido: animação do Hero desativada.
- Renderização das três páginas de portfólio e página de privacidade: um H1 por página, sem erros JavaScript detectados.
- 159 referências locais (arquivos e âncoras) verificadas.
- Inspeção visual das capturas desktop, mobile, serviços e portfólio.

## Método e limites
O Chromium recebeu HTML com CSS, JavaScript e imagens incorporados na sessão de teste. Não foi uma homologação por HTTP em servidor real. A navegação entre arquivos, a reprodução do Reel, entrega de mensagens por canais comerciais, Lighthouse, auditoria de acessibilidade e funcionamento em outros navegadores ainda precisam de validação. Os testes de largura não equivalem a inspeção visual completa de todos os dispositivos.

## Pendências comerciais preservadas
A lista completa dos dez serviços Infrastructure não foi fornecida; permanecem cinco categorias confirmadas e 14 serviços no total. Preços e escopos devem ser aprovados. Configurar canais oficiais em js/config.js e definir domínio. Bistrô Aurora e TechStore Manager ainda usam ilustrações identificadas, não capturas reais. Nenhum depoimento ou métrica comercial inventado.
