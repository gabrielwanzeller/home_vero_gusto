// Fotos extraídas dos vídeos reais de eventos da Vero Gusto (720×1280).
// Para trocar por fotos profissionais, mantenha o nome do arquivo ou ajuste aqui.
export const photos = {
  fornoCalabresa: { src: '/images/v2/forno-pizza-calabresa.jpg', alt: 'Pizza de calabresa assando no forno a gás montado pela Vero Gusto no evento' },
  fornoChama: { src: '/images/v2/forno-chama-pizza.jpg', alt: 'Pizza assando sobre a pedra do forno, com a chama acesa ao fundo' },
  pizzaAssando: { src: '/images/v2/pizza-assando-forno.jpg', alt: 'Pizza entrando no forno na pá perfurada' },
  pizzaNaPa: { src: '/images/v2/pizza-na-pa.jpg', alt: 'Pizza recém-montada na pá, pronta para ir ao forno' },
  marguerita: { src: '/images/v2/pizza-marguerita-pesto.jpg', alt: 'Pizza marguerita com tomate e pesto fatiada na bandeja' },
  calabresaCorte: { src: '/images/v2/pizza-calabresa-corte.jpg', alt: 'Pizza de calabresa sendo cortada logo após sair do forno' },
  docesDetalhe: { src: '/images/v2/pizza-doce-detalhe.jpg', alt: 'Pizzas doces de chocolate com morango e de banana fatiadas na bandeja' },
  chocolateMorango: { src: '/images/v2/pizza-chocolate-morango.jpg', alt: 'Pizza doce de chocolate com morango antes de assar' },
  preparoMassa: { src: '/images/v2/preparo-massa.jpg', alt: 'Massa aberta à mão recebendo recheio de calabresa e queijo para os rotolinos' },
  pizzaiolo: { src: '/images/v2/pizzaiolo-preparo.jpg', alt: 'Pizzaiolo da Vero Gusto modelando as entradas na bancada' },
  montagemForno: { src: '/images/v2/montagem-forno.jpg', alt: 'Equipe da Vero Gusto montando o forno no local do evento' },
  servicoMesa: { src: '/images/v2/servico-mesa-jardim.jpg', alt: 'Garçom da Vero Gusto servindo pizza aos convidados à mesa, no jardim' },
  servicoEntradas: { src: '/images/v2/servico-jardim-entradas.jpg', alt: 'Garçom oferecendo entradas aos convidados durante o evento' },
  servicoSala: { src: '/images/v2/servico-sala.jpg', alt: 'Garçom servindo pizza aos convidados na sala de uma casa' },
  convidadosJardim: { src: '/images/v2/convidados-jardim.jpg', alt: 'Convidados reunidos à mesa em um evento ao ar livre' },
  fornoEletricoCondominio: { src: '/images/v2/forno-eletrico-condominio.jpg', alt: 'Pizzas e entradas no forno elétrico usado em salão de festas de condomínio' },
  equipe: { src: '/images/authority/fotos-equipe-large.jpeg', alt: 'Equipe Vero Gusto reunida em um evento' },
  heroPoster: { src: '/videos/hero/poster-v2.webp', alt: 'Equipe da Vero Gusto servindo pizza em um evento' },
} as const

export type Photo = (typeof photos)[keyof typeof photos]
