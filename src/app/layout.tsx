import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  metadataBase: new URL('https://eventos.tjaembrasil.com.br'),
  title: 'Portal de Eventos Oficiais | TJAEM & CAMEB Brasil',
  description: 'Eventos Oficiais TJAEM & CAMEB Brasil: Seja um Juiz Arbitral e Mediador (FastOffice Asa Norte) e Seminário Nacional 30 Anos da Arbitragem e Mediação no Brasil (Versá Eventos).',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://eventos.tjaembrasil.com.br',
    siteName: 'TJAEM & CAMEB Brasil - Eventos',
    title: 'Portal de Eventos Oficiais — TJAEM & CAMEB Brasil',
    description: 'Inscreva-se nos eventos oficiais do TJAEM e da CAMEB Brasil: Formação Seja um Juiz Arbitral e Mediador e Seminário Nacional 30 Anos.',
    images: [
      {
        url: '/logo-tjaem.png',
        width: 800,
        height: 980,
        alt: 'TJAEM & CAMEB Brasil - Portal de Eventos Oficiais',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Portal de Eventos Oficiais | TJAEM & CAMEB Brasil',
    description: 'Eventos Oficiais TJAEM & CAMEB Brasil: Seja um Juiz Arbitral e Mediador e Seminário Nacional 30 Anos.',
    images: ['/logo-tjaem.png'],
  },
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
