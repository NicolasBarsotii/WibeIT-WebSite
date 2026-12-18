# Configuração comercial — WibeIT V3.4

## 1. Ativar os canais oficiais
Abra `js/config.js` e informe o WhatsApp Business (código do país, DDD e número, somente dígitos, sem `+`) e/ou o e-mail comercial real. Deixe vazios os canais indisponíveis. Não coloque números de teste em produção. A verificação local é sintática, não confirma a existência da conta. O WhatsApp usa `wa.me` e não precisa de API, token ou backend; o usuário confirma a mensagem no aplicativo. O e-mail usa `mailto:` e depende de um cliente configurado. Teste com ambos os canais oficiais antes de prospectar clientes.

O botão flutuante leva ao orçamento quando o WhatsApp não está configurado. Quando o formulário está visível, o botão é ocultado para preservar os controles; os canais diretos continuam na seção de contato.

## 2. Briefing e triagem
Nome, e-mail, serviço e descrição são obrigatórios. Empresa, telefone, estágio, prazo e faixa de investimento são opcionais. As faixas são sugestões de triagem, não tabelas de preço, promessas ou critérios de exclusão. O formulário adapta a orientação ao serviço escolhido. O orçamento é uma mensagem preparada, não um preço calculado. A prévia é invalidada quando um campo muda. O visitante pode copiar, baixar TXT ou abrir um canal configurado. Não há envio automático, banco de dados, pontuação de leads ou CRM.

Sugestão de triagem humana: validar necessidade e escopo, verificar viabilidade e disponibilidade, alinhar faixa de investimento e prazo, então preparar proposta. Não solicitar senhas, documentos ou dados sensíveis pelo formulário.

## 3. Medição de conversões (opcional)
Por padrão, `analyticsEnabled: false`. O site não instala Google Analytics, GTM, pixel, cookies de publicidade ou chamadas a serviços de analytics. Se a WibeIT quiser preparar a camada local, altere para `true`; o visitante ainda deverá marcar a opção de eventos no rodapé, por página. A opção não persiste, e desmarcar interrompe novos eventos. A camada envia ao array local `window.dataLayer` apenas `{event, source}`. Não inclua nome, e-mail, telefone, descrição, valor, URL ou identificadores de visitante. Uma integração futura deverá ter consentimento, política de privacidade e configuração de tags compatíveis; a revogação desta opção não controla scripts externos que forem adicionados independentemente.

| Evento | Significado |
|---|---|
| `wibeit_quote_cta_click` | Clique em chamada para orçamento |
| `wibeit_quote_prepared` | Prévia válida gerada |
| `wibeit_whatsapp_open` | Clique para abrir WhatsApp |
| `wibeit_email_open` | Clique para abrir e-mail |
| `wibeit_instagram_open` | Clique para abrir Instagram |
| `wibeit_quote_copy` | Cópia pela API do navegador concluída |
| `wibeit_quote_download` | Download TXT iniciado |

`source` é uma categoria fechada de interação: hero, catalog, pricing, portfolio, navigation, floating, faq, commercial, form, direct, footer ou other. Nenhum evento significa mensagem recebida ou venda realizada. Para acompanhar leads efetivos, concilie com o atendimento real. Eventos não são contagem de pessoas únicas e podem se repetir; não há painel, atribuição de campanhas ou métricas consolidadas.

## 4. Checklist
- Confirmar contatos, preços, escopos, condições de atendimento, FAQ e as cinco ofertas faltantes de Infrastructure.
- Testar os canais oficiais em desktop e celular com mensagens fictícias de teste, enviadas voluntariamente.
- Revisar o aviso de privacidade com os responsáveis pela operação e práticas reais.
- Se integrar analytics, revisar a coleta e o consentimento antes de publicação. Validar que nenhum dado de contato entra nas ferramentas de medição.
- Homologar o site em HTTPS e conferir o recebimento de um orçamento de teste.

## V4.0 — Configuração de produção
Os canais também podem ser configurados via `WIBEIT_WHATSAPP` e `WIBEIT_EMAIL` no build, com precedência sobre `js/config.js`. O formato é validado no build; o recebimento real precisa ser testado. `npm run release:check` exige domínio e ao menos um canal. As ofertas de entrada são sob consulta por padrão; habilite `WIBEIT_PUBLISH_PRICES=true` somente após aprovação. Consulte LANCAMENTO.md.

## Atualização V4.0.1 — canais de contato

Os canais iniciais informados já estão configurados em `js/config.js`: WhatsApp, e-mail e Instagram. São dados públicos, não credenciais. O Instagram é um perfil de contato informado, não necessariamente um perfil institucional. Em produção, as variáveis `WIBEIT_WHATSAPP`, `WIBEIT_EMAIL` e `WIBEIT_INSTAGRAM` são opcionais e substituem os valores do arquivo. Confirme o recebimento real e a titularidade dos canais antes da divulgação. A origem informada é `https://wibeit-website.vercel.app`. Confirme o domínio de produção antes de configurar `WIBEIT_SITE_URL`.
