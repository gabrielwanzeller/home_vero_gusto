export interface Region {
  slug: string
  name: string
  /** "em Águas Claras", "no Lago Sul" */
  preposition: string
  group: 'Águas Claras' | 'Plano Piloto e arredores' | 'Lagos e Jardim Botânico'
  metaDescription: string
  intro: string
  context: string
  venues: string[]
  tips: string[]
  nearby: string[]
}

const prep = (r: Region) => `${r.preposition} ${r.name}`
export const regionLabel = prep

export const regions: Region[] = [
  {
    slug: 'aguas-claras',
    name: 'Águas Claras',
    preposition: 'em',
    group: 'Águas Claras',
    metaDescription: 'Rodízio de pizza em domicílio em Águas Claras, para salões de festas, áreas gourmet e apartamentos. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'Águas Claras tem muita festa em salão de condomínio e em área gourmet de prédio. A Vero Gusto leva o forno, a mesa de apoio e a equipe até o seu espaço e serve o rodízio de pizza no ritmo do evento.',
    context: 'Como a maior parte dos eventos na região acontece em prédios, planejamos com você o acesso para o equipamento, o horário de montagem e o tipo de forno permitido pelo condomínio. Chegamos 2 horas antes para que tudo esteja pronto quando os convidados chegarem.',
    venues: ['Salões de festas de condomínio', 'Áreas gourmet e espaços de cobertura', 'Apartamentos com varanda ou cozinha ampla', 'Casas em Arniqueira e arredores'],
    tips: [
      'Confirme com a administração do condomínio as regras de uso do salão e o horário permitido.',
      'Se o forno elétrico for usado, é preciso uma tomada dedicada de 220 V e 20 A, sem adaptador.',
      'Reserve uma pia próxima à estação de preparo e informe se o acesso ao salão é por elevador.',
    ],
    nearby: ['Taguatinga', 'Vicente Pires', 'Guará', 'Park Sul'],
  },
  {
    slug: 'asa-sul',
    name: 'Asa Sul',
    preposition: 'na',
    group: 'Plano Piloto e arredores',
    metaDescription: 'Rodízio de pizza em domicílio na Asa Sul: salões de festas nas superquadras, casas e apartamentos. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'Na Asa Sul atendemos aniversários e confraternizações em salões de festas de prédios das superquadras, em casas e em apartamentos. Você escolhe o espaço e a Vero Gusto monta a pizzaria ali mesmo.',
    context: 'Nos prédios das superquadras, o salão costuma ficar no térreo ou no pilotis, o que facilita a montagem. Combinamos antes o ponto de energia, a pia e a área da estação para não atrapalhar a circulação dos convidados.',
    venues: ['Salões de festas de prédios residenciais', 'Casas nas quadras 700', 'Apartamentos e coberturas', 'Espaços de confraternização de empresas'],
    tips: [
      'Informe se o salão é no térreo, no pilotis ou em outro andar.',
      'Confirme com o síndico o horário de término permitido para o evento.',
      'Para forno elétrico, verifique a tomada dedicada de 220 V e 20 A.',
    ],
    nearby: ['Asa Norte', 'Sudoeste', 'Cruzeiro', 'Lago Sul'],
  },
  {
    slug: 'asa-norte',
    name: 'Asa Norte',
    preposition: 'na',
    group: 'Plano Piloto e arredores',
    metaDescription: 'Rodízio de pizza em domicílio na Asa Norte para aniversários, confraternizações e festas em salão de prédio. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'Seja no salão de festas do prédio, em casa ou no escritório, levamos o rodízio de pizza completo para a Asa Norte. O pizzaiolo prepara tudo na hora e os garçons servem os convidados durante o evento.',
    context: 'A região mistura prédios residenciais, casas e muitos escritórios, então atendemos tanto festas de família quanto confraternizações de equipe. Para eventos corporativos, alinhamos horário de montagem e acesso com a administração do prédio.',
    venues: ['Salões de festas de prédios residenciais', 'Casas nas quadras 700', 'Escritórios e espaços corporativos', 'Apartamentos e coberturas'],
    tips: [
      'Em eventos corporativos, informe o horário de liberação do espaço para a montagem.',
      'Confirme com o prédio se há restrição para forno a gás ou elétrico.',
      'Precisamos de uma pia próxima e de espaço para a mesa de apoio.',
    ],
    nearby: ['Asa Sul', 'Noroeste', 'Lago Norte', 'Cruzeiro'],
  },
  {
    slug: 'sudoeste',
    name: 'Sudoeste',
    preposition: 'no',
    group: 'Plano Piloto e arredores',
    metaDescription: 'Rodízio de pizza em domicílio no Sudoeste e na Octogonal, em salões de festas e apartamentos. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'No Sudoeste e na Octogonal, a maioria das festas acontece no salão do condomínio ou no próprio apartamento. A Vero Gusto monta a estação de pizza nesse espaço e cuida do serviço do começo ao fim.',
    context: 'Os prédios da região costumam ter salões bem equipados, o que deixa a montagem simples. Antes do evento, conferimos com você a energia disponível, a pia e as regras do condomínio.',
    venues: ['Salões de festas de condomínio', 'Apartamentos e coberturas', 'Áreas gourmet de prédios'],
    tips: [
      'Envie o regulamento do salão, se houver restrições de equipamento.',
      'Para forno elétrico, é necessária uma tomada dedicada de 220 V e 20 A.',
      'Informe o acesso de carga para o equipamento.',
    ],
    nearby: ['Asa Sul', 'Cruzeiro', 'Noroeste', 'Guará'],
  },
  {
    slug: 'noroeste',
    name: 'Noroeste',
    preposition: 'no',
    group: 'Plano Piloto e arredores',
    metaDescription: 'Rodízio de pizza em domicílio no Noroeste, para áreas gourmet, salões de festas e apartamentos. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'Os prédios do Noroeste costumam ter áreas gourmet e salões de festas modernos, ótimos para receber. Levamos forno, equipe e o rodízio de pizza completo até o seu espaço.',
    context: 'Combinamos antes o local exato da estação, o acesso para o equipamento e o tipo de forno. Assim a montagem fica pronta antes de os convidados chegarem e o espaço é devolvido organizado.',
    venues: ['Áreas gourmet de prédios', 'Salões de festas de condomínio', 'Apartamentos com varanda gourmet'],
    tips: [
      'Confira com o condomínio as regras de uso da área gourmet.',
      'Para forno elétrico, verifique a tomada dedicada de 220 V e 20 A.',
      'Informe se o acesso é por elevador de serviço.',
    ],
    nearby: ['Asa Norte', 'Sudoeste', 'Lago Norte'],
  },
  {
    slug: 'lago-sul',
    name: 'Lago Sul',
    preposition: 'no',
    group: 'Lagos e Jardim Botânico',
    metaDescription: 'Rodízio de pizza em domicílio no Lago Sul, para festas em casas, jardins e áreas gourmet. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'No Lago Sul, muitas festas acontecem em casa: no jardim, na varanda ou na área gourmet. A Vero Gusto monta a pizzaria no espaço e os convidados acompanham as pizzas saindo do forno.',
    context: 'Em casas com área externa, o forno pode ficar à vista dos convidados, o que também faz parte da experiência. Avaliamos com você o melhor ponto para a estação, a pia e a energia disponível.',
    venues: ['Casas com jardim ou área externa', 'Áreas gourmet e varandas', 'Salões de festas', 'Confraternizações em empresas'],
    tips: [
      'Para eventos ao ar livre, prefira um ponto coberto para a estação de preparo.',
      'Informe a distância entre a pia e o local do forno.',
      'Se o forno elétrico for usado, é preciso uma tomada dedicada de 220 V e 20 A.',
    ],
    nearby: ['Jardim Botânico', 'Park Way', 'Asa Sul', 'São Sebastião'],
  },
  {
    slug: 'lago-norte',
    name: 'Lago Norte',
    preposition: 'no',
    group: 'Lagos e Jardim Botânico',
    metaDescription: 'Rodízio de pizza em domicílio no Lago Norte, em casas, condomínios e áreas gourmet. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'Atendemos aniversários, encontros de família e confraternizações em casas e condomínios do Lago Norte. O rodízio é preparado e servido no local, com a equipe cuidando de tudo.',
    context: 'Em casas e condomínios, a estação pode ficar na área gourmet ou ao ar livre. Planejamos com você o espaço, o acesso e o tipo de forno antes do evento.',
    venues: ['Casas com área externa', 'Condomínios residenciais', 'Áreas gourmet e varandas', 'Salões de festas'],
    tips: [
      'Indique um ponto coberto para a estação de preparo em festas ao ar livre.',
      'Informe se o condomínio exige cadastro prévio da equipe na portaria.',
      'Para forno elétrico, verifique a tomada dedicada de 220 V e 20 A.',
    ],
    nearby: ['Asa Norte', 'Noroeste', 'Paranoá', 'Varjão'],
  },
  {
    slug: 'park-way',
    name: 'Park Way',
    preposition: 'no',
    group: 'Lagos e Jardim Botânico',
    metaDescription: 'Rodízio de pizza em domicílio no Park Way, para festas em casas e áreas externas. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'O Park Way tem casas com bastante área externa, perfeitas para uma festa com o forno à vista dos convidados. Já atendemos aniversários na região e levamos toda a estrutura até você.',
    context: 'Em eventos ao ar livre, a equipe monta o forno no ponto combinado, serve os convidados à mesa ou circulando e, no fim, desmonta tudo e organiza a área usada.',
    venues: ['Casas com jardim e área externa', 'Áreas gourmet', 'Chácaras e espaços amplos'],
    tips: [
      'Escolha um ponto coberto e plano para o forno e a mesa de apoio.',
      'Informe se há iluminação na área externa à noite.',
      'Precisamos de uma pia próxima à estação de preparo.',
    ],
    nearby: ['Núcleo Bandeirante', 'Lago Sul', 'Guará', 'Park Sul'],
  },
  {
    slug: 'jardim-botanico',
    name: 'Jardim Botânico',
    preposition: 'no',
    group: 'Lagos e Jardim Botânico',
    metaDescription: 'Rodízio de pizza em domicílio no Jardim Botânico, em casas e condomínios horizontais. Forno e equipe no local, sem taxa de deslocamento.',
    intro: 'No Jardim Botânico, a festa costuma ser em casa, dentro de condomínios horizontais. Já atendemos aniversários na região, com o pizzaiolo na área gourmet e os garçons servindo os convidados.',
    context: 'Como muitos condomínios da região têm portaria com controle de acesso, pedimos que o anfitrião cadastre a equipe com antecedência. O resto fica com a gente: montagem, preparo, serviço e organização da área usada.',
    venues: ['Casas em condomínios horizontais', 'Áreas gourmet e varandas', 'Jardins e áreas externas'],
    tips: [
      'Cadastre a equipe na portaria do condomínio antes do dia do evento.',
      'Informe o melhor ponto para a estação: área gourmet ou área externa coberta.',
      'Para forno elétrico, é preciso uma tomada dedicada de 220 V e 20 A.',
    ],
    nearby: ['Lago Sul', 'São Sebastião', 'Park Way'],
  },
]

export const otherAreas = [
  'Taguatinga', 'Vicente Pires', 'Guará', 'Cruzeiro', 'Sobradinho', 'Gama', 'Ceilândia', 'Samambaia',
  'Riacho Fundo', 'Núcleo Bandeirante', 'São Sebastião', 'Valparaíso de Goiás', 'Luziânia', 'Cidade Ocidental',
]

export const regionGroups = ['Águas Claras', 'Plano Piloto e arredores', 'Lagos e Jardim Botânico'] as const

export function getRegion(slug: string) {
  return regions.find(region => region.slug === slug)
}
