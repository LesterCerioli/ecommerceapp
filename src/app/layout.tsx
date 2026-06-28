import type { Metadata } from 'next'


export const metadata: Metadata = {
  title: 'E-Commerce App',
  description: 'Plataforma de e-commerce',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
