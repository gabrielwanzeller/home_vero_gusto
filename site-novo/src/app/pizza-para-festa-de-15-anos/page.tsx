import { LandingPage, type LandingContent } from '@/components/landing-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/pizza-para-festa-de-15-anos',
  'Rodízio de pizza para festa de 15 anos em Brasília',
  'Rodízio de pizza para festa de 15 anos em Brasília e todo o DF. Pizzas salgadas e doces assadas no local, com pizzaiolo, forno e equipe.',
)

const content: LandingContent = {
  path: '/pizza-para-festa-de-15-anos',
  name: 'Rodízio de pizza para festa de 15 anos em Brasília',
  hero: {
    eyebrow: 'Festas de 15 anos no DF e Entorno',
    title: 'Rodízio de pizza para festa de 15 anos em Brasília',
    subtitle: 'Pizzas salgadas e doces assadas na hora e servidas pela equipe, para os amigos e a família comerem bem do começo ao fim da festa.',
    cta: 'Ver disponibilidade para os 15 anos',
  },
  intro: {
    title: 'Um cardápio que agrada amigos e família',
    paragraphs: [
      'A festa de 15 anos reúne adolescentes, pais e avós. No rodízio, cada um escolhe entre entradas, pizzas salgadas e pizzas doces servidas ao longo do serviço.',
      `${business.menuText}`,
      `Convidados a partir de 11 anos pagam integral. ${business.capacityText}`,
    ],
    bullets: [
      business.timingText,
      business.includedText,
      business.minimumText,
      business.coverageText,
    ],
    cta: 'Pedir proposta para os 15 anos',
  },
}

export default function QuinzeAnosPage() {
  return <LandingPage content={content} />
}
