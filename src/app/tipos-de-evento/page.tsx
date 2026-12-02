import Image from 'next/image'
import { Breadcrumbs, PageShell, SectionHeader, TextLink } from '@/components/site/primitives'
import { FinalCta } from '@/components/site/final-cta'
import { SeoPage } from '@/components/seo-page'
import { business } from '@/lib/business'
import { photos } from '@/lib/media'
import { pageMetadata } from '@/lib/seo'

const description = 'Rodízio de pizza para aniversários, festas em família, confraternizações de empresa e eventos em condomínio no Distrito Federal e Entorno.'

export const metadata = pageMetadata('/tipos-de-evento', 'Pizza para aniversários e confraternizações em Brasília', description)

const events = [
  { title: 'Aniversários', text: 'Uma operação completa para reunir família e amigos, com pizzas preparadas e servidas no local, do primeiro convidado ao parabéns.', photo: photos.servicoMesa },
  { title: 'Celebrações em família', text: 'Reuniões e comemorações com a operação definida conforme a quantidade de convidados e o espaço disponível.', photo: photos.servicoSala },
  { title: 'Eventos corporativos', text: 'Serviço planejado para confraternizações, encontros de equipe e ações de relacionamento, com montagem alinhada à administração do prédio.', photo: photos.calabresaCorte },
  { title: 'Eventos em casa e condomínio', text: 'Atendimento em casas, apartamentos, áreas gourmet e salões de condomínio, conforme a estrutura disponível.', photo: photos.fornoEletricoCondominio },
]

export default function TiposDeEventoPage() {
  return (
    <PageShell>
      <SeoPage path="/tipos-de-evento" name="Tipos de evento" description={description} />
      <div className="container-page space-y-8 pb-12 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: 'Início', path: '/' }, { name: 'Tipos de evento', path: '/tipos-de-evento' }]} />
        <SectionHeader
          as="h1"
          eyebrow="Tipos de evento"
          title="Pizza para aniversários, confraternizações e festas em casa"
          description={`Atendemos eventos a partir de ${business.minWeekday} adultos pagantes em dias úteis ou ${business.minWeekend} nos finais de semana, até ${business.capacity} pessoas (${business.capacityOnRequest} sob consulta).`}
        />
      </div>
      <section className="pb-20 md:pb-28">
        <div className="container-page grid gap-6 md:grid-cols-2">
          {events.map(event => (
            <article key={event.title} className="overflow-hidden rounded-[1.75rem] bg-card shadow-soft">
              <div className="relative aspect-[16/9]">
                <Image src={event.photo.src} alt={event.photo.alt} fill sizes="(max-width: 768px) 90vw, 600px" className="object-cover" />
              </div>
              <div className="space-y-3 p-7">
                <h2 className="text-2xl font-medium">{event.title}</h2>
                <p className="leading-relaxed text-muted-foreground">{event.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="container-page mt-10 flex flex-wrap gap-6">
          <TextLink href="/eventos">Ver eventos realizados</TextLink>
          <TextLink href="/cardapio">Ver cardápio</TextLink>
          <TextLink href="/orcamento">Condições de orçamento</TextLink>
        </div>
      </section>
      <FinalCta />
    </PageShell>
  )
}
