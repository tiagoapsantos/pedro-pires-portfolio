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

// Imagem de partilha (WhatsApp, Facebook, etc.): 1200×630 em JPEG, com as cinco
// tiras desencontradas sobre carvão, o mesmo brilho quente e o desvanecimento da Homepage.
const OG = { width: 1200, height: 630, file: 'public/images/home/og-home.jpg' };
{
  const stripH = 480, gap = 14, offsets = [40, 0, 28, 10, 48];
  const stripW = Math.round(stripH * ASPECT);
  const totalW = stripW * strips.length + gap * (strips.length - 1);
  const x0 = Math.round((OG.width - totalW) / 2);
  const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${stripW}" height="${stripH}"><defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#f)"/></svg>`);
  const layers = [];
  for (const [index, s] of strips.entries()) {
    const tile = await sharp(`${OUT}/${s.id}.webp`).resize(stripW, stripH, { fit: 'cover', position: 'attention' })
      .composite([{ input: fade, blend: 'dest-in' }]).png().toBuffer();
    layers.push({ input: tile, left: x0 + index * (stripW + gap), top: 42 + offsets[index] });
  }
  const glow = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${OG.width}" height="${OG.height}"><defs><radialGradient id="g" cx=".5" cy=".38" r=".62"><stop offset="0" stop-color="#5a3d1c" stop-opacity=".55"/><stop offset="1" stop-color="#101112" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="#101112"/><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
  await sharp(glow).composite(layers).flatten({ background: '#101112' }).jpeg({ quality: 82, mozjpeg: true }).toFile(OG.file);
  console.log('og', OG.file);
}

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
