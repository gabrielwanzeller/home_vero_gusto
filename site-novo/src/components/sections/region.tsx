import { WhatsAppCtaButton } from "@/components/ui/whatsapp-cta-button"
import { MapPreview } from "@/components/ui/map-preview"
import { business } from "@/lib/business"

export function Region() {
  return (
    <section id="regiao" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Column: Copy */}
          <div className="space-y-6 min-w-0">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase text-foreground leading-tight">
              Atendemos todo o <span className="text-primary">Distrito Federal</span> e Entorno
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {business.serviceText} Atendemos casas, apartamentos, salões de condomínio e empresas.
            </p>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Levamos o serviço a localidades como Águas Claras, Park Way, Jardim Botânico, Lago Sul, Lago Norte, Noroeste, Park Sul, Plano Piloto, Guará e Taguatinga.
            </p>

            <p className="text-base md:text-lg leading-relaxed">
              Esses são exemplos e não limitam a cobertura. {business.coverageText}
            </p>

            <div className="inline-block bg-orange-100 text-orange-700 font-bold px-4 py-3 rounded-md border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              Agenda limitada, principalmente em finais de semana.
            </div>

            <div className="pt-4">
              <WhatsAppCtaButton
                data-gtm="generate_form"
                data-placement="region"
                size="lg"
                className="w-full max-w-full md:w-auto h-auto min-h-20 py-4 px-6 md:px-14 text-lg md:text-2xl whitespace-normal break-words rounded-full font-display uppercase tracking-wider"
              >
                Consultar agenda para minha região
              </WhatsAppCtaButton>
            </div>
          </div>

          {/* Referência da base, sem apresentar um ponto de atendimento ao público. */}
          <figure className="relative min-w-0 space-y-5">
            <div className="relative aspect-video bg-white rounded-2xl border-4 border-foreground shadow-hard overflow-hidden">
              <MapPreview />
            </div>
            <figcaption className="text-base text-muted-foreground leading-relaxed">
              {business.productionBaseText} O atendimento acontece no local do seu evento.
            </figcaption>
          </figure>

        </div>
      </div>
    </section>
  )
}
