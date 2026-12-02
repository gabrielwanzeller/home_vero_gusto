import { Breadcrumbs, PageShell, SectionHeader } from '@/components/site/primitives'
import { MenuSection } from '@/components/home/menu-section'
import { FinalCta } from '@/components/site/final-cta'
import { SeoPage } from '@/components/seo-page'
import { business } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'
import { photos } from '@/lib/media'

const description = 'Cardápio do rodízio de pizza da Vero Gusto para eventos em Brasília: entradas, pizzas salgadas e doces, com massa de longa fermentação.'

export const metadata = pageMetadata('/cardapio', 'Cardápio de pizzas para eventos em Brasília', description, { image: { url: photos.marguerita.src, alt: photos.marguerita.alt } })

export default function CardapioPage() {
  return (
    <PageShell>
      <SeoPage path="/cardapio" name="Cardápio Vero Gusto" description={description} />
      <div className="container-page space-y-8 pb-12 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: 'Início', path: '/' }, { name: 'Cardápio', path: '/cardapio' }]} />
        <SectionHeader as="h1" eyebrow="Cardápio" title="Cardápio de pizzas para eventos" description={business.menuText} />
      </div>
      <MenuSection full />
      <FinalCta title="Monte o cardápio do seu evento com a gente" />
    </PageShell>
  )
}
