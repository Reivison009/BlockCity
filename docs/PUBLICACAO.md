# Publicar o BlockCity

O site ainda não tem endereço público definido. A configuração local não usa um domínio fictício.

1. Defina onde será hospedado. No GitHub Pages, o endereço normalmente termina com o nome do repositório, como `https://SEU-USUARIO.github.io/BlockCity/`. Esse exemplo não é o endereço confirmado do projeto.
2. Preencha `baseUrl` em `config/site.json` com o endereço definitivo, incluindo a subpasta quando houver.
3. Execute `node scripts/build.mjs --release`.
4. Execute `node scripts/check.mjs --release` e `node --test tests/*.test.mjs`.
5. Publique os HTML da raiz, `assets/`, `config/server-config.js`, `data/`, `robots.txt` e `sitemap.xml`. Não envie `node_modules/`, `.preview/` ou o ZIP de backup.
6. Abra o site publicado e confira o guia Bedrock, os links e a prévia no serviço em que for compartilhar.

No GitHub Pages, mantenha os arquivos gerados no repositório e selecione a branch e a pasta raiz nas configurações de Pages. O workflow incluído apenas verifica o projeto; ele não faz publicação automática.

## Metadados gerados

- `canonical` e `og:url` usam o endereço real de cada página.
- `og:image` e a imagem do cartão de compartilhamento usam a logo oficial em PNG. É possível trocar `shareImage` e `shareImageAlt` em `config/site.json` por outra arte oficial existente na pasta.
- `sitemap.xml` contém as 14 páginas e preserva a subpasta da hospedagem.
- `robots.txt` informa o endereço do sitemap.

Com `baseUrl` vazio, as páginas continuam funcionando localmente. As tags de imagem têm caminhos relativos, e canonical, og:url e sitemap não são gerados. O comando de publicação falha com uma orientação clara até que o endereço seja preenchido.

As prévias podem ficar em cache nos serviços de compartilhamento. A validação local confere os metadados; a aparência final do cartão depende do serviço após a publicação.
