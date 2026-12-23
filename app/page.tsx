import { Metadata } from 'next';
import React from 'react';
import TopBanner from '@/components/home/TopBanner';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import DesktopMobileShowcase from '@/components/home/DesktopMobileShowcase';
import WorkProofStrip from '@/components/home/WorkProofStrip';
import WhoWeHelp from '@/components/home/WhoWeHelp';
import HeroServices from '@/components/home/HeroServices';
import PricingSection from '@/components/home/PricingSection';
import WhyProcessTestimonialsFAQ from '@/components/home/WhyProcessTestimonialsFAQ';

export const metadata: Metadata = {
  title: 'Website & eCommerce Development Company in Mohali | Vidhyonix',
  description:
    'Vidhyonix builds business websites from ₹9,999 and online stores from ₹14,999 for businesses in Mohali, Chandigarh & across India. WhatsApp-ready, mobile-first, delivered in 7–14 days. Get a free quote in 24 hours.',
  alternates: {
    canonical: 'https://vidhyonix.com',
  },
  openGraph: {
    title: 'Website & eCommerce Development Company in Mohali | Vidhyonix',
    description:
      'Vidhyonix builds business websites from ₹9,999 and online stores from ₹14,999 for businesses in Mohali, Chandigarh & across India.',
    url: 'https://vidhyonix.com',
    type: 'website',
    images: [
      {
        url: '/og-vidhyonix.jpg',
        width: 1200,
        height: 630,
        alt: 'Vidhyonix Logo',
      },
    ],
  },
};

export default function Home() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How much does a website cost in Mohali/Chandigarh?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our business websites start at ₹9,999 and online stores at ₹14,999. Final price depends on pages/products and features — you get an exact written quote before paying anything beyond the 50% advance.',
        },
      },
      {
        '@type': 'Question',
        name: 'How long will my website take?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Starter websites: 5–7 days. Growth websites: 7–10 days. Stores: 7–14 days, counted from when we receive your logo, photos and product details.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will I be able to update the website myself?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. We train you to edit text, photos and products. If you prefer, we offer affordable monthly care plans.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you help with Google and getting customers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Growth packages include Google Business Profile setup and basic SEO. We can also help with ads and social media setup separately.',
        },
      },
      {
        '@type': 'Question',
        name: 'What do I need to provide?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Your logo, business details, photos and product list (for stores). Don't have content? We can write it for you as an add-on.",
        },
      },
      {
        '@type': 'Question',
        name: 'How do payments work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '50% advance to start, 50% on launch. Domain/hosting extra at actuals, purchased in your name.',
        },
      },
    ],
  };

  return (
    <main className="relative overflow-x-hidden bg-brand-dark min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <TopBanner />
      <Header bannerPresent={true} />
      <Hero />
      <DesktopMobileShowcase />
      <WorkProofStrip />
      <WhoWeHelp />
      <HeroServices />
      <PricingSection />
      <WhyProcessTestimonialsFAQ />
      <Footer />
    </main>
  );
}
