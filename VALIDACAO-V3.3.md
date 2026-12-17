# WibeIT V3.3 — validação

## Resultados executados

- 219 referências locais e IDs únicos
- Sintaxe de todos os quatro scripts JS
- Regressão V3.2: catálogo, busca, filtros, Bento, escopo, orçamento e TXT
- Filtros de portfólio e contagem de projetos
- Home: sete larguras, menu mobile e movimento reduzido
- bistro-aurora: página, galeria (2), teclado, foco, sete larguras, destino e pré-seleção do CTA
- techstore-manager: página, galeria (2), teclado, foco, sete larguras, destino e pré-seleção do CTA
- techzone: página, galeria (8), teclado, foco, sete larguras, destino e pré-seleção do CTA
- Destinos locais, parâmetro inválido, privacidade e ausência de erros JS
- Fallback de galeria: oito links HTML diretos
- 10 grupos aprovados; nenhuma exceção JS observada nas sessões testadas.
- Verificação de metadados do Reel com FFprobe: 1080 × 1920, 24 fps, H.264, AAC, 20,000 segundos. Decodificação completa com FFmpeg sem erros reportados.
- Inspeção visual das capturas do portfólio, estudo TechStore e layout mobile TechZone.

## Método e limites
O Chromium bloqueou a navegação para URL local/de teste (`ERR_BLOCKED_BY_ADMINISTRATOR`). Os testes foram executados com HTML/CSS/JS e imagens locais incorporados na sessão. Os CTAs foram verificados pelo destino estático e pela execução da função de pré-seleção com o parâmetro extraído, não por navegação HTTP ponta a ponta. Reprodução do vídeo no navegador, Lighthouse, teste formal de acessibilidade, outros navegadores e homologação em produção ainda não realizados. A validação anterior está em VALIDACAO-V3.2.md.

## Evidências dos projetos
- Bistrô Aurora: documentação existente, sem código original; mockups novos, claramente identificados como conceituais.
- TechStore Manager: link público fornecido anteriormente, acesso externo falhou por DNS. Mockups conceituais, não capturas reais.
- TechZone: oito artes e Reel provenientes da campanha anterior; painel e poster originais convertidos para WebP.

## Pendências comerciais
Cinco categorias de Infrastructure confirmadas (14 ofertas no total); cinco serviços adicionais não informados. Canais oficiais ainda vazios em js/config.js; preços, escopos, domínio e práticas de privacidade exigem confirmação. Não foram inventados clientes, resultados ou depoimentos.
