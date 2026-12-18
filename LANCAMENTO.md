# WibeIT V4.0.2 — Checklist de homologação e lançamento

**Status:** release de código-fonte, não publicação comercial homologada. Nenhum deploy, mensagem ou inscrição em ferramenta externa foi realizado nesta entrega.

## 1. Confirmações da empresa

- [ ] Conferir apenas os 14 serviços aprovados. As cinco sugestões adicionais continuam fora do catálogo.
- [ ] Validar os escopos, limites, prazos e condições de contratação do catálogo e FAQ.
- [ ] Decidir se as três ofertas serão sob consulta ou terão preços públicos; confirmar R$ 390, R$ 25 e R$ 75 ou editar os valores antes de habilitá-los.
- [ ] Confirmar a titularidade da origem na Vercel e o plano compatível com o uso pretendido.
- [ ] Configurar ao menos um canal oficial de contato. Recomenda-se WhatsApp Business e e-mail comercial.
- [ ] Revisar a política de privacidade, tratamento e retenção de dados, contatos e termos aplicáveis com base nas práticas reais da empresa.
- [ ] Confirmar autorização de uso dos elementos de marca e portfólio e definir licença do repositório.
- [ ] Se disponíveis, substituir mockups de Bistrô Aurora e TechStore por capturas reais; nunca remover a identificação conceitual de uma ilustração.

## 2. Configuração técnica

- [ ] Rodar `npm ci`, `npm run check` e `npm run release:check` com as variáveis oficiais.
- [ ] Conferir a aplicação em `dist/`, sem dependências externas.
- [ ] Validar os 14 serviços existentes, filtros, busca, ofertas, FAQ e seleção automática de serviço.
- [ ] Abrir os três estudos de caso; testar teclado, galeria, vídeo, legendas e link do TechStore.
- [ ] Preparar orçamento válido, tentar dados inválidos, editar após a prévia, copiar e exportar TXT.
- [ ] Confirmar recebimento de uma mensagem de teste em cada canal configurado; não basta abrir o aplicativo.
- [ ] Testar menu e formulários em Chrome, Firefox, Safari e dispositivos reais; verificar contraste e leitor de tela.
- [ ] Conferir consentimento e privacidade. Eventos devem permanecer desligados até decidir integração e práticas de tratamento.

## 3. GitHub e hospedagem

- [ ] Revisar o conteúdo do commit; não incluir `.env`, segredos, dados de clientes, `.vercel`, `dist` ou `node_modules`.
- [ ] Publicar repositório e selecionar um plano de hospedagem que permita uso comercial.
- [ ] Criar preview Vercel e conferir que está `noindex`; se precisar de sigilo, ativar proteção de deploy.
- [ ] Configurar `WIBEIT_SITE_URL`, `WIBEIT_WHATSAPP` e/ou `WIBEIT_EMAIL` no ambiente Production. Deixar preços desativados até confirmação.
- [ ] Validar produção antes de iniciar anúncios/prospecção.
- [ ] Testar URLs diretas das cinco páginas, recarga e parâmetros de pré-seleção.
- [ ] Conferir HTTP 200, cabeçalhos de segurança, CSP, downloads, reprodução e inexistência de erros no console.
- [ ] Conferir URLs canônicas, `robots.txt`, sitemap e imagem social no domínio final.
- [ ] Conferir o endereço no README e testar compartilhamento. Em uma URL inexistente, confirmar status 404 e links de retorno. Verificar as cinco páginas sem noindex em produção e o sitemap com cinco URLs.

## 4. Pós-publicação

- [ ] Medir PageSpeed Insights/Lighthouse (mobile e desktop) e revisar problemas encontrados.
- [ ] Configurar Search Console, verificar propriedade e enviar sitemap.
- [ ] Monitorar Core Web Vitals de campo quando houver tráfego suficiente.
- [ ] Definir processo para receber e responder leads, registrar origem e acompanhar propostas/contratações.
- [ ] Se houver ferramenta de analytics, revisar consentimento, CSP e política de privacidade antes de ativá-la.
- [ ] Registrar a aprovação de lançamento pelos responsáveis da WibeIT.

## Critério de liberação

Não iniciar prospecção com formulário sem canal de recebimento, domínio não definido, preços não aprovados divulgados ou fluxos críticos sem teste. Os cinco serviços ausentes podem permanecer fora do catálogo até aprovação explícita; não devem ser inventados. Mockups podem permanecer desde que claramente identificados. A aprovação do script é apenas uma verificação de configuração mínima, não substitui homologação.

## Atualização V4.0.1 — canais de contato

Os canais iniciais informados já estão configurados em `js/config.js`: WhatsApp, e-mail e Instagram. São dados públicos, não credenciais. O Instagram é um perfil de contato informado, não necessariamente um perfil institucional. Em produção, as variáveis `WIBEIT_WHATSAPP`, `WIBEIT_EMAIL` e `WIBEIT_INSTAGRAM` são opcionais e substituem os valores do arquivo. Confirme o recebimento real e a titularidade dos canais antes da divulgação. A origem informada é `https://wibeit-website.vercel.app`. Confirme o domínio de produção antes de configurar `WIBEIT_SITE_URL`.
