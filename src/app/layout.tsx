import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import ThemeRegistry from '@/ThemeRegistry/ThemeRegistry';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    template: '%s | Celion Chile',
    default: 'Celion Chile - Próxima Apertura',
  },
  description:
    'Celion llega a Chile. Descubre suplementos de calidad excepcional, formulados científicamente para actuar a nivel celular y promover la longevidad y el bienestar integral.',
  keywords: [
    'Celion',
    'Chile',
    'Longevidad',
    'Suplementos',
    'Bienestar Celular',
    'Salud Integral',
    'Ciencia',
    'Naturaleza',
    'Biotecnología',
    'Anti-aging',
  ],
  authors: [{ name: 'Celion Chile' }],
  creator: 'Celion Chile',
  publisher: 'Celion Chile',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Celion Chile - Próxima Apertura',
    description:
      'Transformando vidas a través de la ciencia y la naturaleza. Muy pronto podrás disfrutar de nuestros productos en Chile.',
    url: 'https://celion.cl',
    siteName: 'Celion Chile',
    images: [
      {
        url: '/assets/logo-celion.png', // Fallback image for sharing
        width: 800,
        height: 600,
        alt: 'Celion Chile Logo',
      },
    ],
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Celion Chile - Próxima Apertura',
    description:
      'Celion llega a Chile con suplementos diseñados para la longevidad y la salud celular.',
    images: ['/assets/logo-celion.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
