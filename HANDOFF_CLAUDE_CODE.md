# Handoff para Claude Code — Pedro Pires

Actualizado em 2026-12-02. As etiquetas **Confirmado**, **Histórico** e **Desconhecido** distinguem o que foi verificado nesta sessão, o que vem de sessões anteriores e o que não foi verificado. Voltar a confirmar o estado antes de agir.

## 1. Identificação

- **Confirmado:** Pedro Pires — Illustration and Design, portfolio bilingue PT/EN com 81 ilustrações e navegação por categorias.
- Caminho: `E:\Backup-Tiago\Projetos\pedro-pires-portfolio`. A pasta principal é `E:\Backup-Tiago`; `E:\Projetos` foi apenas uma pasta de restauro após uma formatação e já não existe (confirmado 2026-12-02).
- Remoto: `https://github.com/tiagoapsantos/pedro-pires-portfolio.git`; branch `main`; HEAD `9196f2f` (`Add Claude Code handoff document`), igual a `origin/main` após fetch em 2026-12-02. Último commit que mudou o site: `a229cb2`.
- Website: https://tiagoapsantos.github.io/pedro-pires-portfolio/ . Astro gera `dist/`; `.github/workflows/pages.yml` valida e publica no GitHub Pages com base `/pedro-pires-portfolio/`.
- Nesta pasta só existe o branch `main` (os branches de trabalho antigos ficaram na pasta de restauro e já estavam incluídos em `main`).

## 2. Arquitectura

- **Confirmado:** Astro 7.4.2, TypeScript `^5.9.3`, Node.js >=24 (local v26.13.0), npm, Sharp 0.35.5, `@astrojs/check`. Fontes Bebas Neue e Space Grotesk locais.
- `src/views/Home.astro`: Homepage (banner, apresentação, mosaico, Explorar, faixa de contacto) e respectivo CSS. `src/views/`: outras vistas; `src/pages/`: rotas PT/EN, 404 e sitemap; `src/components/`: cabeçalho, galeria (`Gallery.astro`) e cartões (`ArtworkCard.astro`); `src/layouts/SiteLayout.astro`: layout e metadados (incl. `og:image`); `src/styles/global.css`; `src/scripts/gallery.ts`: filtros e visualizador; `src/data/`: catálogo, categorias, rotas, publicação, `banner-strips.json` e `home-works.json`.
- `public/images/artworks/`: 81 obras + 81 miniaturas (não alteradas pelo redesign). `public/images/home/strips/`: 5 tiras do banner, cada uma com versão 2× (`<id>.webp`) e versão original (`<id>-sm.webp`). `public/images/home/works/`: versões 2× das 8 obras usadas na Homepage. `public/images/home/og-home.jpg`: imagem de partilha 1200×630.
- `scripts/prepare-banner.mjs` gera tudo o que está em `strips/`, `works/`, `og-home.jpg` e os dois JSON em `src/data/`. `scripts/prepare-artworks.mjs` (`npm run images`) gera as obras da Galeria. `scripts/audit-build.mjs` valida a build e tem uma lista de ficheiros públicos permitidos (actualizar ao acrescentar imagens).

## 3. Histórico de desenvolvimento

- **Histórico (antes de 2026-11-29):** identidade Dark Mosaic Gallery (carvão, texturas ocre laterais), cinco painéis de uma imagem composta, mosaico 2+3, Galeria com filtros, lightbox com Fullscreen API, swipe, teclado e movimento reduzido.
- **Confirmado (2026-11-29), pedido e aprovado pelo utilizador, publicado:**
  - `3800561` Banner novo: cinco tiras verticais geradas a partir de imagens fornecidas pelo utilizador (Alice, gato, retrato, Paris, Drácula), substituindo a composição de painéis. Secções da Homepage alinhadas com a largura da barra de navegação (`.wrap`); texturas laterais desligadas só na Homepage.
  - `88c86a3` Versões 2× (Lanczos + nitidez leve, sem IA) das tiras e das 8 obras da Homepage; usadas só em ecrãs de alta densidade via `srcset`. Os originais têm a mesma resolução das WebP publicadas, por isso não havia fonte maior.
  - `28c4238` Apresentação visível: h1 «Ilustração que conta histórias» / «Illustration that tells stories», texto curto e botões Ver galeria / Contactar; altura do banner limitada pela janela (`cqi` + `svh`).
  - `d9d7c18` Cada tira liga à categoria da sua obra na Galeria (alice→children-03, gato→children-19, retrato→watercolour-11, paris→watercolour-04, dracula→digital-03, categoria «editorial»; correspondência confirmada por comparação de imagem). Título «Trabalho seleccionado» no mosaico; faixa de contacto com o email já publicado.
  - `a229cb2` `og:image` passou de `panels-2048.webp` (WebP, composição antiga) para `og-home.jpg` (JPEG 1200×630) com tipo, dimensões e alt; tiras com desvanecimento em baixo e brilho ocre radial atrás do banner.
- Rejeitado anteriormente e a manter: papel envelhecido, molduras vintage, imagens geradas por IA no lugar das obras, cortes destrutivos ou alterações cromáticas às ilustrações. O upscale com IA foi discutido e não aplicado.
- O texto da apresentação foi proposto pelo assistente com base apenas nas categorias existentes e aprovado pelo utilizador.

## 4. Estado actual

- **Confirmado (2026-12-02):** alterações locais por gravar, mantidas fora do Git por decisão do utilizador: este handoff (modificado), `CLAUDE.md` (novo, instruções do projecto para o Claude Code) e `HANDOFF_CLAUDE_CHAT.md` (novo, para usar no claude.ai sem Claude Code). Não fazer commit destes ficheiros sem pedido.
- As texturas não usadas `mockup-right-edge.webp` e `painted-edges.webp` não existem nesta pasta; não fazem falta.
- `node_modules/` não existe nesta pasta: correr `npm.cmd ci` antes da primeira build.
- **Histórico:** `npm test` (9/9), `npm run check` (0 erros), `npm run build` e `npm run audit:build` passaram em 2026-11-29 na pasta de restauro; Actions de `a229cb2` concluído com sucesso; Homepage PT/EN verificada online. Não voltaram a ser corridos nesta pasta.
- Verificado visualmente em 1440, 768 e 375 px (PT/EN) durante o redesign. Swipe e Fullscreen continuam testados só com simulação (histórico).
- `src/data/artworks.ts` ainda exporta `featuredArtworks` (6 obras) e um teste verifica-o, mas a Homepage já não usa essa lista; é uma sobra inofensiva.
- O WhatsApp e outras redes guardam pré-visualizações em cache; para forçar, usar o Facebook Sharing Debugger («Scrape Again») ou partilhar com `?v=N`.
- `robots.txt` fica na subpasta; motores procuram-no na raiz do domínio (limitação conhecida, não resolvida).

## 5. Execução e validação — PowerShell

```powershell
Set-Location 'E:\Backup-Tiago\Projetos\pedro-pires-portfolio'
npm.cmd ci
npm.cmd run dev
npm.cmd test
npm.cmd run check
npm.cmd run build
npm.cmd run audit:build
npm.cmd run preview -- --host 127.0.0.1 --port 4399
node scripts/prepare-banner.mjs
```

- `npm.cmd ci` só quando necessário. `npm.cmd run images` regenera as 81 obras a partir dos originais privados: não executar casualmente.
- `node scripts/prepare-banner.mjs` regenera tiras, versões 2× da Homepage, `og-home.jpg` e os JSON; requer `assets/banner-source/` e `assets/originals/` + `assets/artwork-sources.json`. Recortes das tiras definidos no array `strips` do script (`cx`, `top`, `height`, proporção 0,46).
- Publicação apenas com autorização: trabalhar num branch, validar, fazer commit, `git merge --ff-only` para `main`, `git push origin main` sem force, acompanhar o workflow até concluir e confirmar PT/EN online. O utilizador pediu para não trabalhar directamente em `main`.
- No PowerShell 5.1, não usar `Get-Content -Raw`/`Set-Content` para regravar ficheiros com acentos (corrompe UTF-8); usar `[IO.File]::ReadAllText/WriteAllText` com UTF-8 sem BOM, ou a ferramenta de edição.

## 6. Recursos e privacidade

- **Cópia de segurança:** `F:\Backups\pedro-pires-portfolio\assets-2026-11-29\` no disco externo Elements; 89 ficheiros com hash SHA-256 idêntico à origem (confirmado 2026-11-29). A 2026-12-02 o disco F: não estava ligado, por isso a cópia não foi reverificada. Repetir a cópia (nova pasta datada) quando os assets mudarem.
- **Só locais (ignorados pelo Git), presentes nesta pasta a 2026-12-02:** `assets/originals/` (82 ficheiros) e `assets/artwork-sources.json` — originais privados das obras; `assets/banner-source/` (6 imagens fornecidas pelo utilizador: `1.webp` a `4.webp`, `6.webp` em uso; `5.png` substituída pelo Drácula). Recomendado ao utilizador fazer cópia de segurança privada; não publicar (repositório público, obras do artista).
- `docs/`, `.deployment-local/` e `image.png` são locais e ignorados.
- Email público do site: definido em `src/data/site.ts`. Não alterar conteúdo Sobre, contactos ou SEO sem pedido.
- O portfolio profissional do utilizador é um projecto separado em `E:\Backup-Tiago\Projetos\portfolio` (ver o handoff desse projecto); o estudo de caso Pedro Pires e o destaque na homepage foram actualizados lá em 2026-11-29.

## 7. Continuidade

1. Ler `CLAUDE.md`, este ficheiro e `README.md`, executar `git status -sb` e confirmar o caminho.
   - Entre sessões de Claude Code o utilizador pode ter trabalhado no claude.ai com `HANDOFF_CLAUDE_CHAT.md`, aplicando alterações à mão. Ver `git log --oneline -10` e `git status`, perguntar o que foi feito e voltar a correr as quatro verificações antes de continuar.
2. Indicar sempre o esforço estimado de cada tarefa (pedido explícito do utilizador); responder em português europeu.
3. Trabalhar num branch novo; não fazer commit, push ou deploy sem autorização para a tarefa actual.
4. Preservar: tiras verticais, carvão + dourado, Bebas Neue / Space Grotesk, PT/EN, acessibilidade, movimento reduzido, imagens completas na Galeria, WebP e GitHub Pages.
5. Ideias discutidas e ainda não feitas: página Sobre com bio real (precisa de texto do Pedro); 3 tiras ou deslizamento no telemóvel (hoje ~65 px por tira a 375 px); mais variedade no mosaico (escolha editorial do utilizador/artista); descrição própria por página (homepage e Sobre partilham a mesma); `robots.txt` na raiz do domínio (pertence ao portfolio pessoal); remover `featuredArtworks` e o teste correspondente.
6. Se a homepage mudar de forma visível, actualizar as capturas no portfolio pessoal (`E:\Backup-Tiago\Projetos\portfolio`): `public/images/projects/pedro-pires/`, `galeria/pedro-pires-home-*.webp` e `thumbnails/pedro-pires/`.

**Próxima acção mínima:** confirmar `git status`, pedir a próxima tarefa concreta e indicar o esforço.
