import './globals.css';
import React from 'react';
import Script from 'next/script';
import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Poppins } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import SkillyTalkModal from '@/components/SkillyTalkModal';
import NeuralCursor from '@/components/layout/NeuralCursor';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import GlobalSchema from '@/components/seo/GlobalSchema';
import AIChatbot from '@/components/shared/AIChatbot';
import CookieBanner from '@/components/shared/CookieBanner';
import StickyMobileCTA from '@/components/layout/StickyMobileCTA';
import StickyWhatsApp from '@/components/layout/StickyWhatsApp';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: {
    default: 'Website & eCommerce Development Company in Mohali | Vidhyonix',
    template: '%s | Vidhyonix'
  },
  description: 'Vidhyonix builds fast, mobile-first business websites and online stores for businesses in Mohali, Chandigarh & across India. WhatsApp-ready, delivered in 7–14 days. Get a free quote.',
  keywords: [
    'Website Development Company in Mohali', 'Website Design Chandigarh', 'eCommerce Website Mohali',
    'AI Development Company', 'Software Engineering Partner', 'Next.js Development Company',
    'Custom SaaS Development', 'Headless Ecommerce Technology'
  ],
  authors: [{ name: 'Vidhyonix Engineering Team' }],
  creator: 'Vidhyonix IT Solutions',
  publisher: 'Vidhyonix IT Solutions',
  metadataBase: new URL('https://vidhyonix.com'),
  openGraph: {
    title: 'Website & eCommerce Development Company in Mohali | Vidhyonix',
    description: 'Vidhyonix builds fast, mobile-first business websites and online stores for growing businesses in Mohali, Chandigarh & across India.',
    url: 'https://vidhyonix.com',
    siteName: 'Vidhyonix IT Solutions',
    images: [
      {
        url: '/og-vidhyonix.jpg',
        width: 1200,
        height: 630,
        alt: 'Vidhyonix Logo — Website & eCommerce Development'
      }
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website & eCommerce Development Company in Mohali | Vidhyonix',
    description: 'Fast, mobile-first websites and online stores for growing businesses.',
    images: ['/og-vidhyonix.jpg'],
  },
  alternates: {
    canonical: 'https://vidhyonix.com',
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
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
    }
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceGrotesk.variable} ${poppins.variable}`} style={{ colorScheme: 'dark' }}>
      <head>
        <meta name="theme-color" content="#0b1226" />
        <GlobalSchema />
      </head>
      <body className="bg-brand-dark text-white font-sans antialiased selection:bg-brand-fuchsia/30">
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NFKQYZX8BB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-NFKQYZX8BB');
          `}
        </Script>
        <NeuralCursor />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="scan-line" />
          {children}
          <AIChatbot />
          <CookieBanner />
          <StickyWhatsApp />
          <StickyMobileCTA />
        </ThemeProvider>
        <BreadcrumbSchema />
      </body>
    </html>
  );
}
