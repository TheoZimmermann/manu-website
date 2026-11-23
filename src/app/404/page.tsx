import { Link } from '@/components/elements/link'
import { ArrowNarrowRightIcon } from '@/components/icons/arrow-narrow-right-icon'
import { HeroSimpleCentered } from '@/components/sections/hero-simple-centered'

export default function Page() {
  return (
    <>
      <HeroSimpleCentered
        headline="Page introuvable"
        subheadline={<p>Désolé, la page que vous cherchez n’existe pas ou a été déplacée.</p>}
        cta={
          <Link href="/">
            Retour à l’accueil <ArrowNarrowRightIcon />
          </Link>
        }
      />
    </>
  )
}
