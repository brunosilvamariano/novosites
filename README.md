# Carol Durando — site institucional

Projeto em Next.js 16, em português do Brasil. A página inicial está em modo de apresentação, com header, hero e Sobre. As demais seções estão comentadas em src/site/pages/index.html e preservadas para desenvolvimento posterior.

## Executar

Requer Node.js 22.

```sh
npm ci
npm run dev
```

Acesse http://localhost:3000/. Os antigos caminhos /pt redirecionam para as URLs sem prefixo.

## Verificar e construir

```sh
npm run site:check
npm run typecheck
npm run build
```

## Manutenção

- Marca e contatos: src/site/brand.json
- Textos: src/site/locales/pt-BR.json
- Estrutura da página inicial: src/site/pages/index.html
- Componentes: src/site/sections/
- Estilos da Carol: src/site/carol-theme.css
- Interações: src/site/interactions.js
- Geração das páginas: scripts/build-localized-site.mjs

Os arquivos de public/localized e public/assets/site são gerados por npm run site:build, executado automaticamente antes do desenvolvimento e do build. O diretório interno pt identifica o catálogo; as URLs públicas não têm prefixo de idioma.

Materiais recebidos, prévias e arquivos temporários não são versionados.
