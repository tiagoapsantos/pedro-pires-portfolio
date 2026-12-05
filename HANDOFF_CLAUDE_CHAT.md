# Handoff para Claude (chat) — site Pedro Pires

Actualizado a 2026-12-02. Cole ou anexe este ficheiro no início de cada conversa nova no claude.ai.

## Como trabalhar sem Claude Code

- O Claude no chat não vê o computador nem as pastas. Só sabe o que lhe colar ou anexar.
- Para cada tarefa, anexe os ficheiros indicados na secção 6. Não anexe o projecto inteiro: o plano gratuito tem limite de mensagens e de tamanho de conversa.
- Peça a alteração como **ficheiro completo** (para ficheiros pequenos) ou como **bloco "substituir isto por isto"** (para ficheiros grandes, como `global.css` ou `Home.astro`).
- Os comandos são corridos por si no PowerShell. Cole no chat o resultado (sobretudo erros) para o Claude continuar.
- Peça sempre o esforço estimado da tarefa e respostas em português europeu.

## 1. O projecto

- Portfolio bilingue PT/EN do ilustrador Pedro Pires, com 81 ilustrações em 5 categorias.
- Site: https://tiagoapsantos.github.io/pedro-pires-portfolio/
- Repositório (público): https://github.com/tiagoapsantos/pedro-pires-portfolio
- Pasta de trabalho: `E:\Backup-Tiago\Projetos\pedro-pires-portfolio`. Não usar `E:\Projetos` (foi só uma pasta de restauro).
- Tecnologia: Astro 7.4.2, TypeScript, Sharp (imagens), Node 24 ou superior. Base do site: `/pedro-pires-portfolio/`.
- Publicação: cada push para `main` corre `.github/workflows/pages.yml`, que valida e publica no GitHub Pages. **Um push publica o site.**

## 2. Estado actual

- `main` local e remoto no commit `9196f2f` (handoff para Claude Code). Último commit do site: `a229cb2`.
- Homepage (`src/views/Home.astro`), de cima para baixo:
  1. Banner com 5 tiras verticais desencontradas (Alice, gato, retrato, Paris, Drácula). Cada tira liga à categoria da obra na Galeria e desvanece em baixo. Por trás, um brilho ocre sobre fundo carvão.
  2. Linha dourada «ILUSTRAÇÃO · PERSONAGENS · NARRATIVA VISUAL», título «Ilustração que conta histórias» / «Illustration that tells stories», texto curto e botões Ver galeria / Contactar.
  3. «Trabalho seleccionado»: mosaico de 5 obras em filas de 2 + 3.
  4. «Explorar a Galeria»: 3 categorias.
  5. Faixa de contacto «Tem um projecto? Vamos falar.» com o email.
- Todas as secções seguem a largura da barra de navegação.
- Imagem de partilha (WhatsApp, Facebook): `public/images/home/og-home.jpg`, 1200×630.
- Tiras e obras da homepage têm versões 2× (ampliação clássica, sem IA) para ecrãs retina.
- Galeria, Sobre e Contactos não mudaram no redesign.

## 3. Regras a cumprir

- As obras são do Pedro Pires e usadas com autorização. Não as alterar, recortar de forma destrutiva nem gerar versões com IA sem pedido explícito.
- Já foram rejeitados: papel envelhecido, molduras vintage, imagens geradas por IA no lugar das obras.
- Manter: tiras verticais, carvão + dourado, fontes Bebas Neue e Space Grotesk, PT/EN, acessibilidade, movimento reduzido.
- Todo o texto novo tem de existir em PT e EN.
- Não inventar conteúdo sobre o Pedro (bio, clientes, prémios). Só com texto fornecido ou aprovado.
- Não alterar Sobre, contactos ou SEO sem pedido.
- Imagens geradas por scripts: alterar o script, nunca o ficheiro gerado.
- Ficheiro público novo: acrescentar à lista permitida em `scripts/audit-build.mjs`.
- Trabalhar num branch, nunca directamente em `main`.

## 4. Pastas principais

| Pasta / ficheiro | O que tem |
|---|---|
| `src/views/Home.astro` | Homepage completa: HTML e CSS |
| `src/views/About.astro`, `Contact.astro`, `Portfolio.astro` | Outras páginas |
| `src/components/` | `Header`, `Footer`, `Gallery`, `ArtworkCard` |
| `src/layouts/SiteLayout.astro` | `<head>`, título, descrição, `og:image` |
| `src/styles/global.css` | Estilos gerais (linhas longas, minificadas) |
| `src/scripts/gallery.ts` | Filtros e visualizador ampliado |
| `src/data/site.ts` | Textos de navegação, email, Facebook |
| `src/data/artworks.ts`, `artwork-catalogue.json` | Categorias e catálogo das 81 obras |
| `src/data/banner-strips.json`, `home-works.json` | Gerados pelo `prepare-banner.mjs` |
| `scripts/prepare-banner.mjs` | Gera tiras, versões 2× e `og-home.jpg` |
| `scripts/prepare-artworks.mjs` | Gera as imagens da Galeria (`npm run images`) |
| `scripts/audit-build.mjs` | Validação da build e lista de ficheiros permitidos |
| `tests/gallery.test.mjs` | Testes |
| `assets/` | Originais privados e fontes do banner. **Fora do Git. Nunca publicar.** |

## 5. Comandos (PowerShell)

```powershell
Set-Location 'E:\Backup-Tiago\Projetos\pedro-pires-portfolio'
git status -sb
```

Criar um branch antes de mexer:

```powershell
git switch -c nome-da-tarefa
```

Ver o site localmente enquanto edita (abre em http://localhost:4321/pedro-pires-portfolio/):

```powershell
npm.cmd run dev
```

Antes de dar uma tarefa por terminada, correr os quatro e confirmar que nenhum falha:

```powershell
npm.cmd test
npm.cmd run check
npm.cmd run build
npm.cmd run audit:build
```

Regenerar tiras, versões 2× e imagem de partilha (depois de mudar `prepare-banner.mjs` ou as fontes em `assets\banner-source\`):

```powershell
node scripts/prepare-banner.mjs
```

Guardar e publicar, só quando quiser pôr o site online:

```powershell
git add <ficheiros alterados>
git commit -m "Descrição curta da alteração"
git switch main
git merge --ff-only nome-da-tarefa
git push origin main
```

Depois do push, confirmar em https://github.com/tiagoapsantos/pedro-pires-portfolio/actions que a execução fica verde. Abrir o site com Ctrl+F5.

Se `npm.cmd` falhar por falta de dependências, correr uma vez `npm.cmd ci`.

## 6. O que anexar por tipo de tarefa

| Tarefa | Anexar |
|---|---|
| Mudar a homepage (texto, layout, cores) | `src/views/Home.astro` |
| Mudar o banner ou recortes das tiras | `scripts/prepare-banner.mjs` e `src/views/Home.astro` |
| Cabeçalho ou rodapé | `src/components/Header.astro` ou `Footer.astro` e `src/data/site.ts` |
| Galeria e filtros | `src/components/Gallery.astro`, `ArtworkCard.astro`, `src/scripts/gallery.ts` |
| Página Sobre / Contactos | `src/views/About.astro` ou `Contact.astro` |
| Título, descrição, partilha | `src/layouts/SiteLayout.astro` e `src/pages/[...slug].astro` |
| Estilos gerais | só o excerto relevante de `src/styles/global.css` |
| Imagem pública nova | `scripts/audit-build.mjs` |
| Erro num comando | o texto completo do erro |

## 7. Avisos práticos

- Não editar ficheiros com acentos usando `Set-Content` ou `Get-Content -Raw` no PowerShell 5.1: estraga os acentos. Usar o VS Code ou o Bloco de Notas (guardar em UTF-8).
- O WhatsApp guarda a pré-visualização dos links em cache. Para forçar a nova: partilhar com `?v=2` no fim do link, ou usar «Scrape Again» em https://developers.facebook.com/tools/debug/
- O GitHub Pages pode mostrar a versão antiga até 10 minutos. Ctrl+F5 resolve no seu browser.
- `public/images/home/mockup-right-edge.webp` e `painted-edges.webp` não são usados e ficam fora do Git de propósito.

## 8. Ideias pendentes

1. Página Sobre com bio real (precisa de texto do Pedro).
2. Tiras no telemóvel: hoje cada uma tem cerca de 65 px a 375 px. Hipóteses: 3 tiras maiores ou deslizamento horizontal.
3. Mais variedade no mosaico (4 de 5 obras são retratos quentes).
4. Descrição própria para cada página (homepage e Sobre usam a mesma).
5. `robots.txt` na raiz do domínio `tiagoapsantos.github.io` (pertence ao portfolio pessoal).
6. Remover a lista `featuredArtworks` em `src/data/artworks.ts`, que já não é usada, e o teste correspondente.

## 9. Projecto relacionado

O portfolio pessoal do Tiago (`E:\Backup-Tiago\Projetos\portfolio`, https://tiagoapsantos.github.io/) tem o Pedro Pires como projecto em destaque. Se a homepage do Pedro mudar de forma visível, actualizar lá as capturas: `public/images/projects/pedro-pires/`, `public/images/projects/galeria/pedro-pires-home-*.webp` e `public/images/projects/thumbnails/pedro-pires/`.

## 10. Voltar ao Claude Code (conta Pro)

1. No Claude Code, abrir a pasta `E:\Backup-Tiago\Projetos\pedro-pires-portfolio`.
2. O Claude Code lê sozinho o `CLAUDE.md`. Pedir-lhe para ler também `HANDOFF_CLAUDE_CODE.md` (mais detalhado) e este ficheiro.
3. Dizer o que foi feito entretanto no chat, ou deixá-lo ver com `git log`.
