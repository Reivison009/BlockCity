# BlockCity | Site oficial

Portal estático do BlockCity, com páginas em português, capturas reais do servidor e suporte a Java e Bedrock. Os arquivos publicados funcionam sem Node.js, banco de dados ou compilação no navegador.

## Começar

Para visualizar o site gerado, execute na pasta BlockCity:

```powershell
node scripts/serve.mjs
```

Abra http://127.0.0.1:4173. Um servidor HTTP permite carregar as notícias de `data/novidades.json` corretamente. Encerre o servidor com Ctrl+C.

Para editar e gerar novamente, use Node.js 22 ou superior e instale as ferramentas de desenvolvimento uma vez:

```powershell
pnpm install --frozen-lockfile
```

O projeto usa pnpm 11.25.0 e mantém as versões das dependências em `pnpm-lock.yaml`. Node.js é necessário apenas para desenvolvimento e verificação; o site publicado é estático.

## Editar, gerar e conferir

```powershell
node scripts/build.mjs
node scripts/check.mjs
node --test tests/*.test.mjs
```

- Edite os conteúdos em `src/pages/`.
- Edite o menu e o rodapé uma única vez em `src/components/`.
- Edite a aparência em `src/styles/site.css`.
- Execute a geração e a verificação depois das alterações.

Os HTML da raiz e `assets/css/site.css` são gerados: não edite esses arquivos diretamente. A verificação avisa quando eles estão diferentes das fontes.

## Estrutura

```text
BlockCity/
├── index.html e outras 13 páginas HTML   # site gerado, pronto para hospedar
├── assets/
│   ├── css/site.css                     # CSS gerado
│   ├── js/                              # comportamento do site
│   ├── screenshots/                     # capturas reais
│   └── *.png / *.svg                     # logos e ícones oficiais
├── config/
│   ├── server-config.js                 # endereço, porta, versão e Discord
│   └── site.json                        # domínio e imagem de compartilhamento
├── data/novidades.json                  # publicações editáveis
├── src/
│   ├── components/                      # menu, rodapé e inclusões comuns
│   ├── pages/                           # conteúdo das 14 páginas
│   └── styles/site.css                  # fonte única dos estilos
├── scripts/                             # gerar, verificar e visualizar
├── tests/                               # testes da geração
├── docs/                                # manutenção, publicação e histórico
├── .github/workflows/check.yml          # verificação automática no GitHub
├── package.json e pnpm-lock.yaml         # ferramentas de desenvolvimento
└── robots.txt                           # gerado conforme a configuração
```

## Dados do servidor

Altere `config/server-config.js` e gere novamente o site. A mesma configuração preenche os dados dos HTML e as interações no navegador.

- Endereço: `blockcity-jogar.mcsh.gg`.
- Java: versão anunciada `1.21.5`.
- Bedrock: porta **19132**, confirmada pela administração.
- Discord: convite em `discordUrl`.

A porta está no início, no guia de conexão e na ajuda. A versão de cliente Bedrock compatível ainda deve ser consultada no Discord.

## Publicação e compartilhamento

O site ainda não tem um domínio confirmado. `baseUrl`, em `config/site.json`, permanece vazio. A logo oficial está configurada como imagem de compartilhamento.

Quando definir o endereço público, preencha `baseUrl`, incluindo a subpasta se existir, e execute:

```powershell
node scripts/build.mjs --release
node scripts/check.mjs --release
```

Isso gera os links canônicos, as URLs absolutas das prévias e o `sitemap.xml`. O comando `--release` exige um endereço real para evitar publicar metadados incompletos.

Consulte [o guia de publicação](docs/PUBLICACAO.md). O workflow do GitHub verifica alterações, mas não publica o site automaticamente.

## Conteúdo e imagens reais

As imagens existentes mostram o lobby, o portal, o painel de missões e o pódio de moedas. As seções Survival e Creative agora explicam os primeiros passos, terrenos, lotes e onde consultar regras e comandos.

Fotos reais desses dois mundos ainda não foram fornecidas. Adicione `assets/screenshots/survival.webp` e/ou `assets/screenshots/creative.webp` e gere novamente: cada captura aparecerá na seção correspondente. Não use fotos do lobby como se fossem de outros mundos.

Para publicar notícias, edite `data/novidades.json`. Use datas `YYYY-MM-DD` e texto simples em título, descrição e categoria.

## Limites e histórico

O site não consulta status online nem lista jogadores. Saldo, ranking, mercado e progresso individual não estão integrados a uma API do Minecraft. Esses recursos continuam com informações e estados vazios, sem dados inventados.

Os arquivos `LEIA-ME-*.md` e `README-PORTAL.md` em `docs/` registram versões anteriores. Para a estrutura atual, use este README e [o guia de manutenção](docs/MANUTENCAO.md).

BlockCity: **Onde cada bloco importa.**
