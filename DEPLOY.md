# Deploy — WibeIT V4.0.2

## Local

Node.js 22.x, npm e (opcional) Python para servir a saída:

```bash
npm ci
npm run check
python -m http.server 8000 --directory dist
```

A prévia sem domínio não é indexável. O build não depende de pacotes externos. Não edite `dist/` manualmente: ele é recriado.

## GitHub

Use o repositório [NicolasBarsotii/WibeIT-WebSite](https://github.com/NicolasBarsotii/WibeIT-WebSite). Compare `release/v4.0.2` com `main` por Pull Request. Confira a prévia e a origem de produção antes da aprovação. Se a publicação automática estiver ativa, o merge pode disparar um deploy.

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

### Comportamento dos ambientes

Ative [Automatically expose System Environment Variables](https://vercel.com/docs/environment-variables/system-environment-variables). A Vercel informa `VERCEL_ENV`. Não defina essa variável manualmente no painel. O comando `build:vercel` falha se o ambiente estiver ausente ou for desconhecido.

| Ambiente | Regra |
|---|---|
| Local, sem VERCEL_ENV | `npm run build` mantém noindex, inclusive com origem |
| Preview ou Development | noindex, sem canonical, sitemap vazio |
| Production | exige origem HTTPS e ao menos WhatsApp ou e-mail válido. Gera cinco URLs e dados estruturados |
| 404 | sempre noindex e fora do sitemap |

A prévia pode ser acessível por link. Não inclua dados privados. Alterações nas variáveis exigem novo build. Não promova a prévia estática como produção.

### Simulação local isolada em PowerShell

Com Node 22 e os canais públicos padrão, execute em uma nova janela do terminal e feche-a após o teste.

```powershell
$env:WIBEIT_SITE_URL = 'https://wibeit-website.vercel.app'
$env:VERCEL_ENV = 'preview'
npm run build:vercel
$env:VERCEL_ENV = 'production'
npm run release:check
npm run build:vercel
Get-Content dist/sitemap.xml
```

Interrompa se qualquer comando falhar. O diretório dist é recriado a cada build bem-sucedido. Não publique um diretório antigo após uma falha. A simulação não altera a Vercel.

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

Os canais iniciais informados já estão configurados em `js/config.js`: WhatsApp, e-mail e Instagram. São dados públicos, não credenciais. O Instagram é um perfil de contato informado, não necessariamente um perfil institucional. Em produção, as variáveis `WIBEIT_WHATSAPP`, `WIBEIT_EMAIL` e `WIBEIT_INSTAGRAM` são opcionais e substituem os valores do arquivo. Confirme o recebimento real e a titularidade dos canais antes da divulgação. A origem informada é `https://wibeit-website.vercel.app`. Confirme o domínio de produção antes de configurar `WIBEIT_SITE_URL`.
