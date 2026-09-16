import Image from 'next/image'

import { ButtonLink, PlainButtonLink } from '@/components/elements/button'
import { Container } from '@/components/elements/container'
import { Section } from '@/components/elements/section'
import { ArrowNarrowRightIcon } from '@/components/icons/arrow-narrow-right-icon'
import { CheckmarkIcon } from '@/components/icons/checkmark-icon'
import { ClockIcon } from '@/components/icons/clock-icon'
import { HeartIcon } from '@/components/icons/heart-icon'
import { HomeIcon } from '@/components/icons/home-icon'
import { MailIcon } from '@/components/icons/mail-icon'
import { MapPinIcon } from '@/components/icons/map-pin-icon'
import { ShieldExclamationIcon } from '@/components/icons/shield-exclamation-icon'
import { InstagramIcon } from '@/components/icons/social/instagram-icon'
import { WhatsAppIcon } from '@/components/icons/social/whatsapp-icon'
import { SparklesIcon } from '@/components/icons/sparkles-icon'
import { DogSlider } from '@/components/sections/dog-slider'

export default function Page() {
  return (
    <>
      {/* 1. Hero Section - Immersed in Primary Forest Green (#2E4A3F) with Bold White & Orange */}
      <section id="hero" className="relative overflow-hidden bg-primary-600 py-16 text-white sm:py-24">
        {/* Dog filigrane watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full max-w-2xl translate-x-1/4 opacity-[0.07]"
        >
          <svg
            viewBox="0 0 247 124"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full object-contain"
          >
            <path
              d="M173.355 25.6564C175.157 23.5165 177.466 21.7424 180.324 21.2104L180.324 21.2095C183.846 20.5528 187.252 21.2478 189.827 22.8195C191.672 23.9455 193.19 25.5993 193.895 27.5982C196.861 27.0509 199.894 27.0245 202.855 27.5222C203.575 25.4608 205.165 23.7306 207.038 22.5292C209.65 20.8532 213.122 19.9739 216.673 20.4953C219.551 20.917 221.89 22.6133 223.721 24.6947C225.553 26.7787 227.002 29.3875 228.108 31.959C229.219 34.5427 230.021 37.1759 230.526 39.3772C231.008 41.4815 231.281 43.4584 231.154 44.6184C231.019 45.8457 230.277 46.8852 229.49 47.6392C228.66 48.4344 227.566 49.1235 226.311 49.6262C225.763 49.8457 225.177 50.0321 224.558 50.1776C225.242 53.0283 225.602 55.9533 225.627 58.898L225.627 58.9069C225.656 66.1598 222.529 71.8994 217.476 75.8074C212.478 79.6729 205.695 81.682 198.379 81.8258C191.064 81.9695 184.252 80.2286 179.205 76.5455C174.094 72.8164 170.918 67.1751 170.89 59.9187C170.875 56.9089 171.173 53.9032 171.776 50.9497C171.521 50.8766 171.272 50.7966 171.031 50.7097C169.766 50.254 168.656 49.6031 167.809 48.8311C167.005 48.0976 166.243 47.0697 166.097 45.8335C165.961 44.6773 166.219 42.6924 166.684 40.5723C167.17 38.3535 167.951 35.692 169.039 33.0692C170.124 30.4581 171.548 27.8019 173.355 25.6564ZM181.069 25.2085C179.461 25.5077 177.917 26.554 176.465 28.277C175.018 29.9947 173.786 32.2433 172.796 34.6289C171.81 37.0029 171.098 39.4311 170.656 41.4441C170.206 43.4984 170.094 44.8692 170.133 45.3214C170.146 45.3466 170.226 45.5298 170.55 45.8249C170.947 46.1866 171.574 46.5815 172.41 46.8826C174.065 47.4787 176.386 47.6517 178.962 46.638C182.246 45.3439 184.114 42.7679 185.186 39.7899C185.566 38.733 186.731 38.1841 187.788 38.5643C188.845 38.9445 189.393 40.1099 189.013 41.1668C187.678 44.8778 185.143 48.5744 180.452 50.4226C178.856 51.0509 177.298 51.3568 175.834 51.419C175.238 54.2108 174.944 57.0545 174.957 59.9011L174.957 59.903C174.981 65.8405 177.516 70.278 181.603 73.2598C185.752 76.2877 191.622 77.8904 198.299 77.7592C204.973 77.6281 210.843 75.7952 214.987 72.5896C219.077 69.4263 221.583 64.8643 221.559 58.9231C221.534 56.0637 221.157 53.2268 220.44 50.4748C219.298 50.3791 218.106 50.1337 216.889 49.7039L216.888 49.7038C212.072 48.0004 209.864 44.2831 208.539 40.7301C208.147 39.6776 208.682 38.506 209.735 38.1136C210.787 37.7214 211.958 38.2567 212.35 39.3091C213.484 42.3491 215.063 44.7436 218.244 45.8688C220.812 46.7759 223.133 46.5178 224.798 45.8506C225.638 45.514 226.272 45.0892 226.676 44.7019C227.015 44.3776 227.097 44.1775 227.112 44.1483C227.15 43.7033 227.03 42.3341 226.561 40.2859C226.104 38.2926 225.373 35.8963 224.371 33.5655C223.363 31.2225 222.118 29.0315 220.666 27.3807C219.212 25.7274 217.678 24.7538 216.083 24.5201C213.54 24.1464 211.052 24.7868 209.234 25.9532C207.372 27.1472 206.506 28.6689 206.511 29.9349L206.521 32.5686L203.97 31.9129C200.329 30.977 196.487 31.0097 192.824 32.0118L190.264 32.7119L190.253 30.0577C190.248 28.7575 189.424 27.3385 187.709 26.2915C186.015 25.2581 183.633 24.7304 181.069 25.2085ZM208.885 57.4133C208.881 56.2903 209.788 55.3763 210.911 55.3718C212.034 55.3674 212.948 56.2744 212.953 57.3976L212.959 58.979C212.963 60.102 212.056 61.016 210.933 61.0205C209.81 61.0249 208.896 60.1179 208.891 58.9947L208.885 57.4133ZM201.939 62.6641C203.28 62.6378 203.98 64.2481 203.042 65.2069C202.509 65.7515 202.071 66.195 201.954 66.3042C201.804 66.4426 201.141 67.1185 200.421 67.8565C199.262 69.0455 197.357 69.0736 196.168 67.914C195.268 67.0367 194.449 66.2384 193.571 65.3822C192.618 64.4528 193.258 62.8345 194.589 62.8084L198.294 62.7356L201.939 62.6641ZM183.55 57.9116C183.546 56.7884 184.453 55.8741 185.576 55.8696C186.699 55.8652 187.614 56.7722 187.618 57.8954L187.624 59.4768C187.628 60.5998 186.722 61.5137 185.599 61.5183C184.475 61.5227 183.561 60.6157 183.557 59.4925L183.55 57.9116Z"
              fill="white"
            />
          </svg>
        </div>

        {/* Subtle warm glow accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 -z-10 size-96 rounded-full bg-secondary-500/10 blur-3xl"
        />

        <Container className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex flex-1 flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white shadow-2xs">
              <span className="size-2 rounded-full bg-secondary-500" />
              Service de garde familiale &amp; promenades en nature
            </div>

            {/* Big Bold White / Orange Title with Bulky Font */}
            <h1 className="font-display text-4xl leading-tight text-white sm:text-6xl sm:leading-none drop-shadow-sm">
              Une présence attentive et{' '}
              <span className="text-secondary-400">bienveillante</span>{' '}
              pour votre chien.
            </h1>

            <p className="max-w-xl text-lg/8 font-normal text-primary-100">
              Des balades ressourçantes en pleine nature et une pension familiale chaleureuse sans cage ni box. Manu
              veille sur votre compagnon avec douceur, patience et professionnalisme.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 font-sans">
              {/* Big Bold Orange CTA */}
              <ButtonLink
                href="https://wa.me/41791234567?text=Bonjour%20Manu,%20je%20souhaiterais%20faire%20une%20première%20rencontre%20pour%20mon%20chien."
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="bg-secondary-500 font-bold text-surface-950 shadow-lg hover:bg-secondary-400"
              >
                <WhatsAppIcon className="size-4 text-surface-950" />
                Réserver une rencontre
              </ButtonLink>

              <PlainButtonLink href="#promenades" size="lg" className="font-semibold text-white hover:text-secondary-300">
                Découvrir les prestations <ArrowNarrowRightIcon />
              </PlainButtonLink>
            </div>

            <p className="text-xs font-medium text-primary-200">
              Première rencontre d&apos;adaptation offerte et sans aucun engagement.
            </p>
          </div>

          <div className="relative flex flex-1">
            <div className="relative w-full overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2.5 shadow-2xl backdrop-blur-xs">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="/img/photos/dogs_hero.jpeg"
                  alt="Deux chiens profitant d'une balade paisible en plein air"
                  width={1200}
                  height={900}
                  priority
                  className="aspect-4/3 size-full object-cover"
                />
              </div>
              <div className="absolute right-6 bottom-6 rounded-xl border border-white/20 bg-surface-950/90 px-4 py-2 text-xs font-bold text-white shadow-md backdrop-blur-md">
                Environnement 100% familial &bull; Zéro cage
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Reassurance Strip - Deep Pine Background with White & Orange Accents */}
      <section className="border-y border-primary-700/80 bg-primary-700 py-6 text-white">
        <Container>
          <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-white sm:grid-cols-4 sm:text-sm">
            <div className="flex items-center gap-2.5">
              <ShieldExclamationIcon className="size-5 shrink-0 text-secondary-400" />
              <span>Assurance professionnelle</span>
            </div>
            <div className="flex items-center gap-2.5">
              <HeartIcon className="size-5 shrink-0 text-secondary-400" />
              <span>Premiers secours canins</span>
            </div>
            <div className="flex items-center gap-2.5">
              <SparklesIcon className="size-5 shrink-0 text-secondary-400" />
              <span>Photos &amp; vidéos quotidiennes</span>
            </div>
            <div className="flex items-center gap-2.5">
              <HomeIcon className="size-5 shrink-0 text-secondary-400" />
              <span>Accueil exclusif au foyer</span>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Presentation Section (À propos) on Light Gray/White Background (#F5F5F5) */}
      <Section
        id="a-propos"
        eyebrow={<span className="text-secondary-600 font-bold tracking-wider uppercase text-xs">À propos de Manu</span>}
        headline={<span className="font-display text-primary-600">Une approche sereine, fondée sur la confiance et l&apos;écoute.</span>}
        subheadline="Chaque chien possède son tempérament, sa sensibilité et ses habitudes. Je prends le temps de comprendre son langage pour lui garantir des journées détendues et équilibrées."
        className="bg-surface-100"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center font-sans">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-surface-300 bg-white p-2 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1000&q=80"
                alt="Manu partageant un moment de calme avec un chien"
                width={1000}
                height={1200}
                className="aspect-4/5 size-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:pl-6">
            <div className="flex flex-col gap-4 text-base/7 text-surface-700">
              <p>
                Pratiquant une éducation positive bienveillante, j&apos;accorde une priorité absolue à la sécurité et à
                l&apos;harmonie des petits groupes. Pas de meute surchargée : un effectif volontairement restreint
                permet une vigilance constante et des liens d&apos;attachement sincères avec chaque animal.
              </p>
              <p>
                Que ce soit pour une balade stimulante en forêt ou pour un séjour prolongé pendant vos vacances, votre
                compagnon est accueilli comme un membre de la famille.
              </p>
            </div>

            {/* Stat Cards in Deep Forest Green with Bold White & Orange Numbers */}
            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-primary-700 bg-primary-600 p-5 text-white shadow-xs">
                <p className="font-display text-3xl text-white">3-4 max</p>
                <p className="mt-1 text-xs/5 text-primary-100 font-sans">
                  Chiens par promenade collective pour une vigilance continue.
                </p>
              </div>
              <div className="rounded-2xl border border-primary-700 bg-primary-600 p-5 text-white shadow-xs">
                <p className="font-display text-3xl text-secondary-400">0 cage</p>
                <p className="mt-1 text-xs/5 text-primary-100 font-sans">
                  Vie au salon, paniers douillets et jardin clos sécurisé.
                </p>
              </div>
              <div className="rounded-2xl border border-primary-700 bg-primary-600 p-5 text-white shadow-xs">
                <p className="font-display text-3xl text-white">100%</p>
                <p className="mt-1 text-xs/5 text-primary-100 font-sans">
                  Transparence et compte-rendu photos/vidéos au quotidien.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Prestations - Rubrique Promenades - Immersed in Primary Green Background */}
      <section id="promenades" className="bg-primary-600 py-16 text-white sm:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-3xl flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary-400">
              Prestation Promenades
            </span>
            <h2 className="font-display text-3xl leading-tight text-white sm:text-5xl">
              Des balades adaptées au rythme de chaque chien.
            </h2>
            <p className="text-base/7 text-primary-100">
              Sentiers forestiers, espaces ouverts et stimulation olfactive naturelle. Votre chien se dépense en toute
              sérénité avec des copains compatibles.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 font-sans">
            {/* Card 1 in Deep Pine Container with Bold White & Orange Details */}
            <div className="flex flex-col justify-between rounded-3xl border border-primary-500/30 bg-primary-700/80 p-8 text-white shadow-lg backdrop-blur-xs">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-secondary-500 text-surface-950">
                    <MapPinIcon className="size-6" />
                  </div>
                  <span className="rounded-full bg-secondary-500/20 px-3 py-1 text-xs font-bold text-secondary-300">
                    La formule star
                  </span>
                </div>

                <h3 className="font-display text-2xl text-white">
                  Promenade Collective en Forêt
                </h3>

                <p className="text-sm/6 text-primary-100">
                  Idéale pour les chiens sociables qui apprécient la dynamique de groupe, les jeux et l&apos;exploration
                  partagée en pleine nature.
                </p>

                <ul role="list" className="mt-2 flex flex-col gap-2.5 text-sm/6 text-primary-100">
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Environ 1h30 de balade active et stimulante</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Petits groupes harmonieux de 3 à 4 chiens max</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Prise en charge et retour à domicile en véhicule sécurisé</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Pattes nettoyées et brossage doux au retour</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-primary-600 pt-6">
                <ButtonLink
                  href="https://wa.me/41791234567?text=Bonjour%20Manu,%20je%20suis%20intéressé(e)%20par%20les%20balades%20collectives."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-secondary-500 font-bold text-surface-950 hover:bg-secondary-400 shadow-md"
                >
                  Réserver une balade collective
                </ButtonLink>
              </div>
            </div>

            {/* Card 2 in Deep Pine Container */}
            <div className="flex flex-col justify-between rounded-3xl border border-primary-500/30 bg-primary-700/80 p-8 text-white shadow-lg backdrop-blur-xs">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-white text-primary-600">
                    <ClockIcon className="size-6" />
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                    Rythme personnalisé
                  </span>
                </div>

                <h3 className="font-display text-2xl text-white">
                  Promenade Individuelle Sur-Mesure
                </h3>

                <p className="text-sm/6 text-primary-100">
                  Un accompagnement individuel adapté aux chiots, aux chiens aînés ou convalescents ayant besoin d&apos;un
                  rythme calme et personnalisé.
                </p>

                <ul role="list" className="mt-2 flex flex-col gap-2.5 text-sm/6 text-primary-100">
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Cadence et parcours ajustés selon la forme du jour</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Environnement tranquille favorisant la détente</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Repas ou soins administrés sur demande</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckmarkIcon className="size-4 shrink-0 text-secondary-400" />
                    <span>Compte-rendu photos et vidéos après la sortie</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-primary-600 pt-6">
                <ButtonLink
                  href="https://wa.me/41791234567?text=Bonjour%20Manu,%20je%20souhaiterais%20échanger%20sur%20les%20balades%20individuelles."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white font-bold text-primary-600 hover:bg-primary-50 shadow-md"
                >
                  Demander une balade solo
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-3xl border border-white/20 shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80"
              alt="Chiens explorant un sous-bois verdoyant"
              width={1200}
              height={500}
              className="aspect-21/9 size-full object-cover"
            />
          </div>
        </Container>
      </section>

      {/* 4. Prestations - Rubrique Garde on Light Gray (#F5F5F5) */}
      <Section
        id="garde"
        eyebrow={<span className="text-secondary-600 font-bold tracking-wider uppercase text-xs">Prestation Garde Familiale</span>}
        headline={<span className="font-display text-primary-600">Une garde chaleureuse, exactement comme à la maison.</span>}
        subheadline="Partez serein : votre chien partage notre vie de famille, dort au chaud et bénéficie d'une attention constante sans la moindre cage."
        className="bg-surface-100"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center font-sans">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col gap-4 text-base/7 text-surface-700">
              <p>
                Pas de chenil impersonnel. Votre animal a libre accès aux pièces de vie, dort dans un espace douillet
                et profite d&apos;un jardin clos et sécurisé pour se dégourdir les pattes entre deux siestes.
              </p>
              <p>
                Pour préserver un cadre apaisé, je n&apos;accueille qu&apos;un tout petit nombre de pensionnaires à la
                fois. Une visite d&apos;adaptation préalable est toujours organisée pour valider son confort.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-surface-300 bg-white p-6 shadow-xs">
                <h4 className="font-display text-xl text-primary-600">Garde de Jour</h4>
                <p className="mt-1 text-sm/6 text-surface-600">
                  Présence en semaine pendant vos journées de travail, avec promenades et siestes au calme.
                </p>
              </div>
              <div className="rounded-2xl border border-surface-300 bg-white p-6 shadow-xs">
                <h4 className="font-display text-xl text-primary-600">Pension Vacances</h4>
                <p className="mt-1 text-sm/6 text-surface-600">
                  Séjour jour et nuit pour vos week-ends et vacances. Routines et confort scrupuleusement respectés.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <ButtonLink
                href="https://wa.me/41791234567?text=Bonjour%20Manu,%20je%20recherche%20une%20garde%20familiale%20pour%20mon%20chien."
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="bg-primary-600 font-bold text-white hover:bg-primary-700 shadow-sm"
              >
                Vérifier les disponibilités
              </ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-surface-300 bg-white p-2 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=80"
                alt="Chien paisiblement installé sur un coussin au salon"
                width={900}
                height={1100}
                className="aspect-4/5 size-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 5. Les Réguliers — Airbnb-style horizontal scroll-snap slider */}
      <section id="reguliers" className="bg-surface-50 border-t border-surface-200 py-16 sm:py-24 overflow-hidden">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary-600">Les habitués de la troupe</span>
            <h2 className="font-display text-3xl leading-tight text-primary-600 sm:text-4xl">
              Les Réguliers qui partagent nos journées.
            </h2>
            <p className="text-base/7 text-surface-600 max-w-2xl">
              Quelques-uns des merveilleux compagnons que Manu accompagne chaque semaine. Passez sur une carte pour en savoir plus sur leur personnalité.
            </p>
          </div>
          <DogSlider />
        </Container>
      </section>

      {/* 6. Contacts Section - Immersed in Deep Primary Forest Green */}
      <section id="contact" className="bg-primary-600 py-16 text-white sm:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-3xl flex-col gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary-400">
              Prendre contact
            </span>
            <h2 className="font-display text-3xl leading-tight text-white sm:text-5xl">
              Échangeons autour de votre compagnon.
            </h2>
            <p className="text-base/7 text-primary-100 font-sans">
              Une première rencontre est toujours offerte et sans engagement pour faire connaissance et vous présenter notre cadre.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 font-sans">
            {/* WhatsApp Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-primary-500/30 bg-primary-700/80 p-6 text-white shadow-lg backdrop-blur-xs">
              <div className="flex flex-col gap-3">
                <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-secondary-500 text-surface-950">
                  <WhatsAppIcon className="size-6" />
                </div>
                <h3 className="font-display text-xl text-white">WhatsApp Direct</h3>
                <p className="text-sm/6 text-primary-100">
                  La façon la plus simple d&apos;échanger rapidement et de fixer une date de rencontre.
                </p>
                <p className="font-mono text-sm font-bold text-secondary-400">
                  +41 79 123 45 67
                </p>
              </div>
              <div className="pt-6">
                <ButtonLink
                  href="https://wa.me/41791234567?text=Bonjour%20Manu,%20je%20souhaiterais%20échanger%20concernant%20mon%20chien."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-secondary-500 font-bold text-surface-950 hover:bg-secondary-400 shadow-sm"
                >
                  Envoyer un message
                </ButtonLink>
              </div>
            </div>

            {/* Email Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-primary-500/30 bg-primary-700/80 p-6 text-white shadow-lg backdrop-blur-xs">
              <div className="flex flex-col gap-3">
                <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-white text-primary-600">
                  <MailIcon className="size-6" />
                </div>
                <h3 className="font-display text-xl text-white">Par Courriel</h3>
                <p className="text-sm/6 text-primary-100">
                  Pour nous préciser vos dates de vacances ou les particularités de votre compagnon.
                </p>
                <p className="font-mono text-xs text-primary-200">contact@manu-and-the-dogs.ch</p>
              </div>
              <div className="pt-6">
                <ButtonLink
                  href="mailto:contact@manu-and-the-dogs.ch"
                  className="w-full bg-white font-bold text-primary-600 hover:bg-primary-50 shadow-sm"
                >
                  Écrire un email
                </ButtonLink>
              </div>
            </div>

            {/* Instagram Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-primary-500/30 bg-primary-700/80 p-6 text-white shadow-lg backdrop-blur-xs">
              <div className="flex flex-col gap-3">
                <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-white text-primary-600">
                  <InstagramIcon className="size-6" />
                </div>
                <h3 className="font-display text-xl text-white">Instagram</h3>
                <p className="text-sm/6 text-primary-100">
                  Découvrez les aventures en images, les parcours en forêt et les instants complices du jour.
                </p>
                <p className="font-mono text-xs text-primary-200">@manuandthedogs</p>
              </div>
              <div className="pt-6">
                <ButtonLink
                  href="https://instagram.com/manuandthedogs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-white font-bold text-primary-600 hover:bg-primary-50 shadow-sm"
                >
                  Voir les photos
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
