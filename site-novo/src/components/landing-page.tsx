import Link from "next/link"
import { Check } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/sections/hero"
import { WhyUs } from "@/components/sections/why-us"
import { HowItWorks } from "@/components/sections/how-it-works"
import { Testimonials } from "@/components/sections/testimonials"
import { Menu } from "@/components/sections/menu"
import { Gallery } from "@/components/sections/gallery"
import { Investment } from "@/components/sections/investment"
import { FAQ } from "@/components/sections/faq"
import { Region } from "@/components/sections/region"
import { FinalCTA } from "@/components/sections/final-cta"
import { SeoPage } from "@/components/seo-page"
import { WhatsAppCtaButton } from "@/components/ui/whatsapp-cta-button"

export interface LandingContent {
  path: string
  name: string
  hero: { eyebrow: string; title: string; subtitle: string; cta: string }
  intro: { title: string; paragraphs: string[]; bullets: string[]; cta: string }
}

/**
 * Página de destino para um grupo de anúncios. O título repete a palavra-chave
 * do anúncio e a introdução responde à intenção de busca; as demais seções são
 * as mesmas da página inicial.
 */
export function LandingPage({ content }: { content: LandingContent }) {
  return (
    <div className="min-h-screen bg-background font-sans antialiased flex flex-col overflow-x-hidden max-w-full">
      <Header />
      <main id="conteudo" className="flex-1">
        <SeoPage path={content.path} name={content.name} />
        <Hero {...content.hero} />

        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto items-start">
              <div className="space-y-6">
                <h2 className="font-display text-4xl md:text-5xl font-bold uppercase text-foreground leading-tight">
                  {content.intro.title}
                </h2>
                {content.intro.paragraphs.map(paragraph => (
                  <p key={paragraph} className="text-lg md:text-xl text-muted-foreground leading-relaxed">{paragraph}</p>
                ))}
                <p className="text-base text-muted-foreground">
                  Veja também o <Link href="/cardapio" className="font-bold text-primary underline underline-offset-4">cardápio completo</Link> e as <Link href="/orcamento" className="font-bold text-primary underline underline-offset-4">condições de orçamento</Link>.
                </p>
              </div>
              <div className="bg-white border-4 border-foreground rounded-2xl p-8 md:p-10 shadow-[8px_8px_0px_0px_rgba(20,23,26,1)] space-y-8">
                <ul className="space-y-5">
                  {content.intro.bullets.map(item => (
                    <li key={item} className="flex gap-4 items-start">
                      <span className="bg-brand-green text-white rounded-full p-1 shrink-0 mt-0.5" aria-hidden="true">
                        <Check className="w-5 h-5" strokeWidth={3} />
                      </span>
                      <span className="text-lg font-medium text-foreground leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
                <WhatsAppCtaButton
                  data-gtm="generate_form"
                  data-placement="landing_intro"
                  size="lg"
                  className="w-full h-auto min-h-16 py-4 px-6 text-lg whitespace-normal rounded-full font-display uppercase tracking-wider"
                >
                  {content.intro.cta}
                </WhatsAppCtaButton>
              </div>
            </div>
          </div>
        </section>

        <WhyUs />
        <HowItWorks />
        <Testimonials />
        <Menu />
        <Gallery />
        <Investment />
        <FAQ />
        <Region />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
