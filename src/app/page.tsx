import { PageShell } from "@/components/site/primitives"
import { SeoPage } from "@/components/seo-page"
import { Hero } from "@/components/home/hero"
import { Values } from "@/components/home/values"
import { HowItWorks } from "@/components/home/how-it-works"
import { MenuSection } from "@/components/home/menu-section"
import { Testimonials } from "@/components/home/testimonials"
import { EventsPreview } from "@/components/home/events-preview"
import { About } from "@/components/home/about"
import { RegionsSection } from "@/components/site/regions-section"
import { FaqSection } from "@/components/site/faq-section"
import { FinalCta } from "@/components/site/final-cta"
import { faqs } from "@/lib/business"
import { pageMetadata } from "@/lib/seo"

const description = 'Rodízio de pizza em domicílio para eventos em Brasília. Forno, pizzaiolo e garçons no local, massa de longa fermentação e atendimento em todo o DF e Entorno.'

export const metadata = pageMetadata('/', 'Rodízio de pizza para eventos em Brasília', description)

export default function Home() {
  return (
    <PageShell>
      <SeoPage path="/" name="Rodízio de pizza para eventos em Brasília" description={description} />
      <Hero />
      <Values />
      <HowItWorks />
      <MenuSection />
      <Testimonials />
      <About />
      <EventsPreview />
      <RegionsSection />
      <FaqSection items={faqs} />
      <FinalCta />
    </PageShell>
  )
}
