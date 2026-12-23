'use client'

import { useEffect } from 'react'
import { trackEvent } from '@/lib/measurement'

/**
 * Envia ao dataLayer (GTM) os cliques que importam para o Google Ads.
 * Os nomes de evento existentes (click_contact, generate_form) foram mantidos
 * para não quebrar os acionadores já configurados no GTM. O parâmetro
 * `placement` informa em qual parte da página o clique aconteceu.
 */
export function Measurement() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
      if (!target) return
      if (/https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(target.href)) {
        trackEvent('click_contact', { contact_method: 'whatsapp', placement: target.dataset.placement || 'link' })
      }
      if (target.getAttribute('href') === '/orcamento#solicitar') {
        trackEvent('generate_form', { form_name: 'event_quote', placement: target.dataset.placement || 'cta' })
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])
  return null
}
