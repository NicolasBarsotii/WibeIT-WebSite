# Relatório de validação — WibeIT V3.5

## Resultados executados
- `npm ci --offline` e `npm run check`: aprovados, com 9/9 testes Node e build estático.
- Teste de build sem domínio, preview com domínio, domínio inválido, produção de fixture, canônicas, sitemap, metadados, JSON-LD, isolamento da saída, cabeçalhos e mídia: aprovados. O domínio usado para testes é fictício e não está configurado no projeto.
- `python tests/validate.py`: 14/14 grupos de regressão aprovados; 286 referências locais e candidatos srcset verificados, IDs únicos, dimensões e alt nas imagens, sintaxe JS, sete larguras (320, 360, 390, 768, 1024, 1366, 1920), catálogo, Bento, portfólio, galerias, formulário, FAQ, links de canais, eventos opcionais e ausência de erros JS no cenário de teste.
- Vídeo validado com ffprobe (H.264/AAC, 1080 × 1920, 20,015 s; diferença de arredondamento/codificação do áudio) e decodificado integralmente com ffmpeg sem erros. De 24.960.766 bytes para 3.134.658 bytes, redução de 87,44%.
- As artes originais permanecem disponíveis. Exemplo: painel da TechZone de 207.044 bytes (1800 px), variantes de 57.438 bytes (800 px) e 25.826 bytes (480 px).

## Limitações
O Chromium bloqueou navegação HTTP local e navegação interceptada por URL (`ERR_BLOCKED_BY_ADMINISTRATOR`). A regressão utilizou recursos incorporados à sessão, com as imagens originais em data URI. Não foi medida transferência real de rede, seleção de srcset pelo navegador, aplicação efetiva de CSP/cabeçalhos Vercel, ou reprodução do vídeo no navegador. As referências srcset foram verificadas estaticamente; a decodificação do vídeo foi verificada fora do navegador. A execução de Lighthouse, métricas LCP/INP/CLS, validação de rich results em ferramentas externas, auditoria de acessibilidade com leitores de tela, outros navegadores e envio real de mensagens permanecem pendentes. Nenhum deploy foi efetuado.

Não há domínio oficial, WhatsApp/e-mail oficiais, cinco serviços restantes de Infrastructure ou capturas reais dos dois projetos web. As ofertas e condições comerciais precisam de aprovação. O site mantém 14 serviços confirmados e os projetos demonstrativos identificados.
