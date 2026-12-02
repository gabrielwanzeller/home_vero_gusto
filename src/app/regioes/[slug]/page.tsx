import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, Lightbulb, MapPin } from "lucide-react"
import { Breadcrumbs, PageShell, QuoteCta, SectionHeader, TextLink } from "@/components/site/primitives"
import { EventCard } from "@/components/site/event-card"
import { FaqSection } from "@/components/site/faq-section"
import { FinalCta } from "@/components/site/final-cta"
import { JsonLd, SeoPage } from "@/components/seo-page"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { business, menuCategories, whatsappUrl } from "@/lib/business"
import { pastEvents } from "@/lib/events"
import { photos } from "@/lib/media"
import { getRegion, regionLabel, regions } from "@/lib/regions"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

const heroPhotos = [photos.fornoChama, photos.marguerita, photos.fornoCalabresa, photos.pizzaNaPa, photos.calabresaCorte]

export function generateStaticParams() {
  return regions.map(region => ({ slug: region.slug }))
}

export async function generateMetadata({ params }: Props) {
  const region = getRegion((await params).slug)
  if (!region) return {}
  return pageMetadata(`/regioes/${region.slug}`, `Rodízio de pizza ${regionLabel(region)}`, region.metaDescription)
}

export default async function RegionPage({ params }: Props) {
  const region = getRegion((await params).slug)
  if (!region) notFound()

  const heroPhoto = heroPhotos[regions.indexOf(region) % heroPhotos.length]
  const label = regionLabel(region)
  const path = `/regioes/${region.slug}`
  const localEvents = pastEvents.filter(event => event.regionSlug === region.slug)
  const otherEvents = pastEvents.filter(event => event.regionSlug !== region.slug).slice(0, 3 - Math.min(localEvents.length, 3))
  const events = [...localEvents, ...otherEvents].slice(0, 3)
  const siblings = regions.filter(item => item.slug !== region.slug && item.group === region.group)
  const faqs = [
    { question: `Vocês cobram taxa de deslocamento ${label}?`, answer: `Não. ${business.coverageText}` },
    { question: `Vocês atendem em salão de festas de condomínio ${label}?`, answer: `Sim. Atendemos em salões de festas, áreas gourmet, apartamentos e casas ${label}. Confirme com o condomínio as regras de uso do espaço e informe a equipe para planejarmos o forno e a montagem.` },
    { question: 'Qual é o número mínimo de convidados?', answer: `${business.minimumText} ${business.capacityText}` },
    { question: 'O que preciso providenciar no local?', answer: business.setupText },
    { question: 'Quanto tempo dura o rodízio?', answer: business.timingText },
  ]
  const message = `Olá! Quero fazer um orçamento de rodízio de pizza para um evento ${label}.`

  return (
    <PageShell>
      <SeoPage path={path} name={`Rodízio de pizza ${label}`} description={region.metaDescription} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service',
        name: `Rodízio de pizza em domicílio ${label}`,
        serviceType: 'Buffet de pizza em domicílio para eventos',
        provider: { '@id': `${business.url}/#organization` },
        areaServed: { '@type': 'Place', name: `${region.name}, Brasília - DF` },
        url: `${business.url}${path}`,
        description: region.metaDescription,
      }} />

      <section className="container-page grid items-center gap-12 pb-16 pt-8 md:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-7">
          <Breadcrumbs items={[{ name: 'Início', path: '/' }, { name: 'Regiões', path: '/regioes' }, { name: region.name, path }]} />
          <p className="eyebrow flex items-center gap-2"><MapPin className="size-4" aria-hidden="true" />{region.name} · Brasília/DF</p>
          <h1 className="text-[2.6rem] font-medium leading-[1.04] md:text-6xl">Rodízio de pizza em domicílio {label}</h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">{region.intro}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <QuoteCta>Consultar minha data</QuoteCta>
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" data-gtm="click_contact" data-placement={`regiao-${region.slug}`} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-foreground/20 px-7 font-semibold hover:border-foreground">
              <WhatsAppIcon className="size-5 text-brand-green" /> Falar no WhatsApp
            </a>
          </div>
          <p className="text-sm text-muted-foreground">Sem taxa de deslocamento {label}. {business.minimumText}</p>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-lift lg:max-w-none">
          <Image src={heroPhoto.src} alt={heroPhoto.alt} fill priority sizes="(max-width: 1024px) 90vw, 500px" className="object-cover" />
        </div>
      </section>

      <section className="section bg-secondary/60">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6">
            <SectionHeader eyebrow="Como atendemos" title={`A pizzaria montada no seu espaço ${label}`} />
            <p className="text-lg leading-relaxed text-muted-foreground">{region.context}</p>
            <p className="text-lg leading-relaxed text-muted-foreground">{business.serviceText} O serviço padrão dura 3 horas, com entradas, pizzas salgadas e doces circulando entre os convidados.</p>
          </div>
          <div className="space-y-6">
            <div className="rounded-[1.5rem] border border-border bg-card p-7 shadow-soft">
              <h2 className="mb-5 text-2xl font-medium">Onde fazemos eventos {label}</h2>
              <ul className="space-y-3">
                {region.venues.map(venue => <li key={venue} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-brand-green" aria-hidden="true" />{venue}</li>)}
              </ul>
            </div>
            <div className="rounded-[1.5rem] bg-card p-7 shadow-soft">
              <h2 className="mb-5 flex items-center gap-2 text-2xl font-medium"><Lightbulb className="size-6 text-crust" aria-hidden="true" />Para preparar o espaço</h2>
              <ul className="space-y-3 text-muted-foreground">
                {region.tips.map(tip => <li key={tip} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{tip}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page space-y-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Eventos realizados"
              title={localEvents.length ? `Já passamos por ${region.name}` : 'Alguns eventos que já atendemos'}
              description={localEvents.length ? undefined : `Ainda não publicamos um evento ${label} aqui, mas a operação é a mesma em todo o DF.`}
            />
            <TextLink href="/eventos" className="shrink-0">Ver todos os eventos</TextLink>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {events.map(event => <EventCard key={event.slug} event={event} />)}
          </div>
        </div>
      </section>

      <section className="section bg-secondary/60">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={photos.docesDetalhe.src} alt={photos.docesDetalhe.alt} fill sizes="(max-width: 1024px) 90vw, 560px" className="object-cover object-[50%_25%]" />
          </div>
          <div className="space-y-6">
            <SectionHeader eyebrow="Cardápio" title="Entradas, pizzas salgadas e doces" description={business.menuText} />
            <p className="text-muted-foreground">Alguns sabores do catálogo: {menuCategories[1].items.slice(0, 6).join(', ')} e, de sobremesa, {menuCategories[2].items.slice(0, 3).join(', ').toLowerCase()}.</p>
            <TextLink href="/cardapio">Ver o cardápio completo</TextLink>
          </div>
        </div>
      </section>

      <FaqSection items={faqs} title={`Dúvidas sobre rodízio de pizza ${label}`} />

      <section className="pb-20">
        <div className="container-page">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Atendemos também</p>
          <ul className="flex flex-wrap gap-3">
            {siblings.map(item => (
              <li key={item.slug}><Link href={`/regioes/${item.slug}`} className="inline-block rounded-full border border-border bg-card px-4 py-2 hover:border-primary hover:text-primary">Pizza {regionLabel(item)}</Link></li>
            ))}
            {region.nearby.map(name => <li key={name} className="rounded-full bg-secondary px-4 py-2 text-foreground/70">{name}</li>)}
            <li><Link href="/regioes" className="inline-block rounded-full border border-border bg-card px-4 py-2 hover:border-primary hover:text-primary">Todas as regiões</Link></li>
          </ul>
        </div>
      </section>

      <FinalCta title={`Seu evento ${label} com pizza saindo do forno`} />
    </PageShell>
  )
}
