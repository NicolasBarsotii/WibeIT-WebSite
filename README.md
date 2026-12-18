# WibeIT — Website oficial

![Versão](https://img.shields.io/badge/release-4.0.2-304D7C) ![HTML5](https://img.shields.io/badge/HTML5-CSS3%20%7C%20JavaScript-101D31) ![Build](https://img.shields.io/badge/build-est%C3%A1tico-304D7C)

Site institucional e portfólio comercial da **WibeIT**, empresa de soluções tecnológicas. A proposta é apresentar serviços, demonstrar competências e facilitar a preparação de pedidos de orçamento.

**Acesse:** [https://wibeit-website.vercel.app](https://wibeit-website.vercel.app/)

**V4.0.2 — Production Readiness Release**. Versão candidata para revisão. O link acima identifica o domínio informado. Confira o commit ativo na Vercel antes de comparar a publicação com esta versão.

![Prévia desktop da WibeIT V4.0](docs/preview-desktop.webp)

*Captura da interface em Chromium, com recursos incorporados localmente; não representa um deploy público.*

## Divisões e serviços

| WibeIT Development | WibeIT Creative | WibeIT Infrastructure |
| --- | --- | --- |
| Landing pages | Banners e artes digitais | Formatação de computador |
| Sites institucionais | Edição de fotografias | Diagnóstico e manutenção |
| Sistemas personalizados | Edição de vídeos | Montagem de computadores |
| Aplicativos móveis nativos | | Instalação de upgrades |
| Automação com IA | | Consultoria de compra de hardware |
| Desenvolvimento de chatbots | | |

O catálogo contém 14 serviços confirmados. Cinco sugestões adicionais para Infrastructure permanecem fora da oferta até aprovação. Consulte [CATALOGO.md](CATALOGO.md).

## Portfólio

| Projeto | Solução |
| --- | --- |
| Bistrô Aurora | Landing page conceitual para restaurante |
| TechStore Manager | Sistema de gestão comercial — [demonstração informada](https://techstore-manager.vercel.app/) |
| TechZone | Campanha publicitária, oito artes e Reel promocional |

São projetos demonstrativos, não trabalhos de clientes reais. As imagens de Aurora e TechStore são mockups conceituais identificados; a TechZone utiliza as artes produzidas no projeto.

## Recursos

- Identidade premium, Bento Grid, microinterações, responsividade e movimento reduzido.
- Catálogo com busca sem acentos, filtros e escopos expansíveis.
- Estudos de caso, filtros, galerias ampliáveis, navegação por teclado e vídeo.
- Formulário inteligente, qualificação opcional, prévia, cópia, exportação TXT e links configuráveis para WhatsApp/e-mail.
- FAQ, privacidade, eventos opcionais sem dados pessoais e sem rastreador instalado.
- SEO por página, canônicas, Open Graph, Schema.org, sitemap, robots.txt e mídia responsiva.
- Build estático isolado, cabeçalhos de segurança e testes automatizados.

## Desenvolvimento local

Requisitos: Node.js 22.x e npm. Não há dependências de runtime.

```bash
npm ci
npm test
npm run build
python -m http.server 8000 --directory dist
```

Abra `http://localhost:8000`. Alternativamente, utilize Live Server apontando para `dist/`. O HTML fonte também pode ser visualizado diretamente, mas o build é necessário para gerar as configurações comerciais e SEO finais.

## Configuração comercial

Preencha `js/config.js` com os canais públicos oficiais ou use variáveis no build:

| Variável | Finalidade | Padrão |
| --- | --- | --- |
| `WIBEIT_SITE_URL` | Origem HTTPS oficial | vazia |
| `WIBEIT_WHATSAPP` | Código do país + DDD + número, apenas dígitos | configuração JS |
| `WIBEIT_EMAIL` | E-mail comercial | configuração JS |
| `WIBEIT_INSTAGRAM` | URL HTTPS do perfil de contato | configuração JS |
| `WIBEIT_PUBLISH_PRICES` | `true` para divulgar os preços de entrada após aprovação | `false` |

Os valores fornecidos no ambiente substituem os canais de `js/config.js` no build. São informações públicas: nunca inclua segredos. Os valores comerciais anteriores (R$ 390, R$ 25 e R$ 75) estão preservados em `scripts/build.mjs`, mas não são exibidos sem aprovação explícita. As três ofertas permanecem disponíveis para orçamento sob consulta.

O formulário não envia dados automaticamente nem armazena leads. O cliente confirma o envio no aplicativo escolhido. Sem canais, pode copiar ou salvar o briefing.

## Testes e lançamento

```bash
npm run check
npm run release:check
```

O primeiro comando executa os testes Node e gera o build. O segundo exige domínio e pelo menos um canal com formato válido; não verifica titularidade ou entrega real. Sem configuração, a falha é esperada.

Para regressão no navegador: instale Python, Playwright, BeautifulSoup e Chromium separadamente e execute `python tests/validate.py` (variável `CHROMIUM` para indicar executável). Para testar a saída gerada com os canais padrão, rode `npm run build` e `python tests/check_dist.py`. Não há dependências de navegador no site publicado.

Veja [VALIDACAO.md](VALIDACAO.md) para os resultados efetivamente obtidos e [LANCAMENTO.md](LANCAMENTO.md) para o checklist obrigatório.

## Deploy na Vercel

Importe o repositório em um plano compatível com uso comercial. Selecione **Other**, Node.js 22.x e diretório de saída `dist`. A configuração `vercel.json` executa `npm run build:vercel` e aplica cabeçalhos de segurança.

Antes do merge, configure `WIBEIT_SITE_URL=https://wibeit-website.vercel.app` em **Production** se esta for a origem aprovada. Habilite a exposição das variáveis de sistema na Vercel. O build de produção falha sem origem válida ou sem WhatsApp e e-mail. A prévia permanece `noindex`. Consulte [DEPLOY.md](DEPLOY.md).

## Estrutura

```text
wibeit-website/
├── index.html / privacidade.html / 404.html
├── assets/                 # imagens, logo, vídeo e legendas
├── css/                    # identidade, premium, portfólio, conversão e qualidade
├── js/                     # interações e configuração pública
├── portfolio/              # três estudos de caso
├── scripts/                # build, configuração e verificação de lançamento
├── tests/                  # SEO, release e regressão no Chromium
├── vercel.json
└── package.json
```

## Documentação

- [Catálogo](CATALOGO.md) · [Conversão](CONVERSAO.md) · [SEO e performance](SEO-PERFORMANCE.md)
- [Deploy](DEPLOY.md) · [Checklist de lançamento](LANCAMENTO.md) · [Validação](VALIDACAO.md) · [Changelog](CHANGELOG.md)

**Desenvolvimento:** WibeIT Development / Creative / Infrastructure. Licença de distribuição não definida; o repositório não inclui autorização automática para reutilização comercial por terceiros.

## Atualização V4.0.1 — canais de contato

Os canais iniciais informados já estão configurados em `js/config.js`: WhatsApp, e-mail e Instagram. São dados públicos, não credenciais. O Instagram é um perfil de contato informado, não necessariamente um perfil institucional. Em produção, as variáveis `WIBEIT_WHATSAPP`, `WIBEIT_EMAIL` e `WIBEIT_INSTAGRAM` são opcionais e substituem os valores do arquivo. Confirme o recebimento real e a titularidade dos canais antes da divulgação. A origem informada é `https://wibeit-website.vercel.app`. Confirme o domínio de produção antes de configurar `WIBEIT_SITE_URL`.
