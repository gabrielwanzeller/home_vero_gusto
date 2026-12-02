import { business } from '@/lib/business'

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function SeoPage({ path, name, description }: { path: string; name: string; description?: string }) {
  return <JsonLd data={{
    '@context': 'https://schema.org', '@type': 'WebPage',
    '@id': `${business.url}${path}#webpage`, url: `${business.url}${path}`,
    name, description, inLanguage: 'pt-BR',
    isPartOf: { '@id': `${business.url}/#website` },
    about: { '@id': `${business.url}/#service` },
  }} />
}
