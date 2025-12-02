import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ subsets: ['latin'] })
const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700', '800']
})

export const metadata: Metadata = {
  title: 'PT DIGITALK CREATIVE - Portal Web Platform Digital Profesional',
  description: 'PT DIGITALK CREATIVE adalah perusahaan profesional yang bergerak di bidang portal web platform digital, layanan internet, dan perdagangan umum.',
  keywords: 'digital platform, web development, internet services, creative agency',
  authors: [{ name: 'PT DIGITALK CREATIVE' }],
  openGraph: {
    title: 'PT DIGITALK CREATIVE',
    description: 'Portal Web Platform Digital Tanpa Tujuan Komersial',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="5so3dpxpi3efwk3ygxgi3jvibftv5f" />
      </head>
      <body className={`${poppins.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}