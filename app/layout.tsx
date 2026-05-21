import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'BKS Grow Diagnóstico — Backstage Grow',
  description:
    'Descubra em qual estágio sua empresa está e receba um plano de ação personalizado para crescer com mais margem.',
  openGraph: {
    title: 'BKS Grow Diagnóstico',
    description: 'Diagnóstico estratégico gratuito para empresas do setor de eventos.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  )
}
