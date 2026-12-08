---
# ============================================================
# Contenu global du site — SEO, navigation, en-tête, pied de page
# Modifiez ce fichier, puis commitez : le site est reconstruit
# automatiquement et publié sur Cloudflare.
# ============================================================

# Métadonnées pour Google et les réseaux sociaux
# (affichées dans les résultats Google : mot-clé géographique d'abord,
# marque à la fin ; description ~150-160 caractères)
metadata:
  title: Promeneur de chiens à Lausanne & Crissier | Manu & Dogs
  description: >-
    Promenades en petits groupes en pleine nature et garde familiale à
    domicile à Crissier, près de Lausanne. Première rencontre offerte et
    sans engagement.

# Numéro WhatsApp — utilisé partout sur le site ({number} dans les textes)
whatsapp:
  number: +41 78 687 50 49
  # Message pré-rempli du bouton WhatsApp de l'en-tête
  contactPrefill: Bonjour Manu, je souhaiterais des renseignements pour mon chien.

instagram:
  url: https://instagram.com/manu_and_dogs

# Liens du menu de navigation (dans l'ordre d'affichage)
nav:
  - id: a-propos
    href: '#a-propos'
    label: À propos
  - id: promenades
    href: '#promenades'
    label: Promenades
  - id: garde
    href: '#garde'
    label: Garde
  - id: reguliers
    href: '#reguliers'
    label: Les Réguliers
  - id: contact
    href: '#contact'
    label: Contact

footer:
  # Bloc d'appel à l'action en pied de page
  ctaHeading: Offrez à votre chien l’attention qu’il mérite.
  ctaText: >-
    Des balades régulières en pleine nature et une garde chaleureuse à la
    maison. Premier échange offert pour faire connaissance avec vous et votre
    chien.
  ctaButtonLabel: Discuter sur WhatsApp
  ctaWaPrefill: Bonjour Manu, j'aimerais faire une première rencontre.

  # Colonnes de liens du pied de page
  categories:
    - title: Prestations
      links:
        - { href: '#promenades', label: Promenades collectives }
        - { href: '#promenades', label: Balades individuelles }
        - { href: '#garde', label: Garde familiale de jour }
        - { href: '#garde', label: Pension vacances & week-ends }
    - title: La Troupe
      links:
        - { href: '#reguliers', label: Les Réguliers }
        - { href: '#a-propos', label: À propos de Manu }
        - { href: '#a-propos', label: Philosophie & Sécurité }

  # Icônes disponibles : whatsapp, instagram
  socials:
    - name: WhatsApp
      icon: whatsapp
      waPrefill: Bonjour Manu !
    - name: Instagram
      icon: instagram
      url: https://instagram.com/manu_and_dogs

  # {year} est remplacé par l'année en cours à la construction du site
  fineprint: © {year} Manu & Dogs. Tous droits réservés.

---
