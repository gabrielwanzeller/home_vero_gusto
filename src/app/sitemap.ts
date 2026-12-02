import type { MetadataRoute } from 'next'
import { business } from '@/lib/business'
import { pastEvents } from '@/lib/events'
import { regions } from '@/lib/regions'

// Atualize esta data ao publicar mudanças relevantes de conteúdo.
const lastModified = new Date('2026-12-01')

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: '', priority: 1 },
    { path: '/cardapio', priority: 0.8 },
    { path: '/orcamento', priority: 0.9 },
    { path: '/tipos-de-evento', priority: 0.6 },
    { path: '/regioes', priority: 0.7 },
    { path: '/eventos', priority: 0.6 },
    ...regions.map(region => ({ path: `/regioes/${region.slug}`, priority: 0.8 })),
    ...pastEvents.map(event => ({ path: `/eventos/${event.slug}`, priority: 0.5 })),
  ]
  return pages.map(page => ({ url: `${business.url}${page.path}`, lastModified, priority: page.priority }))
}
