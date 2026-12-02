import type { Metadata } from 'next'
import { business } from './business'
import { regions } from './regions'

interface PageMetadataOptions {
  noindex?: boolean
  image?: { url: string; alt: string }
}

export function pageMetadata(path: string, title: string, description: string, options: PageMetadataOptions = {}): Metadata {
  const fullTitle = `${title} | ${business.name}`
  const image = options.image ?? { url: '/opengraph-image', alt: 'Vero Gusto — rodízio de pizza para eventos em Brasília' }
  return {
    title: { absolute: fullTitle }, description,
    alternates: { canonical: path },
    robots: options.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: 'website', locale: 'pt_BR', siteName: business.name,
      url: path, title: fullTitle, description,
      images: [{ url: image.url, alt: image.alt }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image.url] },
  }
}

const serviceArea = [
  { '@type': 'AdministrativeArea', name: 'Distrito Federal' },
  { '@type': 'Place', name: 'Entorno do Distrito Federal' },
  ...regions.map(region => ({ '@type': 'Place', name: `${region.name}, Brasília - DF` })),
]

export const organizationGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'], '@id': `${business.url}/#organization`,
      name: business.name, url: business.url, telephone: '+55 61 98320-2467',
      taxID: business.cnpj,
      logo: `${business.url}/images/logo-vero-gusto/logo-red.png`,
      image: [`${business.url}/images/authority/fotos-equipe-large.jpeg`, `${business.url}/images/v2/pizza-marguerita-pesto.jpg`],
      sameAs: [business.instagram, business.googleProfile],
      hasMap: business.googleProfile,
      areaServed: serviceArea,
      knowsAbout: ['Rodízio de pizza', 'Pizza napolitana', 'Buffet de pizza para eventos', 'Massa de longa fermentação'],
      description: `${business.serviceText} ${business.coverageText} ${business.productionBaseText}`,
      contactPoint: { '@type': 'ContactPoint', telephone: '+55 61 98320-2467', contactType: 'customer service', availableLanguage: 'Portuguese' },
    },
    { '@type': 'WebSite', '@id': `${business.url}/#website`, url: business.url, name: business.name, inLanguage: 'pt-BR', publisher: { '@id': `${business.url}/#organization` } },
    {
      '@type': 'Service', '@id': `${business.url}/#service`,
      name: 'Rodízio de pizza para eventos em Brasília',
      serviceType: 'Buffet de pizza em domicílio para eventos',
      provider: { '@id': `${business.url}/#organization` },
      areaServed: serviceArea,
      description: `${business.serviceText} ${business.coverageText} ${business.minimumText} ${business.capacityText} ${business.timingText}`,
    },
  ],
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${business.url}${item.path}` })),
  }
}

export function faqJsonLd(items: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
  }
}
