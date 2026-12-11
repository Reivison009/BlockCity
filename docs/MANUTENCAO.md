# Manutenção do site

## Arquivos que você edita

| Alteração | Arquivo |
| --- | --- |
| Menu | `src/components/header.html` |
| Rodapé | `src/components/footer.html` |
| Scripts e CSS incluídos em todas as páginas | `src/components/assets.html` |
| Conteúdo das páginas | `src/pages/*.html` |
| Cores, layouts e responsividade | `src/styles/site.css` |
| Comportamento no navegador | `assets/js/*.js` |
| Endereço, porta, versão e Discord | `config/server-config.js` |
| Domínio e imagem de compartilhamento | `config/site.json` |
| Notícias | `data/novidades.json` |

Os HTML da raiz e `assets/css/site.css` são gerados. Edite as fontes e execute `node scripts/build.mjs`; depois execute `node scripts/check.mjs`. Os comandos partem da pasta BlockCity.

O menu e o rodapé já ficam dentro dos HTML publicados. Não há download de componentes no navegador, e os links funcionam sem JavaScript.

## Fotos reais dos modos

As fotos incluídas atualmente mostram o lobby e seus sistemas. Para acrescentar fotos dos mundos:

1. Coloque uma captura real do Survival em `assets/screenshots/survival.webp`.
2. Coloque uma captura real do Creative em `assets/screenshots/creative.webp`.
3. Execute `node scripts/build.mjs` e `node scripts/check.mjs`.

Cada foto aparece automaticamente na seção correta quando o arquivo existe. Sem o arquivo, a página mantém as orientações de jogo, sem imagem quebrada ou foto de outro mundo. Os arquivos não precisam ser adicionados juntos. Prefira capturas horizontais sem dados pessoais ou controles de captura sobrepostos.

## Verificação antes de publicar

`node scripts/check.mjs` confere sintaxe de JavaScript e CSS, HTML, links e âncoras locais, imagens, notícias, metadados e se os arquivos gerados correspondem às fontes. Ele retorna código diferente de zero quando encontra um problema.

`node --test tests/*.test.mjs` verifica a geração com e sem domínio, hospedagem em subpasta, porta Bedrock no HTML e rejeição de endereços inválidos.

O workflow `.github/workflows/check.yml` executa essas verificações em pushes e pull requests no GitHub. Ele não testa a conexão real com o Minecraft nem substitui a inspeção visual após alterações no layout.

## CSS consolidado

As antigas camadas `site.css`, `redesign.css` e `responsive.css` foram reunidas em `src/styles/site.css`, mantendo a ordem da cascata. Seletores de perfis removidos do site e declarações idênticas redundantes foram retirados. Regras responsivas e alternativas de compatibilidade continuam na ordem original.

Para uma mudança visual, procure primeiro o seletor existente e ajuste a regra correspondente. Evite acrescentar uma nova camada de sobrescritas no final do arquivo.
