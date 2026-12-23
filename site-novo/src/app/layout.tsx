import { Inter, Oswald } from 'next/font/google'
import './globals.css'
import { FloatingWhatsApp } from '@/components/layout/floating-whatsapp'
import { Measurement } from '@/components/measurement'
import { organizationGraph } from '@/lib/seo'
import { business } from '@/lib/business'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'

const fontBody = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const fontHeading = Oswald({ subsets: ['latin'], variable: '--font-heading', weight: ['600', '700'], display: 'swap' })

const GTM_ID = 'GTM-WMKB8GZZ'

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: 'Rodízio de pizza para eventos em Brasília | Vero Gusto', template: '%s | Vero Gusto' },
  description: 'Rodízio de pizza no estilo napolitano para eventos em Brasília, em todo o Distrito Federal e Entorno. Consulte disponibilidade e receba uma proposta.',
  applicationName: business.name,
  icons: { icon: '/images/favicon/favicon.png', apple: '/images/favicon/favicon.png' },
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
}

export const viewport: Viewport = {
  themeColor: '#DC2626',
  width: 'device-width',
  initialScale: 1,
}

/*
 * O Google Tag Manager é carregado na primeira interação do visitante
 * (toque, clique, rolagem ou tecla) ou 3,5 s depois do carregamento da página,
 * o que acontecer primeiro. Toda conversão exige um clique, então nenhum
 * evento de conversão é perdido: os eventos enviados antes do carregamento
 * ficam na fila do dataLayer e são processados assim que o GTM inicia.
 * Isso tira o GTM do caminho crítico e mantém a página rápida no celular.
 */
const gtmLoader = `(function(w,d,id){w.dataLayer=w.dataLayer||[];var done=false,ev=['pointerdown','keydown','touchstart','scroll'],o={passive:true};function load(){if(done)return;done=true;ev.forEach(function(e){w.removeEventListener(e,load,o)});w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+id;d.head.appendChild(s)}ev.forEach(function(e){w.addEventListener(e,load,o)});function later(){setTimeout(load,3500)}if(d.readyState==='complete')later();else w.addEventListener('load',later)})(window,document,'${GTM_ID}');`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className={`${fontBody.variable} ${fontHeading.variable} font-sans antialiased`}>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-foreground focus:p-4 focus:rounded-lg">Pular para o conteúdo</a>
        <Script id="gtm-script" strategy="afterInteractive">{gtmLoader}</Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationGraph).replace(/</g, '\\u003c') }} />
        <noscript><iframe title="Google Tag Manager" src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>
        <Measurement />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
