# Nítiva Higienização

Site em Next.js com App Router e TypeScript. Use Node.js 22.

```sh
npm ci
npm run dev
```

A página principal está em `/`. Os endereços antigos `/scholar` e `/scholar/index.html` redirecionam para a página principal.

- `src/app/` reúne a página, o layout e os metadados.
- `src/sections/rosa-sul/` contém um componente para cada seção.
- O formulário demonstrativo exibe localmente a mensagem de orçamento.
- `public/images/` contém as fotos em WebP. A marca e os ícones do site são vetoriais.
- `public/scholar/` reúne os estilos do template Scholar e os scripts usados no site. A fonte Poppins é carregada pelo Google Fonts.

Os dados de avaliação são exemplos fictícios. Para trocar os exemplos por dados reais, edite `GoogleReviews.tsx` e `Testimonials.tsx`.

Execute `npm run typecheck` para verificar os tipos e `npm run build` para gerar o build de produção.
