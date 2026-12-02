import Image from "next/image"
import { QuoteCta } from "@/components/site/primitives"
import { photos } from "@/lib/media"

export function FinalCta({ title = "Seu evento merece pizza saindo do forno", text = "Envie a data, o número de convidados e o local. A equipe confirma a disponibilidade e monta a proposta." }: { title?: string; text?: string }) {
  return (
    <section className="px-3 pb-3 md:px-6 md:pb-6">
      <div className="grid overflow-hidden rounded-[2rem] bg-ink md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 px-6 py-16 text-white md:px-14 md:py-24 lg:px-20">
          <h2 className="max-w-xl text-4xl font-medium leading-[1.05] md:text-[3.4rem]">{title}</h2>
          <p className="max-w-lg text-lg leading-relaxed text-white/75">{text}</p>
          <QuoteCta variant="light">Consultar disponibilidade</QuoteCta>
          <p className="text-sm text-white/55">Sextas e sábados costumam esgotar com 2 a 4 semanas de antecedência.</p>
        </div>
        <div className="relative min-h-72 md:min-h-full">
          <Image src={photos.fornoCalabresa.src} alt="" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover object-[50%_45%]" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/40 to-transparent md:bg-gradient-to-r md:from-ink md:via-ink/10 md:to-transparent" />
        </div>
      </div>
    </section>
  )
}
