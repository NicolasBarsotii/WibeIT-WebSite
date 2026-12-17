# WibeIT V3.4 — validação

## Resultados executados

```text
PASS: 247 referências locais e IDs únicos
PASS: Sintaxe de todos os scripts JS
PASS: Regressão V3.2: catálogo, busca, filtros, Bento, escopo, orçamento e TXT
PASS: Filtros de portfólio e contagem de projetos
PASS: Home: sete larguras, menu mobile e movimento reduzido
PASS: bistro-aurora: página, galeria (2), teclado, foco, sete larguras, destino e pré-seleção do CTA
PASS: techstore-manager: página, galeria (2), teclado, foco, sete larguras, destino e pré-seleção do CTA
PASS: techzone: página, galeria (8), teclado, foco, sete larguras, destino e pré-seleção do CTA
PASS: Destinos locais, parâmetro inválido, privacidade e ausência de erros JS
PASS: Fallback de galeria: oito links HTML diretos
PASS: V3.4: FAQ por teclado, CTA, fallback de contato e dicas por serviço
PASS: V3.4: qualificação, validação de telefone, prévia e invalidação após edição
PASS: V3.4: links configurados, codificação, opt-in, eventos sem dados pessoais e revogação
PASS: V3.4: atendimento em páginas internas, configuração inválida e responsividade
TOTAL: 14 grupos de verificações aprovados
```

## Método e limites
Testes estáticos (links, IDs, sintaxe JS) e testes de regressão em Chromium via Playwright com recursos locais incorporados na sessão. Sete larguras: 320, 360, 390, 768, 1024, 1366 e 1920 px. Nenhuma exceção JS observada. Configurações de teste foram injetadas apenas na sessão; nenhum contato fictício foi gravado no código. Cliques externos foram interceptados para impedir o envio real. Foram verificadas as URLs e a mensagem codificada, não a recepção por WhatsApp/e-mail. Os eventos foram testados na camada local, com opt-in e revogação, não em uma plataforma de analytics. O botão flutuante foi verificado sem sobrepor o formulário mobile. A funcionalidade de cópia depende da disponibilidade da API de clipboard e tem fallback manual; o download TXT foi testado. A renderização do vídeo no navegador, navegação HTTP ponta a ponta, outros navegadores, Lighthouse, auditoria formal de acessibilidade e homologação em produção continuam pendentes. Evidências e limitações das versões anteriores permanecem nos respectivos relatórios.

## Pendências comerciais
WhatsApp, e-mail, domínio, condições, preços e cinco serviços adicionais de Infrastructure precisam ser confirmados. O FAQ e as faixas de investimento são propostas comerciais. Nenhuma mensagem real foi enviada. Não há integração ativa com analytics, CRM ou backend.
