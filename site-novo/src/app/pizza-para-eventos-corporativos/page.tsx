import { LandingPage, type LandingContent } from '@/components/landing-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/pizza-para-eventos-corporativos',
  'Rodízio de pizza para eventos corporativos em Brasília',
  'Rodízio de pizza para confraternizações de empresa, encontros de equipe e eventos corporativos em Brasília e todo o DF. Estrutura, equipe, contrato e nota fiscal.',
)

const content: LandingContent = {
  path: '/pizza-para-eventos-corporativos',
  name: 'Rodízio de pizza para eventos corporativos em Brasília',
  hero: {
    eyebrow: 'Confraternizações e eventos de empresa',
    title: 'Rodízio de pizza para eventos corporativos em Brasília',
    subtitle: 'Serviço planejado para confraternizações, encontros de equipe e ações de relacionamento. Levamos forno, estrutura e equipe até o local do evento.',
    cta: 'Solicitar proposta para minha empresa',
  },
  intro: {
    title: 'Uma confraternização sem improviso',
    paragraphs: [
      'Cada evento recebe planejamento próprio: a proposta define o cardápio, a duração e a operação conforme o número de participantes e o espaço disponível.',
      `A contratação é formalizada em contrato, com escopo e condições de pagamento. ${business.paymentText}`,
      `${business.invoiceText} Empresa registrada sob o CNPJ ${business.cnpj}. ${business.coverageText}`,
    ],
    bullets: [
      business.timingText,
      business.includedText,
      business.setupText,
      business.capacityText,
    ],
    cta: 'Pedir proposta para o evento da empresa',
  },
}

export default function EventosCorporativosPage() {
  return <LandingPage content={content} />
}
