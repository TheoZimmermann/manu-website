---
# ============================================================
# Contenu global du site — SEO, navigation, en-tête, pied de page
# Modifiez ce fichier, puis commitez : le site est reconstruit
# automatiquement et publié sur GitHub Pages.
# ============================================================

# Métadonnées pour Google et les réseaux sociaux
metadata:
  title: Garde et promenade de chiens, Crissier Lausanne | Manu & Dogs
  description: >-
    Promenades en forêt en petits groupes (4 à 5 chiens) et pension familiale
    sans box à Crissier, près de Lausanne. Première rencontre offerte.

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
    href: '/#a-propos'
    label: À propos
  - id: promenades
    href: '/#promenades'
    label: Promenades
  - id: garde
    href: '/#garde'
    label: Garde
  - id: reguliers
    href: '/#reguliers'
    label: Les Réguliers
  - id: tarifs
    href: '/#tarifs'
    label: Tarifs
  - id: contact
    href: '/#contact'
    label: Contact

footer:
  # Bloc d'appel à l'action en pied de page
  ctaHeading: Offrez à votre chien l’attention qu’il mérite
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
        - { href: '/#promenades', label: Promenades collectives }
        - { href: '/#promenades', label: Balades sur-mesures }
        - { href: '/#garde', label: Garde familiale de jour }
        - { href: '/#garde', label: Pension vacances & week-ends }
        - { href: '/#tarifs', label: Tarifs }
    - title: Zones desservies
      links:
        - { href: '/promenade-chien/crissier/', label: Crissier }
        - { href: '/promenade-chien/renens/', label: Renens }
        - { href: '/promenade-chien/lausanne-ouest/', label: Lausanne-Ouest }
        - { href: '/#zone', label: Zone desservie }
    - title: La Meute
      links:
        - { href: '/#reguliers', label: Les Réguliers }
        - { href: '/#a-propos', label: À propos de Manu }
        - { href: '/#a-propos', label: Philosophie & Sécurité }
        - { href: '/faq/', label: FAQ }
        - { href: '/conditions-generales/', label: Conditions générales (CGS) }
        - { href: '/mentions-legales/', label: Mentions légales }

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
