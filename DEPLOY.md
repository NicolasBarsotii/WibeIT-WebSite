# Deploy — WibeIT V4.0

## Local

Node.js 22.x, npm e (opcional) Python para servir a saída:

```bash
npm ci
npm run check
python -m http.server 8000 --directory dist
```

A prévia sem domínio não é indexável. O build não depende de pacotes externos. Não edite `dist/` manualmente: ele é recriado.

## GitHub

Se ainda não houver repositório, inicialize e faça o primeiro commit:

```bash
git init
git add .
git commit -m "release: WibeIT Website V4.0"
git branch -M main
```

Crie o repositório no GitHub, configure o remote com o endereço real e envie `main`. Se houver repositório anterior, preserve o histórico. Não publique informações privadas ou credenciais.

## Vercel

Importe o repositório na equipe responsável. Para uso comercial, escolha Pro ou Enterprise; o plano Hobby é restrito a uso pessoal não comercial pelas regras da Vercel.

| Configuração | Valor |
| --- | --- |
| Framework Preset | Other |
| Root Directory | pasta raiz que contém package.json |
| Node.js Version | 22.x |
| Install Command | `npm ci --ignore-scripts --no-audit --no-fund` |
| Build Command | `npm run build:vercel` |
| Output Directory | `dist` |

A configuração de build e cabeçalhos está em `vercel.json`. Não utilize rewrite de SPA: são páginas HTML reais com rotas de diretório. Mantenha o acesso às URLs utilizadas pelos links internos.

### Variáveis públicas

Em Settings → Environment Variables, configure no ambiente Production:

- `WIBEIT_SITE_URL`: origem HTTPS oficial, sem caminho, parâmetros, porta ou fragmento.
- `WIBEIT_WHATSAPP`: número público em formato internacional, só dígitos.
- `WIBEIT_EMAIL`: endereço público de e-mail.
- `WIBEIT_PUBLISH_PRICES`: deixe `false` ou ausente; use `true` somente se os valores e condições estiverem aprovados.

Pelo menos um dos canais deve estar preenchido. Se não definir as variáveis de contato, o build utiliza o arquivo `js/config.js`. As configurações comerciais são públicas e são gravadas em `dist/js/config.js`. Não coloque chaves de API nesse arquivo.

O build da Vercel bloqueia produção indexável sem canal válido. Sem domínio, gera uma prévia noindex; mesmo com domínio, `VERCEL_ENV=preview` permanece noindex. Noindex não protege conteúdo privado: configure proteção de deploy se necessário.

Rode `npm run release:check` localmente com as mesmas variáveis antes de publicar. Para iniciar a configuração em PowerShell, defina as variáveis usando `$env:NOME_DA_VARIAVEL = 'valor real'` (substitua nome e valor). Não utilize endereços de exemplo em produção.

## Depois do deploy

Acesse as cinco páginas e verifique HTTP 200, navegação direta, canonical, sitemap, robots, Open Graph, CSP, galeria e vídeo. Teste os canais com uma solicitação real autorizada. Execute PageSpeed Insights e Search Console. Revise a lista completa em [LANCAMENTO.md](LANCAMENTO.md).

Se uma versão nova falhar em produção, utilize o histórico de deployments da Vercel para restaurar uma versão previamente validada; não publique uma revisão às cegas.

## Referências oficiais

- https://vercel.com/docs/project-configuration/vercel-json
- https://vercel.com/docs/builds/configure-a-build
- https://vercel.com/docs/environment-variables
- https://vercel.com/docs/limits/fair-use-guidelines

## Atualização V4.0.1 — canais de contato

Os canais iniciais informados já estão configurados em `js/config.js`: WhatsApp, e-mail e Instagram. São dados públicos, não credenciais. O Instagram é um perfil de contato informado, não necessariamente um perfil institucional. Em produção, as variáveis `WIBEIT_WHATSAPP`, `WIBEIT_EMAIL` e `WIBEIT_INSTAGRAM` são opcionais e substituem os valores do arquivo. Confirme o recebimento real e a titularidade dos canais antes da divulgação. O domínio continua pendente; `WIBEIT_SITE_URL` deve ser configurado somente quando definido.
