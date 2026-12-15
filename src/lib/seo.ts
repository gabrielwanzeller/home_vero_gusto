import type { Metadata } from 'next'
import { business, faqs, menuCategories } from './business'

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: `${title} | ${business.name}` }, description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website', locale: 'pt_BR', siteName: business.name,
      url: path, title: `${title} | ${business.name}`, description,
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Vero Gusto — rodízio de pizza para eventos em Brasília' }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | ${business.name}`, description, images: ['/opengraph-image'] },
  }
}

const serviceArea = [
  { '@type': 'AdministrativeArea', name: 'Distrito Federal' },
  { '@type': 'Place', name: 'Entorno do Distrito Federal' },
]

export const organizationGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': `${business.url}/#organization`,
      name: business.name, url: business.url, telephone: '+55 61 98320-2467',
      taxID: business.cnpj,
      logo: `${business.url}/images/logo-vero-gusto/logo-red.png`,
      image: `${business.url}/images/authority/fotos-equipe-large.jpeg`,
      sameAs: [business.instagram, business.googleProfile],
      contactPoint: {
        '@type': 'ContactPoint', telephone: '+55 61 98320-2467', contactType: 'customer service',
        availableLanguage: 'Portuguese', areaServed: 'BR',
      },
      areaServed: serviceArea,
      description: `${business.serviceText} ${business.coverageText} ${business.productionBaseText}`,
    },
    { '@type': 'WebSite', '@id': `${business.url}/#website`, url: business.url, name: business.name, inLanguage: 'pt-BR', publisher: { '@id': `${business.url}/#organization` } },
    {
      '@type': 'Service', '@id': `${business.url}/#service`,
      name: 'Rodízio de pizza para eventos em Brasília',
      serviceType: 'Buffet de pizza em domicílio para eventos',
      provider: { '@id': `${business.url}/#organization` },
      areaServed: serviceArea,
      description: `${business.serviceText} ${business.coverageText} ${business.minimumText} ${business.capacityText} ${business.timingText}`,
      offers: {
        '@type': 'Offer', priceCurrency: 'BRL',
        description: 'Preço por pessoa sob consulta, conforme número de convidados, data, duração e cardápio.',
        availability: 'https://schema.org/InStock',
        url: `${business.url}/orcamento`,
      },
    },
  ],
}

/** Perguntas frequentes visíveis na página, no formato FAQPage. */
export const faqGraph = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question', name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

/** Catálogo do cardápio no formato Menu. */
export const menuGraph = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  '@id': `${business.url}/cardapio#menu`,
  name: 'Cardápio Vero Gusto para eventos',
  inLanguage: 'pt-BR',
  provider: { '@id': `${business.url}/#organization` },
  hasMenuSection: menuCategories.map(category => ({
    '@type': 'MenuSection', name: category.title,
    hasMenuItem: category.items.map(item => ({ '@type': 'MenuItem', name: item })),
  })),
}

/** Trilha de navegação (início > página). */
export function breadcrumbGraph(path: string, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: business.url },
      { '@type': 'ListItem', position: 2, name, item: `${business.url}${path}` },
    ],
  }
}
