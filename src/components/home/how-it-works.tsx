import { Check, Plus } from "lucide-react"
import { QuoteCta, SectionHeader } from "@/components/site/primitives"
import { VideoPreview } from "@/components/ui/video-preview"
import { business } from "@/lib/business"

const steps = [
  { title: "Você conta sobre o evento", text: "Envie a data, o número de convidados, o local e o tipo de festa pelo formulário ou WhatsApp." },
  { title: "Recebe a proposta", text: "Definimos cardápio, duração e valor. A data é reservada com contrato e o pagamento da entrada." },
  { title: "Montamos tudo no local", text: "A equipe chega 2 horas antes com forno, mesa de apoio e estação de preparo." },
  { title: "Seus convidados aproveitam", text: "São 3 horas de rodízio, com pizzas saindo do forno e garçons servindo sem parar." },
]

const included = [
  "Forno profissional e estação de preparo",
  "Pizzaiolo e garçons para servir as pizzas",
  "Entradas, pizzas salgadas e doces",
  "Pratos para pizza, talheres e copos descartáveis",
  "Desmontagem e organização da área usada",
]

const extras = ["Bebidas e garçom exclusivo para bebidas", "4ª hora de serviço, sob consulta"]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div className="space-y-12">
          <SectionHeader
            eyebrow="Como funciona"
            title="Do primeiro contato à última fatia"
            description="Você cuida dos convidados. A operação inteira fica com a gente."
          />
          <ol className="space-y-8">
            {steps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-5">
                <span className="flex size-12 items-center justify-center rounded-full border border-primary/30 font-serif text-xl text-primary">{index + 1}</span>
                <div className="pt-1.5">
                  <h3 className="mb-1.5 text-xl font-medium">{step.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="rounded-2xl bg-secondary px-5 py-4 text-[0.95rem] text-foreground/80">
            Atendemos um evento por dia. Sextas e sábados costumam esgotar com 2 a 4 semanas de antecedência.
          </p>
        </div>

        <div className="space-y-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-ink shadow-lift">
            <VideoPreview
              src="https://player.mediadelivery.net/embed/634467/bd510645-2c30-4da1-9b63-bf23d76c2178?autoplay=false&loop=false&muted=false&preload=false&responsive=false"
              poster="/videos/gallery/video01/thumb01-large.jpeg"
              title="Veja um evento do começo ao fim"
              sizes="(max-width: 1024px) 90vw, 480px"
            />
          </div>
          <div className="rounded-[1.75rem] border border-border bg-card p-7 shadow-soft">
            <h3 className="mb-5 text-2xl font-medium">O que está incluso</h3>
            <ul className="space-y-3">
              {included.map(item => (
                <li key={item} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-brand-green" aria-hidden="true" />{item}</li>
              ))}
            </ul>
            <h4 className="mb-3 mt-7 font-sans text-sm font-semibold uppercase tracking-wider text-muted-foreground">Adicionais</h4>
            <ul className="space-y-2 text-muted-foreground">
              {extras.map(item => (
                <li key={item} className="flex gap-3"><Plus className="mt-0.5 size-5 shrink-0" aria-hidden="true" />{item}</li>
              ))}
            </ul>
            <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">{business.minimumText}</p>
            <QuoteCta className="mt-6 w-full">Pedir proposta</QuoteCta>
          </div>
        </div>
      </div>
    </section>
  )
}
