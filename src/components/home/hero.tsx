import Image from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"
import { QuoteCta } from "@/components/site/primitives"
import { photos } from "@/lib/media"

const proof = ["Mais de 120 eventos realizados", "Todo o DF e Entorno, sem taxa de deslocamento", "Massa com biga, fermentada por até 48h"]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid items-center gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        <div className="space-y-8">
          <p className="eyebrow">Rodízio de pizza em domicílio · Brasília</p>
          <h1 className="text-[2.75rem] font-medium leading-[1.02] md:text-6xl lg:text-[4.5rem]">
            Rodízio de pizza para eventos em Brasília, <em className="font-normal italic text-primary">assado na hora</em>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Levamos o forno, o pizzaiolo e os garçons até a sua casa, condomínio ou empresa. Você recebe os convidados e as pizzas não param de sair.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <QuoteCta>Consultar minha data</QuoteCta>
            <Link href="/cardapio" className="inline-flex min-h-14 items-center justify-center rounded-full border border-foreground/20 px-7 text-base font-semibold hover:border-foreground md:text-lg">
              Ver cardápio
            </Link>
          </div>
          <ul className="grid gap-3 pt-2 text-[0.95rem] text-foreground/80 sm:grid-cols-1">
            {proof.map(item => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-green text-white"><Check className="size-3.5" aria-hidden="true" /></span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={photos.fornoChama.src} alt={photos.fornoChama.alt} fill priority sizes="(max-width: 1024px) 90vw, 560px" className="object-cover object-[50%_40%]" />
          </div>
          <figure className="absolute -bottom-6 -left-4 w-44 rotate-[-3deg] rounded-2xl bg-card p-2 shadow-lift md:-left-10 md:w-56">
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image src={photos.marguerita.src} alt={photos.marguerita.alt} fill sizes="224px" className="object-cover object-[50%_45%]" />
            </div>
            <figcaption className="px-1 pb-1 pt-2 font-serif text-[0.95rem] leading-snug">Marguerita com pesto, direto do forno</figcaption>
          </figure>
          <div className="absolute -right-2 top-6 rounded-2xl bg-card px-4 py-3 shadow-lift md:-right-6">
            <p className="font-serif text-3xl leading-none text-primary">+120</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">eventos no DF</p>
          </div>
        </div>
      </div>
    </section>
  )
}
