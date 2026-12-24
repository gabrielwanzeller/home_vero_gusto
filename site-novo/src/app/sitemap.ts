import type { MetadataRoute } from 'next'
import { business } from '@/lib/business'

const routes: { path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/orcamento', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/rodizio-de-pizza-em-casa', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pizza-para-aniversario', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/buffet-de-pizza', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pizza-para-festa-infantil', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pizza-para-festa-de-15-anos', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pizza-para-casamento', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pizza-para-eventos-corporativos', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/cardapio', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/tipos-de-evento', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/avalie', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/linktree', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/politica-de-privacidade', priority: 0.2, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(route => ({
    url: `${business.url}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
