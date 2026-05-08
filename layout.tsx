import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Roza Imóveis — Butantã · Pinheiros · Granja Viana',
  description: 'Corretora de imóveis especialista em apartamentos. Troca de imóvel com segurança e clareza, do primeiro contato à entrega das chaves.',
  openGraph: {
    title: 'Roza Imóveis',
    description: 'Troca de imóvel com segurança e clareza.',
    url: 'https://rozaimoveis.com',
    siteName: 'Roza Imóveis',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
