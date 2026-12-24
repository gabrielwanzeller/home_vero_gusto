import { LandingPage, type LandingContent } from '@/components/landing-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/pizza-para-casamento',
  'Rodízio de pizza para casamento em Brasília',
  'Buffet de pizza para casamento em Brasília e todo o DF. Forno e pizzaiolo no local, equipe para servir e atendimento para até 100 convidados.',
)

const content: LandingContent = {
  path: '/pizza-para-casamento',
  name: 'Rodízio de pizza para casamento em Brasília',
  hero: {
    eyebrow: 'Casamentos, noivados e recepções no DF',
    title: 'Rodízio de pizza para casamento em Brasília',
    subtitle: 'Uma recepção descontraída, com forno e pizzaiolo no local e pizzas no estilo napolitano servidas pela equipe enquanto vocês aproveitam com os convidados.',
    cta: 'Consultar a data do casamento',
  },
  intro: {
    title: 'Pizza no casamento, com a operação planejada antes',
    paragraphs: [
      'Atendemos casamentos e recepções em casas, salões de festas e outros espaços do Distrito Federal e Entorno. Dedicamos a operação a um evento por dia.',
      `${business.capacityText} Informe o número de convidados e o horário da recepção para montarmos a proposta.`,
      `${business.extrasText} Assim fica claro, desde o início, o que combinar com os outros fornecedores.`,
    ],
    bullets: [
      business.timingText,
      business.includedText,
      business.setupText,
      business.vegetarianText,
    ],
    cta: 'Pedir proposta para o casamento',
  },
}

export default function CasamentoPage() {
  return <LandingPage content={content} />
}
