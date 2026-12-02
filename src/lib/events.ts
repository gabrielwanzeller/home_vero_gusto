import { photos, type Photo } from './media'

export interface PastEvent {
  slug: string
  title: string
  /** Nome curto usado em cards */
  label: string
  type: string
  place: string
  regionSlug?: string
  regionName: string
  summary: string
  body: string[]
  highlights: string[]
  cover: Photo
  /** Enquadramento da capa (CSS object-position) */
  coverPosition?: string
  gallery: Photo[]
  video?: { iframeUrl: string; poster: string }
  /** Data no formato AAAA-MM-DD, quando confirmada */
  date?: string
}

export const pastEvents: PastEvent[] = [
  {
    slug: 'villa-jardins-aguas-claras',
    title: 'Rodízio de pizza no condomínio Villa Jardins, em Águas Claras',
    label: 'Condomínio Villa Jardins',
    type: 'Evento em condomínio',
    place: 'Condomínio Villa Jardins',
    regionSlug: 'aguas-claras',
    regionName: 'Águas Claras',
    summary: 'Montamos a estação de pizza no espaço do condomínio e servimos o rodízio direto do forno para os convidados.',
    body: [
      'O Villa Jardins, em Águas Claras, recebeu o rodízio da Vero Gusto em um evento no espaço do condomínio. A equipe chegou com antecedência para montar o forno, a mesa de apoio e a estação de preparo, sem ocupar a cozinha dos anfitriões.',
      'Durante o serviço, as pizzas foram abertas, recheadas e assadas na hora, e os garçons circularam com entradas, pizzas salgadas e doces. A massa é a mesma de todos os eventos: preparada com biga e fermentada por até 48 horas.',
      'Em condomínios, combinamos antes com o anfitrião as regras do espaço, o acesso para o equipamento e o tipo de forno. Quando o forno elétrico é a melhor opção, pedimos uma tomada dedicada de 220 V e 20 A.',
    ],
    highlights: ['Estação montada no espaço do condomínio', 'Pizzas assadas e servidas na hora', 'Entradas, pizzas salgadas e doces'],
    // TODO: trocar pelas fotos do post do Instagram deste evento.
    cover: photos.marguerita,
    gallery: [photos.calabresaCorte, photos.docesDetalhe],
  },
  {
    slug: 'aniversario-park-way',
    title: 'Aniversário com rodízio de pizza no Park Way',
    label: 'Aniversário no Park Way',
    type: 'Aniversário',
    place: 'Residência no Park Way',
    regionSlug: 'park-way',
    regionName: 'Park Way',
    summary: 'Forno a gás montado no jardim, pizzas servidas à mesa e sobremesa de pizza doce para fechar a noite.',
    body: [
      'Neste aniversário no Park Way, a festa aconteceu ao ar livre. A equipe montou o forno a gás na área externa da casa e serviu os convidados à mesa durante toda a noite.',
      'O cardápio passou por entradas como os rotolinos, pizzas salgadas como a marguerita com pesto e a calabresa, e terminou com pizzas doces de chocolate com morango e de banana.',
    ],
    highlights: ['Forno montado na área externa', 'Serviço à mesa no jardim', 'Rodada final de pizzas doces'],
    cover: photos.servicoMesa,
    gallery: [photos.fornoCalabresa, photos.docesDetalhe, photos.marguerita],
    video: {
      iframeUrl: 'https://player.mediadelivery.net/embed/634467/bd510645-2c30-4da1-9b63-bf23d76c2178?autoplay=false&loop=false&muted=false&preload=false&responsive=false',
      poster: '/videos/gallery/video01/thumb01-medium.jpeg',
    },
  },
  {
    slug: 'aniversario-jardim-botanico',
    title: 'Aniversário com rodízio de pizza no Jardim Botânico',
    label: 'Aniversário no Jardim Botânico',
    type: 'Aniversário',
    place: 'Residência no Jardim Botânico',
    regionSlug: 'jardim-botanico',
    regionName: 'Jardim Botânico',
    summary: 'Uma comemoração em casa, com o pizzaiolo na cozinha gourmet e os garçons servindo na sala.',
    body: [
      'No Jardim Botânico, o aniversário foi dentro de casa. O pizzaiolo trabalhou na área gourmet enquanto os garçons levavam as pizzas fatiadas até a sala, onde os convidados conversavam à vontade.',
      'É um formato que funciona bem para quem quer receber com conforto: os anfitriões não precisam ir para a cozinha e as pizzas chegam quentes a cada rodada.',
    ],
    highlights: ['Preparo na área gourmet da casa', 'Pizzas servidas na sala', 'Anfitriões livres para receber'],
    cover: photos.servicoSala,
    gallery: [photos.pizzaiolo, photos.pizzaAssando],
    video: {
      iframeUrl: 'https://player.mediadelivery.net/embed/634467/cddb3e39-0854-45db-ba3e-2ed45640909f?autoplay=false&loop=false&muted=false&preload=false&responsive=false',
      poster: '/videos/gallery/video02/thumb02-medium.jpeg',
    },
  },
  {
    slug: 'encontro-de-amigos-setor-park-sul',
    title: 'Encontro de amigos com rodízio de pizza no Setor Park Sul',
    label: 'Encontro no Setor Park Sul',
    type: 'Encontro de amigos',
    place: 'Salão de festas de condomínio no Setor Park Sul',
    regionName: 'Setor Park Sul',
    summary: 'Salão de festas de condomínio, forno elétrico e entradas e pizzas circulando entre os convidados.',
    body: [
      'Este encontro de amigos aconteceu no salão de festas de um condomínio no Setor Park Sul. Como o espaço pedia, a operação foi feita com forno elétrico, ligado em tomada dedicada.',
      'Entradas e pizzas saíram em sequência e os garçons circularam pelo salão, servindo os convidados em pé.',
    ],
    highlights: ['Salão de festas de condomínio', 'Operação com forno elétrico', 'Serviço circulando entre os convidados'],
    cover: photos.fornoEletricoCondominio,
    coverPosition: '50% 78%',
    gallery: [photos.calabresaCorte],
    video: {
      iframeUrl: 'https://player.mediadelivery.net/embed/634467/21712349-92b0-4f82-8cf8-2f0b2bed5e4b?autoplay=false&loop=false&muted=false&preload=false&responsive=false',
      poster: '/videos/gallery/video03/thumb03-medium.jpeg',
    },
  },
]

export function getEvent(slug: string) {
  return pastEvents.find(event => event.slug === slug)
}
