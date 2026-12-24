import { LandingPage, type LandingContent } from '@/components/landing-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/buffet-de-pizza',
  'Buffet de pizza em domicílio em Brasília',
  'Buffet de pizza em domicílio em Brasília e todo o DF, no formato rodízio. Pizzaiolo, forno e equipe no local da festa. Peça o valor para o seu evento.',
)

const content: LandingContent = {
  path: '/buffet-de-pizza',
  name: 'Buffet de pizza em domicílio em Brasília',
  hero: {
    eyebrow: 'Buffet de pizza para festas e eventos no DF',
    title: 'Buffet de pizza em domicílio em Brasília',
    subtitle: 'Pizzaiolo, forno e equipe vão até a sua festa. As pizzas saem na hora e são servidas aos convidados em formato de rodízio.',
    cta: 'Pedir o valor do buffet',
  },
  intro: {
    title: 'Como é calculado o valor do buffet',
    paragraphs: [
      'O valor é por pessoa e depende da data, do número de convidados, da duração e do cardápio. Envie esses dados e receba uma proposta para o seu evento.',
      `${business.minimumText} ${business.childrenText}`,
      `${business.coverageText} ${business.invoiceText}`,
    ],
    bullets: [
      business.includedText,
      business.timingText,
      business.capacityText,
      business.setupText,
    ],
    cta: 'Receber proposta do buffet',
  },
}

export default function BuffetDePizzaPage() {
  return <LandingPage content={content} />
}
