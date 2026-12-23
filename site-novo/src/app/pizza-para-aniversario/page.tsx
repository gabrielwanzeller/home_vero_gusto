import { LandingPage, type LandingContent } from '@/components/landing-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/pizza-para-aniversario',
  'Rodízio de pizza para aniversário em Brasília',
  'Rodízio de pizza para festa de aniversário em Brasília e todo o DF. Pizzas salgadas e doces assadas no local, com forno e equipe. Peça uma proposta.',
)

const content: LandingContent = {
  path: '/pizza-para-aniversario',
  name: 'Rodízio de pizza para aniversário em Brasília',
  hero: {
    eyebrow: 'Festas de aniversário no DF e Entorno',
    title: 'Rodízio de pizza para aniversário em Brasília',
    subtitle: 'Pizzas salgadas e doces no estilo napolitano, assadas na hora durante a festa. Nossa equipe cuida do serviço para você comemorar com a família e os amigos.',
    cta: 'Ver disponibilidade para meu aniversário',
  },
  intro: {
    title: 'Um aniversário com pizza saindo do forno',
    paragraphs: [
      'O rodízio começa com entradas e segue com pizzas salgadas e doces servidas pela equipe durante a festa. O cardápio contratado é definido na proposta conforme a quantidade de convidados.',
      `${business.childrenText}`,
      `${business.extrasText}`,
    ],
    bullets: [
      business.timingText,
      business.includedText,
      business.minimumText,
      business.coverageText,
    ],
    cta: 'Pedir proposta para o aniversário',
  },
}

export default function AniversarioPage() {
  return <LandingPage content={content} />
}
