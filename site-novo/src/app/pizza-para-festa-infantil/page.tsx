import { LandingPage, type LandingContent } from '@/components/landing-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/pizza-para-festa-infantil',
  'Rodízio de pizza para festa infantil em Brasília',
  'Rodízio de pizza para festa infantil em Brasília e todo o DF. Crianças até 5 anos não pagam. Pizzas salgadas e doces assadas no local.',
)

const content: LandingContent = {
  path: '/pizza-para-festa-infantil',
  name: 'Rodízio de pizza para festa infantil em Brasília',
  hero: {
    eyebrow: 'Crianças até 5 anos não pagam',
    title: 'Rodízio de pizza para festa infantil em Brasília',
    subtitle: 'Pizzas salgadas e doces assadas na hora, em casa, no salão ou no condomínio. Nossa equipe prepara e serve, e você aproveita a festa com as crianças.',
    cta: 'Ver disponibilidade para a festa',
  },
  intro: {
    title: 'Pizza para as crianças e para os adultos',
    paragraphs: [
      `${business.childrenText}`,
      'O catálogo tem sabores conhecidos das crianças, como Calabresa, Marguerita, Frango com Catupiry e Chocolate com Morango. Os sabores do seu evento são definidos na proposta.',
      `${business.extrasText}`,
    ],
    bullets: [
      business.minimumText,
      business.timingText,
      business.includedText,
      business.setupText,
    ],
    cta: 'Pedir proposta para a festa infantil',
  },
}

export default function FestaInfantilPage() {
  return <LandingPage content={content} />
}
