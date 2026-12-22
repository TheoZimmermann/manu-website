import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Site 100 % statique : tout le contenu est lu au build, aucune API serveur.
  // Le build produit un dossier `out/` déployable tel quel (Cloudflare Workers Assets).
  output: 'export',
  images: { unoptimized: true },
  // URLs avec slash final (cohérent avec html_handling: force-trailing-slash
  // côté Cloudflare) — canonicals, og:url et sitemap en ressortent avec un /.
  trailingSlash: true,
}

export default nextConfig
