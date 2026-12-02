import { Check, Plus } from 'lucide-react'
import { Breadcrumbs, PageShell, SectionHeader, TextLink } from '@/components/site/primitives'
import { SeoPage } from '@/components/seo-page'
import { EventQuoteForm } from '@/components/event-quote-form'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

const description = 'Quanto custa um rodízio de pizza em casa? Veja inclusões, adicionais, mínimo de convidados, duração e pagamento, e peça uma proposta para seu evento no DF.'

export const metadata = pageMetadata('/orcamento', 'Orçamento de rodízio de pizza para eventos', description)

const included = [
  'Forno profissional e estação completa de preparo montada no local',
  'Pizzaiolo e garçons para servir as pizzas',
  'Cardápio com entradas e pizzas salgadas e doces',
  'Pratos para pizza, talheres e copos descartáveis',
  'Organização da área usada pela equipe ao final do evento',
]

const details = [
  { title: 'Duração e montagem', text: `${business.timingText} ${business.setupText}` },
  { title: 'Adicionais e itens do cliente', text: business.extrasText },
  { title: 'Reserva e pagamento', text: `${business.paymentText} A data é reservada conforme o contrato e a confirmação do pagamento da entrada.` },
  { title: 'Crianças', text: business.childrenText },
  { title: 'Mínimo e capacidade', text: `${business.minimumText} ${business.capacityText}` },
  { title: 'Cobertura', text: business.coverageText },
]

export default function OrcamentoPage() {
  return (
    <PageShell>
      <SeoPage path="/orcamento" name="Orçamento de rodízio de pizza" description={description} />
      <section className="container-page grid gap-12 pb-16 pt-8 md:pt-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <div className="space-y-8">
          <Breadcrumbs items={[{ name: 'Início', path: '/' }, { name: 'Orçamento', path: '/orcamento' }]} />
          <SectionHeader
            as="h1"
            eyebrow="Orçamento"
            title="Quanto custa um rodízio de pizza em casa?"
            description="O valor é sob consulta e depende da quantidade de convidados, da data, do cardápio, da duração e dos adicionais. Preencha os dados e a equipe envia a proposta."
          />
          <div className="rounded-[1.5rem] border border-border bg-card p-7 shadow-soft">
            <h2 className="mb-5 text-2xl font-medium">O que está incluso</h2>
            <ul className="space-y-3">
              {included.map(item => <li key={item} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-brand-green" aria-hidden="true" />{item}</li>)}
            </ul>
            <p className="mt-5 flex gap-3 text-muted-foreground"><Plus className="mt-0.5 size-5 shrink-0" aria-hidden="true" />Bebidas e garçom exclusivo para bebidas são adicionais.</p>
          </div>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <EventQuoteForm />
        </div>
      </section>

      <section className="section bg-secondary/60">
        <div className="container-page space-y-12">
          <SectionHeader eyebrow="Condições" title="Tudo o que você precisa saber antes de fechar" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {details.map(item => (
              <div key={item.title} className="rounded-[1.5rem] bg-card p-7 shadow-soft">
                <h2 className="mb-3 text-xl font-medium">{item.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-6">
            <TextLink href="/cardapio">Conferir o cardápio</TextLink>
            <TextLink href="/#perguntas">Outras perguntas frequentes</TextLink>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
