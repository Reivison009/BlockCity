# BlockCity | Layout responsivo + animações

> Nota histórica de uma atualização anterior. Para a estrutura atual, consulte o [README principal](../README.md). Os caminhos citados partem da raiz `BlockCity/`.


Esta versão mantém as mesmas páginas, cores, imagens reais e funcionalidades do site de computador. O celular não tem um segundo visual: apenas ajusta o mesmo layout para telas estreitas.

## O que foi alterado

- `assets/css/responsive.css`: regras finais de responsividade e animações CSS; carrega depois de `assets/css/redesign.css`.
- `assets/js/motion.js`: animações de entrada por rolagem, usando `IntersectionObserver`. Se não houver suporte ou houver preferência por movimento reduzido, o conteúdo continua visível.
- Todas as 15 páginas foram atualizadas para carregar os dois arquivos.
- Menu mobile com painel compacto, fechamento com Escape e links preservados.
- Seções da home, IP, fotos reais, galeria e páginas internas adaptadas para telas de 320 a 1440 px.
- Layout horizontal das linhas Survival/Creative mantido inclusive no celular. Galeria da home tem rolagem horizontal; a galeria completa usa grade responsiva.

## Instalação

1. Descompacte o ZIP.
2. Envie **todo o conteúdo da pasta `BlockCity/`** para a raiz do repositório configurado no GitHub Pages.
3. Não envie somente `index.html`: CSS, JS e a pasta de imagens são necessários.
4. Caso veja a versão antiga, force a atualização da página e confira se `assets/css/responsive.css` e `assets/js/motion.js` foram publicados.

## Testes realizados

- 15 páginas × 4 resoluções (320, 390, 768, 1440 px): sem overflow horizontal.
- Menu mobile abre e fecha via tecla Escape.
- Os arquivos locais usados pelas páginas existem.
- CSS analisado sem erros de sintaxe; JS verificado.
- Inspeção visual com capturas em desktop, tablet e celular.

## Limites existentes

Dados reais de saldo, mercado e missões individuais dependem de fontes de dados que não foram integradas e não foram inventadas nesta versão. O site não exibe status público do servidor, pois essa informação ficará no Discord.

As fotos incluídas são as capturas reais fornecidas do lobby. Ainda não há screenshots dos mundos Survival e Creative.
