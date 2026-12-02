import Image from "next/image"
import { SectionHeader } from "@/components/site/primitives"
import { photos } from "@/lib/media"

const values = [
  {
    photo: photos.preparoMassa,
    title: "Massa de longa fermentação",
    text: "Preparada com biga e fermentada por até 48 horas: crosta levemente crocante, massa macia e sabor autêntico.",
  },
  {
    photo: photos.fornoCalabresa,
    title: "Forno montado no local",
    text: "As pizzas são abertas, recheadas e assadas na hora, a até 400 °C, no espaço do seu evento.",
  },
  {
    photo: photos.servicoMesa,
    title: "Garçons servindo sem parar",
    text: "A equipe circula com entradas, pizzas salgadas e doces durante 3 horas, enquanto você aproveita a festa.",
  },
]

export function Values() {
  return (
    <section id="porque-nos" className="section bg-secondary/60">
      <div className="container-page space-y-14">
        <SectionHeader
          eyebrow="Por que a Vero Gusto"
          title="Uma pizzaria inteira dentro da sua festa"
          description="Nada de pizza fria chegando por delivery. A Vero Gusto monta a operação no local e serve cada rodada ainda quente."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value, index) => (
            <article key={value.title} className="group">
              <div className="relative mb-6 aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                <Image src={value.photo.src} alt={value.photo.alt} fill sizes="(max-width: 768px) 90vw, 380px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 font-serif text-sm">0{index + 1}</span>
              </div>
              <h3 className="mb-2 text-2xl font-medium">{value.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
