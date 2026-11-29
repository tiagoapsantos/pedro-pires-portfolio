// Gera as tiras verticais do banner da Homepage a partir das fontes privadas
// em assets/banner-source/ (ignoradas pelo Git). As fontes nunca são alteradas.
// Uso: node scripts/prepare-banner.mjs
import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SOURCE = 'assets/banner-source';
const OUT = 'public/images/home/strips';
const ASPECT = 0.46; // largura / altura de cada tira
const UPSCALE = 2; // factor da versão grande

// Recortes em píxeis da imagem original: centro horizontal (cx), topo e altura.
export const strips = [
  { id: 'alice', file: '1.webp', cx: 718, top: 120, height: 864 },
  { id: 'gato', file: '2.webp', cx: 527, top: 150, height: 984 },
  { id: 'retrato', file: '3.webp', cx: 223, top: 0, height: 709 },
  { id: 'paris', file: '4.webp', cx: 446, top: 0, height: 720 },
  { id: 'dracula', file: '6.webp', cx: 340, top: 180, height: 765 },
];

await mkdir(OUT, { recursive: true });
const manifest = [];
for (const s of strips) {
  const input = sharp(path.join(SOURCE, s.file));
  const meta = await input.metadata();
  const width = Math.round(s.height * ASPECT);
  const left = Math.min(Math.max(0, Math.round(s.cx - width / 2)), meta.width - width);
  const crop = sharp(path.join(SOURCE, s.file)).extract({ left, top: s.top, width, height: s.height });
  const cropped = await crop.png().toBuffer();
  // Versão grande: ampliação 2× (Lanczos) com nitidez leve, para ecrãs de alta densidade.
  // Não acrescenta detalhe inventado; apenas interpola e realça contornos existentes.
  const bigW = width * UPSCALE;
  await sharp(cropped)
    .resize({ width: bigW, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.8, m1: 0.6, m2: 1.2 })
    .webp({ quality: 86 })
    .toFile(`${OUT}/${s.id}.webp`);
  // Versão pequena: recorte à resolução original.
  await sharp(cropped).webp({ quality: 84 }).toFile(`${OUT}/${s.id}-sm.webp`);
  manifest.push({ id: s.id, width: bigW, height: s.height * UPSCALE, smWidth: width });
}
await writeFile(`src/data/banner-strips.json`, JSON.stringify(manifest, null, 2) + '\n');
console.log(manifest);

// Obras da Homepage abaixo do banner (mosaico e Explorar): versão 2× a partir dos
// originais privados. As variantes da Galeria em images/artworks/ não são tocadas.
const HOME_WORKS = ['digital-05', 'digital-09', 'children-19', 'children-17', 'watercolour-19', 'children-14', 'watercolour-18', 'digital-15'];
const HOME_OUT = 'public/images/home/works';
const sources = JSON.parse(await readFile('assets/artwork-sources.json', 'utf8'));
await mkdir(HOME_OUT, { recursive: true });
const homeWorks = {};
for (const id of HOME_WORKS) {
  const entry = sources.find(item => item.id === id);
  const meta = await sharp(entry.source).metadata();
  const bigW = meta.width * UPSCALE;
  await sharp(entry.source)
    .rotate()
    .resize({ width: bigW, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.8, m1: 0.6, m2: 1.2 })
    .webp({ quality: 84 }) // o Sharp remove EXIF e restantes metadados por omissão
    .toFile(`${HOME_OUT}/${id}.webp`);
  homeWorks[id] = { src: `/images/home/works/${id}.webp`, width: bigW };
}
await writeFile('src/data/home-works.json', JSON.stringify(homeWorks, null, 2) + '\n');
console.log(homeWorks);
