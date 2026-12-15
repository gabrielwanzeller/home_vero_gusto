import { LandingPage, type LandingContent } from '@/components/landing-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/rodizio-de-pizza-em-casa',
  'Rodízio de pizza em casa em Brasília',
  'Rodízio de pizza em casa, no apartamento ou no salão do condomínio. Forno, equipe e pizzas no estilo napolitano assadas no local, em todo o DF e Entorno.',
)

const content: LandingContent = {
  path: '/rodizio-de-pizza-em-casa',
  name: 'Rodízio de pizza em casa em Brasília',
  hero: {
    eyebrow: 'Em casa, no apartamento ou no condomínio',
    title: 'Rodízio de pizza em casa em Brasília',
    subtitle: 'Levamos forno, equipe e ingredientes até a sua casa. As pizzas no estilo napolitano são preparadas e assadas no local, e você aproveita a festa com os convidados.',
    cta: 'Consultar disponibilidade para minha data',
  },
  intro: {
    title: 'Como funciona o rodízio de pizza em casa',
    paragraphs: [
      'Atendemos casas, apartamentos, áreas gourmet e salões de festas de condomínio em todo o Distrito Federal e Entorno, sem taxa de deslocamento.',
      `${business.timingText} Ao final, retiramos a estrutura e organizamos a nossa estação de trabalho.`,
      'Em apartamentos e condomínios, confirme com a administração as regras de uso do espaço e informe a nossa equipe para planejarmos o forno e a montagem.',
    ],
    bullets: [
      business.setupText,
      business.includedText,
      business.minimumText,
      business.capacityText,
    ],
    cta: 'Pedir proposta para meu evento em casa',
  },
}

export default function RodizioEmCasaPage() {
  return <LandingPage content={content} />
}
