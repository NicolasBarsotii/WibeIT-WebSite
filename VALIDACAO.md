# Validação técnica da V4.0.2

Em 18/12/2026, os 82 arquivos de origem foram conferidos contra a árvore Git da main no commit `80f96ee2aad3b0ba2deac273e03ddb5daf5b81f3`. Os resultados abaixo se referem à cópia local modificada.

| Verificação | Resultado |
|---|---|
| Node 22.24.0, instalação limpa e npm run check | 23 testes aprovados |
| Build de produção simulado com a origem informada | 5 páginas indexáveis com canônicas, sitemap e dados estruturados |
| Preview com a mesma origem | noindex e sitemap vazio |
| Produção sem origem ou sem canal | Falha esperada |
| Chromium 158 em modo headless | 17 grupos aprovados, incluindo 294 referências locais, 14 CTAs, galeria, orçamento e TXT |
| Saída dist via HTTP local com cabeçalhos globais de vercel.json | 5 páginas e 404.html em 320, 390, 768 e 1440 px, com e sem JavaScript. Sem extravasamento horizontal detectado |

## Reprodução

Use Node 22 e Python com Playwright e BeautifulSoup em ambiente isolado. Instale o Chromium do Playwright ou aponte `CHROMIUM` para um executável compatível. Mantenha as configurações públicas padrão para estes testes.

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run check
python -m pip install playwright beautifulsoup4
python -m playwright install chromium
python tests/validate.py
python tests/check_dist.py
```

A regressão principal incorpora os recursos do código-fonte e simula larguras de 320, 360, 390, 768, 1024, 1366 e 1920 px. O segundo teste serve o build em loopback, bloqueia requisições externas e exercita também cliques consecutivos. Para repetir contra produção simulada, execute os comandos de [DEPLOY.md](DEPLOY.md) e rode novamente `python tests/check_dist.py` depois do build.

## Pendências

- Conferir na Vercel o domínio, ambiente, plano de hospedagem, cabeçalhos e o status HTTP real em caminho inexistente. O teste local abre diretamente o arquivo 404.html.
- Validar Safari, Firefox, dispositivos físicos, leitor de tela, contraste, vídeo, Core Web Vitals e recebimento autorizado dos contatos.
- Revisar a redação institucional, a oferta essencial de quatro seções e os procedimentos de privacidade antes da divulgação. Nenhum lead foi enviado.

---

## Histórico de validação

# Validação técnica — WibeIT V4.0

Data: 17/12/2026. Base: ZIP V3.5. Código-fonte final, publicação ainda pendente.

## Resultados executados

| Verificação | Resultado |
| --- | --- |
| Instalação offline por `npm ci` (sem dependências) | Aprovada |
| `npm test` — SEO, build e release | 14/14 aprovados (9 de regressão + 5 novos) |
| `python tests/validate.py` — referências, sintaxe e regressão Chromium | 15/15 grupos aprovados (14 anteriores + 1 novo) |
| Referências locais e IDs | 286 referências verificadas, IDs únicos |
| Larguras de tela | 320, 360, 390, 768, 1024, 1366, 1920 px |
| `npm run check` | Aprovado |
| `npm run release:check` sem canais/domínio | Bloqueio esperado, código de saída 1 |
| Build Vercel simulado em preview/production | Aprovado nos testes Node |
| FFprobe e decodificação FFmpeg do Reel | Aprovados |

### Novos cenários
- Os três preços ficam sob consulta por padrão e são restaurados somente com flag explícita.
- Variáveis de contato configuram a saída sem alterar o arquivo fonte.
- Configurações comerciais inválidas são rejeitadas.
- Pré-lançamento exige domínio e pelo menos um canal válido.
- Build Vercel protege produção indexável sem canal, sem bloquear a prévia.
- Hero comunica os serviços; as três ofertas continuam acessíveis.

### Regressão funcional
Busca, filtros, Bento, detalhes do catálogo, pré-seleção de serviço, formulário, validação de telefone, prévia, exportação TXT, links de contato, FAQ, eventos opcionais, portfólio, galerias, teclado, retorno de foco e navegação responsiva. Nenhum erro JavaScript foi registrado nos cenários testados. As imagens de Aurora e TechStore continuam mockups identificados; a TechZone usa materiais produzidos anteriormente.

### Limitações e homologação pendente
O navegador do ambiente bloqueou navegação por HTTP/HTTPS (ERR_BLOCKED_BY_ADMINISTRATOR), inclusive em teste de navegação simulada com interceptação. A regressão Chromium foi executada com recursos incorporados ao documento; não equivale a testar o site hospedado com CSP e caminhos HTTP. A mídia foi decodificada via FFmpeg, não reproduzida em navegador. Nenhuma mensagem real foi enviada. Não houve publicação na Vercel, auditoria Lighthouse, medição de campo de Core Web Vitals, teste de outros navegadores ou certificação de acessibilidade/LGPD.

O domínio, canais reais, cinco serviços de Infrastructure, escopos e condições comerciais, práticas de privacidade e aprovação de publicação continuam pendentes. Consulte LANCAMENTO.md. O script verifica formato e presença, não a titularidade de domínio ou contato.

## V4.0.1 — Contatos informados

- Node.js 22: instalação offline, 15/15 testes técnicos e build estático aprovados.
- Chromium/Playwright: 16/16 grupos de regressão aprovados, com 286 referências locais verificadas; contatos, links do orçamento e rodapés das cinco páginas conferidos, incluindo sete larguras.
- O build sem domínio mantém `noindex`. Preços e analytics continuam desativados por padrão.
- Nenhuma mensagem foi enviada e a titularidade/disponibilidade das contas não foi verificada. A publicação, o recebimento real, os testes HTTP em produção e a auditoria de desempenho continuam pendentes. A renderização de regressão utiliza recursos incorporados à sessão.
