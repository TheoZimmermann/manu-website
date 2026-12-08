import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Site 100 % statique : tout le contenu est lu au build, aucune API serveur.
  // Le build produit un dossier `out/` déployable tel quel (Cloudflare Workers Assets).
  output: 'export',
  images: { unoptimized: true },
}

export default nextConfig
