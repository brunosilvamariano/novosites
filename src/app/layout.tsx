import type { Metadata } from 'next'
import type { ReactNode } from 'react'
const title = 'Carol Durando | Psicóloga e Sexóloga | CRP 12/11078'
const description = 'Atendimento psicológico presencial e online com Carol Durando. Psicologia, sexologia, orientação profissional e palestras.'
export const metadata: Metadata = {
  title, description, authors: [{ name: 'Carol Durando' }],
  icons: { icon: '/brand/carol-durando/carol-symbol-oficial.png' },
  openGraph: { title, description, locale: 'pt_BR', type: 'website', siteName: 'Carol Durando' },
  twitter: { card: 'summary_large_image', title, description },
}
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>
}
