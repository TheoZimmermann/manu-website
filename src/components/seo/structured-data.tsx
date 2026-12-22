const SITE_URL = 'https://manu-and-dogs.ch'

// Communes desservies — identiques à la liste visible de la section « Zone desservie »
const COMMUNES = [
  'Lausanne',
  'Le Mont-sur-Lausanne',
  'Belmont-sur-Lausanne',
  'Cheseaux-sur-Lausanne',
  'Romanel-sur-Lausanne',
  'Crissier',
  'Prilly',
  'Jouxtens-Mézery',
  'Renens',
  'Chavannes-près-Renens',
  'Villars-Sainte-Croix',
  'Ecublens',
  'Bussigny',
  'Denges',
  'Préverenges',
  'Saint-Sulpice',
  'Lonay',
  'Echandens',
  'Bremblens',
  'Aclens',
  'Romanel-sur-Morges',
  'Echichens',
  'Vufflens-la-Ville',
  'Gollion',
]

// sameAs : étendre ce tableau avec l'URL Google Business Profile quand elle existe
const SAME_AS = ['https://instagram.com/manu_and_dogs']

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
      logo: `${SITE_URL}/apple-touch-icon.png`,
      telephone: '+41786875049',
      email: 'manu.barchichat@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Crissier',
        postalCode: '1023',
        addressCountry: 'CH',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 46.5536,
        longitude: 6.5713,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:00',
          closes: '18:00',
        },
      ],
      priceRange: '35.- – 70.- CHF',
      areaServed: COMMUNES.map((name) => ({ '@type': 'City', name })),
      founder: { '@type': 'Person', name: 'Emmanuel Barchichat' },
      sameAs: SAME_AS,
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
      areaServed: COMMUNES.map((name) => ({ '@type': 'City', name })),
      description:
        'Balades quotidiennes en pleine nature en petits groupes de 4 à 5 chiens maximum, pour une vigilance constante et une vraie complicité.',
      offers: { '@type': 'Offer', price: '35', priceCurrency: 'CHF' },
    },
    {
      '@type': 'Service',
      name: 'Promenade individuelle de chien',
      serviceType: 'Promenade individuelle de chien',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: COMMUNES.map((name) => ({ '@type': 'City', name })),
      description:
        'Balades individuelles adaptées au tempérament et aux habitudes de votre chien, dans la forêt et en pleine nature.',
      offers: { '@type': 'Offer', price: '35', priceCurrency: 'CHF' },
    },
    {
      '@type': 'Service',
      name: 'Garde familiale de chiens à domicile',
      serviceType: 'Garde de chiens à domicile',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: COMMUNES.map((name) => ({ '@type': 'City', name })),
      description:
        'Garde familiale de jour sans box : vie au salon, paniers douillets et nombreuses sorties, avec un compte-rendu régulier en photos et vidéos.',
      offers: { '@type': 'Offer', price: '50', priceCurrency: 'CHF' },
    },
    {
      '@type': 'Service',
      name: 'Pension pour chiens : vacances et week-ends',
      serviceType: 'Pension pour chiens',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: COMMUNES.map((name) => ({ '@type': 'City', name })),
      description:
        'Pension chaleureuse en famille d’accueil pour les vacances et les week-ends de votre chien, sans stress et sans box.',
      offers: { '@type': 'Offer', price: '70', priceCurrency: 'CHF' },
    },
  ],
}

/** Script JSON-LD injecté dans le HTML prérendu (lu par les moteurs). */
export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
}
