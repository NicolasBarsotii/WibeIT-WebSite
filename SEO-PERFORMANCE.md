# SEO, desempenho e acessibilidade — V4.0.2

## SEO técnico
Em produção, o build gera HTML estático com título e descrição individuais, canônicas absolutas, Open Graph, Twitter Card, imagem social JPEG 1200 × 630, sitemap XML de cinco URLs e robots.txt. URLs com query string não entram no sitemap. O domínio é definido pela variável `WIBEIT_SITE_URL`, não por JavaScript no navegador. O arquivo fonte possui uma diretiva noindex para prévia.

Schema.org utiliza JSON-LD com Organization, WebSite, WebPage, OfferCatalog e 14 serviços visíveis; os estudos de caso incluem BreadcrumbList. Não foram adicionadas avaliações, preços em dados estruturados, endereço ou contatos fictícios. Dados estruturados não garantem recursos especiais nos resultados de busca. Não foi incluído FAQPage para prometer rich results.

Ao atualizar o catálogo ou páginas, revise `scripts/seo-data.json` junto com os arquivos HTML para manter o conteúdo estruturado coerente. Para cada nova página, registre seu caminho e metadados no arquivo. O build preserva o texto HTML original. O sitemap usa URLs HTTPS absolutas somente no modo de produção.

## Mídia e desempenho
- Reel: recodificação H.264 CRF 23, áudio AAC 128 kbps, faststart, resolução 1080 × 1920 e duração aproximada de 20 s. Poster menor, preload none; o arquivo de vídeo original da V3.4 não é incluído no ZIP desta versão.
- Imagens WebP: variantes de 480 e 800 px, `srcset`/`sizes`, lazy loading para conteúdo fora da dobra, dimensões explícitas e prioridade no primeiro mockup do estudo de caso. Os arquivos originais das artes permanecem acessíveis.
- Tipografia nativa, sem downloads de fonte ou bibliotecas de runtime. Hero sem atraso de entrada; efeitos restantes respeitam movimento reduzido.
- Cache de recursos com revalidação; nomes não versionados não usam immutable. Arquivos HTML e scripts de configuração não recebem cache longo explícito.

## Core Web Vitals — metas de qualidade, não resultados aferidos
| Métrica | Meta boa (percentil 75 de visitas reais) | Ação aplicada |
|---|---|---|
| LCP | até 2,5 s | Hero visível imediatamente, prioridade e tamanhos de imagem |
| INP | até 200 ms | JS pequeno, sem dependências ou scripts externos |
| CLS | até 0,1 | Dimensões das imagens e área de vídeo reservada |

Use PageSpeed Insights no domínio publicado e Search Console após haver dados de campo suficientes. Lighthouse local é útil como diagnóstico, mas não substitui o INP de campo. Nenhum score Lighthouse ou valor real de CWV foi medido neste ambiente.

## Acessibilidade
Foco visível com contraste, link de salto, âncoras com espaço para o cabeçalho, controles por toque, HTML semântico, galerias e FAQ por teclado, preferência de movimento reduzido. O Reel não tem fala: faixa WebVTT descreve a trilha e a página possui descrição das cenas. Revisão manual de contraste, leitores de tela, zoom e auditoria WCAG continua necessária; não há declaração de conformidade integral.

## Segurança e privacidade
CSP restringe recursos à própria origem, bloqueia frames, objetos e submissão HTML do formulário; JavaScript prepara o orçamento e abre canal escolhido, sem enviar dados por backend. Não há `unsafe-inline` ou `unsafe-eval`. Metadados JSON-LD são dados não executáveis. O build publica apenas páginas, assets e arquivos CSS/JS. Cabeçalhos HTTP são configurados para Vercel e devem ser verificados em produção. Analytics continua desativado e sujeito a autorização; não há rastreadores externos instalados. A política de privacidade deve refletir as práticas reais da empresa.

Referências: https://web.dev/articles/vitals ; https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://vercel.com/docs/project-configuration/vercel-json

## V4.0
A publicação indexável da Vercel passa por `npm run build:vercel`, que exige ambiente reconhecido. Apenas `VERCEL_ENV=production` habilita indexação e exige origem HTTPS e canal válido. A saída usa links para diretórios e mantém os parâmetros de orçamento. Os aliases index.html permanecem acessíveis. A página 404 fica fora do sitemap. Domínios reservados e IPs são rejeitados. Nenhum resultado de Core Web Vitals em produção foi medido.
