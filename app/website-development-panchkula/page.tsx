import { Metadata } from 'next';
import MoneyPageTemplate, { MoneyPageConfig } from '@/components/locations/MoneyPageTemplate';

export const metadata: Metadata = {
  title: 'Website Development Company in Panchkula | Free Quote | Vidhyonix',
  description:
    'Mobile-first website development and online stores in Panchkula. Serving Sector 5, 11, 20, Pinjore & Tricity businesses in 5–14 days. Get a free quote.',
  alternates: {
    canonical: 'https://vidhyonix.com/website-development-panchkula',
  },
};

const config: MoneyPageConfig = {
  slug: 'website-development-panchkula',
  city: 'Panchkula',
  eyebrow: 'Serving Panchkula · Sector 5, 11, 20, MDC & Tricity',
  h1: 'Website Development Company in Panchkula',
  subhead:
    'Professional business websites and online stores for Panchkula businesses — built to generate WhatsApp enquiries, Google Maps calls, and online orders in 5–14 days. Request a free quote.',
  defaultInterest: 'Business Website',
  packages: [
    {
      name: 'Starter Website',
      price: 'Free Quote',
      delivery: 'Delivery: 5–7 days from content received',
      features: [
        'Up to 5 pages (Home, About, Services, Gallery, Contact)',
        'Mobile-friendly design with your logo, colours and photos',
        'WhatsApp chat button + click-to-call',
        'Google Maps, contact form and social links',
        'Basic SEO setup',
      ],
      waText: 'Hi Vidhyonix, I want a free quote for the Starter Website package in Panchkula.',
    },
    {
      name: 'Growth Website',
      price: 'Free Quote',
      badge: 'Most Popular',
      delivery: 'Delivery: 7–10 days',
      features: [
        'Everything in Starter, up to 10 pages',
        'Service-wise pages so Panchkula customers find you on Google',
        'Enquiry/booking form with WhatsApp + email alerts',
        'Google Business Profile setup/optimisation',
        'Speed optimisation + Google Analytics + 30 days support',
      ],
      waText: 'Hi Vidhyonix, I want a free quote for the Growth Website package in Panchkula.',
    },
  ],
  whyBullets: [
    'Nearby Tricity team — quick turnaround and direct WhatsApp/phone access.',
    'Proven live websites: wickervibes.com, nirakt.com, and madamjanindia.com.',
    'Designed for mobile visitors so customers call or WhatsApp in one tap.',
    '100% ownership of domain, website code, and content.',
    '50% advance, 50% on launch — no hidden monthly lock-in.',
    '30 days free post-launch support on Growth packages.',
  ],
  faqs: [
    {
      q: 'How much does a business website cost in Panchkula?',
      a: 'It depends on the number of pages and features like online payments or booking. Tell us what you need and we will send a free, exact written quote within 24 hours.',
    },
    {
      q: 'Do you cover Zirakpur, Pinjore, and Kalka as well?',
      a: 'Yes, we serve the entire Tricity region including Panchkula, MDC, Zirakpur, Mohali, and Chandigarh.',
    },
    {
      q: 'Can I update photos and prices myself later?',
      a: 'Yes, we train you after launch so you can update text, images, and products easily.',
    },
  ],
  relatedLinks: [
    { label: 'Website Development Mohali', href: '/website-development-mohali' },
    { label: 'Website Development Chandigarh', href: '/website-development-chandigarh' },
    { label: 'eCommerce Website Mohali', href: '/ecommerce-website-development-mohali' },
  ],
};

export default function WebsiteDevelopmentPanchkulaPage() {
  return <MoneyPageTemplate config={config} />;
}
