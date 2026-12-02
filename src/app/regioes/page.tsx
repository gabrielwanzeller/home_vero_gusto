import { Breadcrumbs, PageShell, SectionHeader } from "@/components/site/primitives"
import { RegionsSection } from "@/components/site/regions-section"
import { FinalCta } from "@/components/site/final-cta"
import { SeoPage } from "@/components/seo-page"
import { business } from "@/lib/business"
import { pageMetadata } from "@/lib/seo"

const description = 'Rodízio de pizza em domicílio em Águas Claras, Asa Sul, Asa Norte, Sudoeste, Noroeste, Lago Sul, Lago Norte, Park Way, Jardim Botânico e todo o DF e Entorno.'

export const metadata = pageMetadata('/regioes', 'Regiões atendidas no DF e Entorno', description)

export default function RegioesPage() {
  return (
    <PageShell>
      <SeoPage path="/regioes" name="Regiões atendidas" description={description} />
      <div className="container-page space-y-8 pb-12 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: 'Início', path: '/' }, { name: 'Regiões', path: '/regioes' }]} />
        <SectionHeader
          as="h1"
          eyebrow="Onde atendemos"
          title="Rodízio de pizza em todo o Distrito Federal e Entorno"
          description={`${business.coverageText} Escolha sua região para ver como funciona o atendimento no seu tipo de espaço.`}
        />
      </div>
      <RegionsSection showHeader={false} />
      <FinalCta />
    </PageShell>
  )
}
