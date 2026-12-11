# BlockCity | Site sem contador online

> Nota histórica de uma atualização anterior. Para a estrutura atual, consulte o [README principal](../README.md). Os caminhos citados partem da raiz `BlockCity/`.


Esta versão remove todos os indicadores de disponibilidade e quantidade de jogadores online do site. Essas informações ficam no Discord.

## Removido
- Indicador de online/offline e contador da página inicial.
- Página `status.html`, links de acesso no menu e no rodapé.
- `server-status.js`, consultas automáticas à API pública MCSRVSTAT e seus testes específicos.
- Estilos e textos exclusivos dessa funcionalidade.

## Mantido
- IP do servidor e botão de copiar.
- Todas as outras páginas, fotos reais e layout para celular e PC.
- Links do Discord e guias Java/Bedrock.

## Publicação
Para atualizar o GitHub Pages, substitua os arquivos do repositório pelos da pasta `BlockCity/` e **exclua os arquivos antigos** `status.html`, `server-status.js`, `tests/status.test.cjs` e `LEIA-ME-STATUS-ONLINE.md`, se ainda existirem no repositório. Somente enviar o ZIP novo por cima não apaga arquivos antigos do GitHub.
