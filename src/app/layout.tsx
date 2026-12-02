import localFont from 'next/font/local'
import './globals.css'
import { FloatingWhatsApp } from '@/components/layout/floating-whatsapp'
import { Measurement } from '@/components/measurement'
import { organizationGraph } from '@/lib/seo'
import { business } from '@/lib/business'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'

// Fontes servidas pelo próprio site (sem depender do Google Fonts no build).
const fontBody = localFont({
  src: './fonts/inter-latin-wght.woff2',
  variable: '--font-body',
  weight: '100 900',
  display: 'swap',
})
const fontHeading = localFont({
  src: [
    { path: './fonts/fraunces-latin-opsz.woff2', style: 'normal' },
    { path: './fonts/fraunces-latin-opsz-italic.woff2', style: 'italic' },
  ],
  variable: '--font-heading',
  weight: '100 900',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: 'Rodízio de pizza para eventos em Brasília | Vero Gusto', template: '%s | Vero Gusto' },
  description: 'Rodízio de pizza em domicílio para eventos em Brasília, no Distrito Federal e Entorno. Forno, equipe e pizzas assadas no local. Peça uma proposta.',
  icons: { icon: '/images/favicon/favicon.png', apple: '/images/favicon/favicon.png' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = { themeColor: '#fbf6ee' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${fontBody.variable} ${fontHeading.variable} font-sans antialiased`}>
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-foreground focus:p-4 focus:rounded-lg">Pular para o conteúdo</a>
        <Script id="gtm-script" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-WMKB8GZZ');
        `}</Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationGraph).replace(/</g, '\\u003c') }} />
        <noscript><iframe title="Google Tag Manager" src="https://www.googletagmanager.com/ns.html?id=GTM-WMKB8GZZ" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>
        <Measurement />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
