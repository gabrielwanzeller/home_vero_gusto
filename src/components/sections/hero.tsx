import { WhatsAppCtaButton } from "@/components/ui/whatsapp-cta-button"
import { HeroVideo } from "@/components/ui/hero-video"
import { CheckCircle, Clock } from "lucide-react"

interface HeroProps {
  eyebrow?: string
  title?: string
  subtitle?: string
  cta?: string
}

/**
 * Topo da página. O título, o subtítulo e o botão podem ser trocados em cada
 * página de anúncio, para que o texto do anúncio e o da página coincidam.
 */
export function Hero({
  eyebrow = "Disponível para Brasília & Entorno",
  title = "Rodízio de pizza para eventos em Brasília",
  subtitle = "Pizza no estilo napolitano, preparada e assada no local. Levamos a estrutura e a equipe para você aproveitar.",
  cta = "Ver disponibilidade para minha data",
}: HeroProps) {
  return (
    <section className="relative pt-28 pb-16 md:pt-44 md:pb-28 overflow-hidden bg-primary text-primary-foreground selection:bg-white selection:text-primary">
      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-12 lg:gap-16 items-center">

          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-7 md:space-y-8">
            <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-white/40 bg-black/15 text-white font-bold uppercase tracking-widest text-xs md:text-sm">
              <span className="w-2 h-2 rounded-full bg-white" aria-hidden="true" />
              {eyebrow}
            </p>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-display font-bold uppercase leading-[1.05] tracking-tight text-white text-balance">
              {title}
            </h1>

            <p className="text-lg md:text-2xl font-medium text-white max-w-2xl leading-relaxed">
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <WhatsAppCtaButton
                mode="red"
                data-gtm="generate_form"
                data-placement="hero"
                size="lg"
                className="w-full sm:w-auto h-auto min-h-16 py-4 px-8 whitespace-normal text-lg md:text-xl rounded-full font-display uppercase tracking-wide border-2 border-black"
              >
                {cta}
              </WhatsAppCtaButton>
            </div>

            <ul className="flex flex-wrap justify-center lg:justify-start gap-3" aria-label="Diferenciais">
              {[
                "+120 eventos realizados",
                "Atendimento em todo o DF e Entorno",
                "Massa com biga e até 48h",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-white/40 text-white font-bold text-sm md:text-base">
                  <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-white text-sm font-medium flex items-start gap-2 max-w-xl text-left">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Dedicamos a operação a um evento por dia. A reserva da data é formalizada em contrato e confirmada com a entrada.</span>
            </p>
          </div>

          <div className="space-y-3">
            <HeroVideo />
            <p className="text-center text-sm italic text-white">
              Pizza saindo na hora + serviço contínuo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
