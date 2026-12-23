import { business } from '@/lib/business'
import { breadcrumbGraph } from '@/lib/seo'
import { JsonLd } from '@/components/json-ld'

export function SeoPage({ path, name }: { path: string; name: string }) {
  const data = {
    '@context': 'https://schema.org', '@type': 'WebPage',
    '@id': `${business.url}${path}#webpage`, url: `${business.url}${path}`,
    name, inLanguage: 'pt-BR',
    isPartOf: { '@id': `${business.url}/#website` },
    about: { '@id': `${business.url}/#service` },
  }
  return <>
    <JsonLd data={data} />
    {path !== '/' && <JsonLd data={breadcrumbGraph(path, name)} />}
  </>
}
