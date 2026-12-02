import { SectionHeader } from "@/components/site/primitives"
import { VideoPreview } from "@/components/ui/video-preview"

const embed = (id: string) => `https://player.mediadelivery.net/embed/634467/${id}?autoplay=false&loop=false&muted=false&preload=false&responsive=false`

export const testimonials = [
  { id: "tatiana", name: "Tatiana", poster: "/videos/testimonials/Tatiana/tatiana-thumb-medium.jpeg", src: embed("b9d586e6-c016-479f-a609-43eef0d66fea") },
  { id: "romulo", name: "Rômulo", poster: "/videos/testimonials/Romulo/thumb-romulo-medium.jpeg", src: embed("22834627-c5c2-44ef-ad37-035f3916c12d") },
  { id: "clau", name: "Clau", poster: "/videos/testimonials/Clau/thumb-clau-medium.jpeg", src: embed("18b8a698-435a-4653-adae-6a985270f3f2") },
  { id: "andre", name: "André", poster: "/videos/testimonials/Andre/thumb-andre-medium.jpeg", src: embed("95d6dac0-ffac-4854-a8d2-29e20cb7b095") },
  { id: "keyla", name: "Keyla", poster: "/videos/testimonials/Keyla/keyla-thumb-medium.jpeg", src: embed("114be906-48de-4485-a7c7-4a223100899b") },
  { id: "kelly", name: "Kelly", poster: "/videos/testimonials/Kelly/thumb-kelly-medium.jpeg", src: embed("c0ca109b-7cc9-40c1-b0c4-509f66490837") },
  { id: "thiago", name: "Thiago", poster: "/videos/testimonials/Thiago/thumb-thiago-medium.jpeg", src: embed("4d2677a0-7e67-4c55-afb7-eab6604345f9") },
]

export function Testimonials() {
  return (
    <section id="depoimentos" className="section overflow-hidden">
      <div className="container-page space-y-10">
        <SectionHeader
          eyebrow="Depoimentos"
          title="Quem recebeu a Vero Gusto conta como foi"
          description="Clientes reais, em vídeo, logo depois dos seus eventos. Toque para assistir."
        />
      </div>
      <ul className="scrollbar-none mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-[max(2rem,calc((100vw-76rem)/2+2rem))]">
        {testimonials.map(item => (
          <li key={item.id} className="relative aspect-[9/16] w-[68vw] max-w-[270px] shrink-0 snap-start overflow-hidden rounded-[1.5rem] bg-ink shadow-soft">
            <VideoPreview src={item.src} poster={item.poster} title={item.name} />
          </li>
        ))}
      </ul>
    </section>
  )
}
