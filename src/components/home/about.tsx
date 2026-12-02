import Image from "next/image"
import { photos } from "@/lib/media"

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={photos.equipe.src} alt={photos.equipe.alt} fill sizes="(max-width: 1024px) 90vw, 540px" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-4 hidden w-48 overflow-hidden rounded-2xl bg-card p-2 shadow-lift sm:block md:-right-8 md:w-56">
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={photos.montagemForno.src} alt={photos.montagemForno.alt} fill sizes="224px" className="object-cover object-top" />
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <p className="eyebrow">Quem está por trás</p>
          <h2 className="text-[2.1rem] font-medium leading-[1.08] md:text-5xl">Uma equipe que vive de fazer pizza para festas</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A Vero Gusto já realizou <strong className="font-semibold text-foreground">mais de 120 eventos</strong> no Distrito Federal. A massa é preparada com biga e passa por uma <strong className="font-semibold text-foreground">longa fermentação de até 48 horas</strong>, e cada pizza é aberta e assada na hora, no local da festa.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Dedicamos a operação a um evento por dia. Assim, a equipe chega com tempo, monta tudo com calma e acompanha o ritmo da festa até o fim.
          </p>
          <blockquote className="border-l-2 border-primary pl-5 font-serif text-2xl italic leading-snug">
            “Mais do que pizza, entregamos tranquilidade e uma experiência que impressiona.”
          </blockquote>
        </div>
      </div>
    </section>
  )
}
