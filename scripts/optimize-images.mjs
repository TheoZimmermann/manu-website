/**
 * Optimisation des images du site — à relancer quand on ajoute une photo :
 *   node scripts/optimize-images.mjs
 *
 * Redimensionne selon la taille réelle d'affichage (×2 pour le retina) et
 * convertit en WebP. Remplace les originaux (l'historique git les conserve).
 * Génère aussi public/og-image.jpg (1200×630) pour les partages réseaux sociaux.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const IMG_DIR = path.join(process.cwd(), 'public', 'img')

const jobs = [
  { file: 'dogs/athena.jpeg', width: 840, quality: 72 },
  { file: 'dogs/azor.jpeg', width: 840, quality: 72 },
  { file: 'dogs/bianca.jpeg', width: 840, quality: 72 },
  { file: 'dogs/eddy.jpeg', width: 840, quality: 72 },
  { file: 'dogs/maika.jpeg', width: 840, quality: 72 },
  { file: 'dogs/sky.jpeg', width: 840, quality: 72 },
  // Photos : la plus grande affichage est la photo hero (~560px → 1120px retina)
  { file: 'photos/bloown_friends_lake.jpeg', width: 1000, quality: 74 },
  { file: 'photos/bloown_friends_woods.jpeg', width: 900, quality: 74 },
  { file: 'photos/bloown_autumn.jpeg', width: 900, quality: 74 },
  { file: 'photos/manu_chilling_with_dogs.jpeg', width: 900, quality: 74 },
  { file: 'photos/dogs_hanging_around.jpeg', width: 900, quality: 74 },
  { file: 'photos/dogs_in_river.jpeg', width: 800, quality: 74 },
  // Mascotte 3D : affichée max 384px → 768px retina
  { file: 'avatars/bloown_3d.png', width: 768, quality: 80 },
]

let totalBefore = 0
let totalAfter = 0

for (const { file, width, quality } of jobs) {
  const src = path.join(IMG_DIR, file)
  const out = src.replace(/\.(jpe?g|png)$/, '.webp')
  const before = (await fs.stat(src)).size
  await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality }).toFile(out)
  const after = (await fs.stat(out)).size
  totalBefore += before
  totalAfter += after
  await fs.rm(src)
  console.log(`${file} → ${path.basename(out)}  ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB`)
}

// — Image Open Graph 1200×630 à partir de la photo rivière + bandeau texte —
const ogText = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="410" width="1200" height="220" fill="#0F4927" opacity="0.82"/>
    <text x="600" y="505" text-anchor="middle" font-family="Georgia, serif" font-size="58" font-weight="bold" fill="#ffffff">Manu &amp; Dogs</text>
    <text x="600" y="565" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="#D9E8DC">Promeneur de chiens — Lausanne &amp; Ouest lausannois</text>
  </svg>
`)

await sharp(path.join(IMG_DIR, 'photos/dogs_in_river.webp'))
  .resize(1200, 630, { fit: 'cover' })
  .composite([{ input: ogText, top: 0, left: 0 }])
  .jpeg({ quality: 82 })
  .toFile(path.join(process.cwd(), 'public', 'og-image.jpg'))

console.log(`og-image.jpg générée (1200×630)`)
console.log(`Total photos : ${(totalBefore / 1024 / 1024).toFixed(1)}MB → ${(totalAfter / 1024 / 1024).toFixed(1)}MB`)
