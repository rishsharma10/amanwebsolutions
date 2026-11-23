import { Metadata } from 'next';
import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopBanner from '@/components/home/TopBanner';
import { isDiwaliOfferActive } from '@/lib/promotions';
import DiwaliSectionDivider from '@/components/shared/DiwaliSectionDivider';

// 15 Sections in exact sequential order
import Hero from '@/components/home/Hero';
import Trust from '@/components/home/Trust';
import LiveDemosSection from '@/components/home/LiveDemosSection';
import WhatWeBuild from '@/components/home/WhatWeBuild';
import BusinessProblems from '@/components/home/BusinessProblems';
import AICapabilities from '@/components/home/AICapabilities';
import SoftwareEngineeringSection from '@/components/home/SoftwareEngineeringSection';
import EcommerceTechSection from '@/components/home/EcommerceTechSection';
import IndustriesSection from '@/components/home/IndustriesSection';
import CaseStudiesSection from '@/components/home/CaseStudiesSection';
import TechStackSection from '@/components/home/TechStackSection';
import HowWeWork from '@/components/home/HowWeWork';
import WhyVidhyonix from '@/components/home/WhyVidhyonix';
import FreeToolsSection from '@/components/home/FreeToolsSection';
import HomeFAQs from '@/components/home/HomeFAQs';
import FinalCTA from '@/components/home/FinalCTA';

export const metadata: Metadata = {
  title: 'Vidhyonix | AI, Software & Product Engineering Partner',
  description: 'We design and build intelligent software products, AI systems, SaaS platforms, automation workflows, ecommerce experiences, and custom digital solutions for ambitious businesses.',
  alternates: {
    canonical: 'https://vidhyonix.com',
  },
  openGraph: {
    title: 'Vidhyonix | AI, Software & Product Engineering Partner',
    description: 'We design and build intelligent software products, AI systems, SaaS platforms, automation workflows, and modern ecommerce experiences.',
    url: 'https://vidhyonix.com',
    type: 'website'
  }
};

export default function Home() {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://vidhyonix.com/#organization',
        'name': 'Vidhyonix IT Solutions',
        'alternateName': 'Vidhyonix',
        'url': 'https://vidhyonix.com',
        'logo': 'https://vidhyonix.com/favicon.png',
        'email': 'vidhyonixitsolutions@gmail.com',
        'telephone': '+91 8770283188',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Mohali, Chandigarh',
          'addressCountry': 'IN'
        },
        'sameAs': [
          'https://www.linkedin.com/company/vidhyonix-it-solutions/',
          'https://www.instagram.com/vidhyonix/',
          'https://www.facebook.com/people/Vidhyonix/61580259069806/'
        ]
      },
      {
        '@type': 'WebSite',
        '@id': 'https://vidhyonix.com/#website',
        'url': 'https://vidhyonix.com',
        'name': 'Vidhyonix',
        'publisher': {
          '@id': 'https://vidhyonix.com/#organization'
        }
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://cafe.vidhyonix.com/#software',
        'name': 'Vidhyonix Cafe Ordering System',
        'applicationCategory': 'BusinessApplication, FoodAndDrinkApplication',
        'operatingSystem': 'Web, iOS, Android',
        'url': 'https://cafe.vidhyonix.com',
        'description': 'Zero-commission contactless QR dining and online ordering platform with real-time kitchen display synchronization.',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'INR',
          'availability': 'https://schema.org/OnlineOnly'
        }
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://ecommerce.vidhyonix.com/#software',
        'name': 'Vidhyonix Headless Storefront Experience',
        'applicationCategory': 'BusinessApplication, ShoppingApplication',
        'operatingSystem': 'Web, iOS, Android',
        'url': 'https://ecommerce.vidhyonix.com',
        'description': 'Ultra-fast headless ecommerce platform built with Next.js App Router, dynamic drawer cart, sub-second product routing, and Razorpay/Stripe checkout.',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'INR',
          'availability': 'https://schema.org/OnlineOnly'
        }
      },
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://skillytalk.com/#software',
        'name': 'SkillyTalk AI Candidate Evaluation Platform',
        'applicationCategory': 'BusinessApplication, AIApplication',
        'operatingSystem': 'Web, Cloud',
        'url': 'https://skillytalk.com',
        'description': 'Autonomous conversational voice AI interview and talent merit evaluation platform with live code sandbox and proctoring.',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD',
          'availability': 'https://schema.org/OnlineOnly'
        }
      }
    ]
  };

  return (
    <>
      <main className="relative overflow-x-hidden bg-brand-dark min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
        />
        {/* Top Festive Promotional Banner Slider (Valid till 10 Nov 2026) */}
        {isDiwaliOfferActive() && <TopBanner />}
        <Header bannerPresent={isDiwaliOfferActive()} />
        {/* Section 1: Hero */}
        <Hero />
        {/* Diwali Divider 1: Diya */}
        <DiwaliSectionDivider variant="diya" label="Illuminating Enterprise Technology" />
        {/* Section 2: Trust / Credibility */}
        <Trust />
        {/* Section 2.5: Live Production Demos (Cafe, Ecommerce, SkillyTalk AI) */}
        <LiveDemosSection />
        {/* Section 3: What Can We Build For You? */}
        <WhatWeBuild />
        {/* Diwali Divider 2: Firecracker */}
        <DiwaliSectionDivider variant="firecracker" label="Igniting Digital Innovation" />
        {/* Section 4: Business Problems We Solve */}
        <BusinessProblems />
        {/* Section 5: AI Capabilities */}
        <AICapabilities />
        {/* Diwali Divider 3: Rangoli */}
        <DiwaliSectionDivider variant="rangoli" label="Shubh Deepavali • Festival of Smart Tech" />
        {/* Section 6: Software & Product Engineering */}
        <SoftwareEngineeringSection />
        {/* Section 7: Ecommerce Technology */}
        <EcommerceTechSection />
        {/* Diwali Divider 4: Diya */}
        <DiwaliSectionDivider variant="diya" label="Lighting Scalable Commerce" />
        {/* Section 8: Industries */}
        <IndustriesSection />
        {/* Section 9: Case Studies */}
        <CaseStudiesSection />
        {/* Diwali Divider 5: Firecracker */}
        <DiwaliSectionDivider variant="firecracker" label="Breakthrough Results & Growth" />
        {/* Section 10: Technology Stack */}
        <TechStackSection />
        {/* Section 11: How We Work */}
        <HowWeWork />
        {/* Section 12: Why Vidhyonix */}
        <WhyVidhyonix />
        {/* Diwali Divider 6: Rangoli */}
        <DiwaliSectionDivider variant="rangoli" label="Engineering Excellence • Shubh Deepavali" />
        {/* Section 13: Free Tools / Assessments */}
        <FreeToolsSection />
        {/* Section 14: FAQs */}
        <HomeFAQs />
        {/* Diwali Divider 7: Diya */}
        <DiwaliSectionDivider variant="diya" label="Build Smarter This Festive Season" />
        {/* Section 15: Final CTA */}
        <FinalCTA />
        <Footer />
      </main>
    </>
  );
}