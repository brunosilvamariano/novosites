import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
const title = 'Higienização de estofados, colchões e tapetes | Nítiva'
const description = 'Higienização de sofás, poltronas, colchões e tapetes, além de impermeabilização de estofados. Peça um orçamento pelo WhatsApp.'

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: '/nitiva.svg', type: 'image/svg+xml' } },
  openGraph: { title, description, locale: 'pt_BR', type: 'website', siteName: 'Nítiva Higienização' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300&amp;display=swap" />
        <link rel="stylesheet" href="/scholar/vendor/bootstrap/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/scholar/assets/css/templatemo-scholar.css" />
        <link rel="stylesheet" href="/scholar/assets/css/owl.css" />
        <link rel="stylesheet" href="/scholar/assets/css/rosa-sul.css" />
      </head>
      <body>
        <Script src="/scholar/vendor/jquery/jquery.min.js" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  )
}
