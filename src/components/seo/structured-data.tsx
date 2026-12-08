const SITE_URL = 'https://manu-and-dogs.ch'

/**
 * Données structurées schema.org pour le référencement local (Lausanne /
 * Ouest lausannois). Chaque fait doit rester cohérent avec le contenu
 * visible du site — mettre à jour ici si les prestations changent.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#business`,
      name: 'Manu & Dogs',
      description:
        'Promeneur de chiens à Crissier, près de Lausanne : promenades collectives en petits groupes (4 à 5 chiens maximum), balades individuelles et garde familiale à domicile.',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og-image.jpg`,
      telephone: '+41786875049',
      email: 'manu.barchichat@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Crissier',
        postalCode: '1023',
        addressCountry: 'CH',
      },
      areaServed: [
        { '@type': 'City', name: 'Crissier' },
        { '@type': 'City', name: 'Lausanne' },
        { '@type': 'AdministrativeArea', name: 'Ouest lausannois' },
      ],
      founder: { '@type': 'Person', name: 'Manu' },
      sameAs: ['https://instagram.com/manu_and_dogs'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: '+41786875049',
        availableLanguage: ['fr'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Manu & Dogs',
      inLanguage: 'fr-CH',
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@type': 'Service',
      name: 'Promenade collective de chiens',
      serviceType: 'Promenade collective de chiens',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: [
        { '@type': 'City', name: 'Crissier' },
        { '@type': 'City', name: 'Lausanne' },
      ],
      description:
        'Balades quotidiennes en pleine nature en petits groupes de 4 à 5 chiens maximum, pour une vigilance constante et une vraie complicité.',
    },
    {
      '@type': 'Service',
      name: 'Promenade individuelle de chien',
      serviceType: 'Promenade individuelle de chien',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: [
        { '@type': 'City', name: 'Crissier' },
        { '@type': 'City', name: 'Lausanne' },
      ],
      description:
        'Balades individuelles adaptées au tempérament et aux habitudes de votre chien, dans la forêt et en pleine nature.',
    },
    {
      '@type': 'Service',
      name: 'Garde familiale de chiens à domicile',
      serviceType: 'Garde de chiens à domicile',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: [
        { '@type': 'City', name: 'Crissier' },
        { '@type': 'City', name: 'Lausanne' },
      ],
      description:
        'Garde familiale de jour sans box : vie au salon, paniers douillets et nombreuses sorties, avec un compte-rendu régulier en photos et vidéos.',
    },
    {
      '@type': 'Service',
      name: 'Pension pour chiens — vacances et week-ends',
      serviceType: 'Pension pour chiens',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: [
        { '@type': 'City', name: 'Crissier' },
        { '@type': 'City', name: 'Lausanne' },
      ],
      description:
        'Pension chaleureuse en famille d’accueil pour les vacances et les week-ends de votre chien, sans stress et sans box.',
    },
  ],
}

/** Script JSON-LD injecté dans le HTML prérendu (lu par les moteurs). */
export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
}
