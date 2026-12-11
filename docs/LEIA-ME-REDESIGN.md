# BlockCity | Site redesenhado

> Nota histórica de uma atualização anterior. Para a estrutura atual, consulte o [README principal](../README.md). Os caminhos citados partem da raiz `BlockCity/`.


Versão voltada a uma identidade própria do BlockCity. Site estático com 14 páginas, pronto para GitHub Pages.

## O que foi mudado

- Página inicial reconstruída sobre uma captura **real** do lobby, com título curto e botão de entrada.
- Menu com Início, Modos, Galeria e Mais. As demais páginas ficam em Mais, sem sumir do site.
- Seções de Survival e Creative em linhas, sem cartões repetidos.
- Fotos reais do lobby, do painel de missões e do ranking preservadas e reunidas na galeria.
- Páginas internas com hierarquia menos exagerada, estados vazios honestos e cores coerentes.
- Símbolo da logo oficial recortado de fundo branco para uso no cabeçalho; o original segue em `assets/blockcity-symbol.png`.
- Rodapé mais compacto.
- Design adaptável a celular, tablet e desktop.

## Arquivos principais

- `index.html`: página inicial.
- `assets/css/redesign.css`: identidade visual revisada. Carregado após `assets/css/site.css`, que conserva estilos das páginas funcionais.
- `config/server-config.js`: IP, versão e URL do Discord.
- `assets/js/app.js`: cópia do IP, menu, guia Java/Bedrock e comandos existentes.
- `assets/js/portal.js`: filtro do mercado, pesquisa na ajuda e novidades.
- `assets/screenshots/`: capturas reais fornecidas para o BlockCity.

## Como publicar no GitHub Pages

1. Extraia o ZIP.
2. Entre na pasta `BlockCity`.
3. Envie **os arquivos dentro dessa pasta** para a raiz do seu repositório GitHub, mantendo `assets/`, `config/`, `data/` e `docs/`.
4. Em Settings → Pages, configure publicação pela branch principal e pasta raiz (`/`).

O site abre sem Node.js, React ou banco de dados. Para as novidades carregarem via `fetch`, abra em um servidor HTTP ou GitHub Pages, e não diretamente como `file://`.

## Dados reais


Mercado, ranking e progresso individual: não há dados públicos integrados, portanto o site **não inventa itens, posições nem moedas**. As páginas mostram textos informativos ou estados vazios.

## Fotos

Estas capturas vieram do projeto BlockCity e não foram geradas por IA. Nenhuma foto do Survival ou Creative foi recebida: as páginas indicam essa ausência em vez de usar fotos do lobby como se fossem desses modos.

Para trocar a foto principal, substitua `assets/screenshots/lobby.webp` por outra screenshot real, mantendo nome e formato. Se preferir outra imagem/foto, ajuste o `src` no `index.html`.

## Testes realizados

- 14 arquivos HTML e referências locais verificados.
- Renderização em tamanhos desktop, tablet e celular.
- Menu móvel e submenu testados.
- Guias Java/Bedrock testados.
- Sintaxe de todos os JavaScript verificadas.

A consulta à rede externa e o funcionamento dentro do Minecraft não foram testados neste ambiente.
