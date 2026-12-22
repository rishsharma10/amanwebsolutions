import { Metadata } from 'next';
import MoneyPageTemplate, { MoneyPageConfig } from '@/components/locations/MoneyPageTemplate';

export const metadata: Metadata = {
  title: 'Small Business Website Design in Mohali | ₹9,999 Complete Package | Vidhyonix',
  description:
    'Affordable small business website in Mohali for shops, clinics, salons, gyms & coaching institutes at ₹9,999. Mobile-friendly, WhatsApp-ready, live in 5–7 days.',
  alternates: {
    canonical: 'https://vidhyonix.com/small-business-website-mohali',
  },
};

const config: MoneyPageConfig = {
  slug: 'small-business-website-mohali',
  city: 'Mohali',
  eyebrow: 'For Local Shops, Clinics, Salons, Gyms & Coaching Institutes',
  h1: 'Small Business Website Design in Mohali',
  subhead:
    'Stop losing customers who search Google and only find your competitors. Get a clean, mobile-friendly website for your Mohali business starting at ₹9,999 — live in 5–7 days with WhatsApp & Google Maps.',
  defaultInterest: 'Business Website',
  packages: [
    {
      name: 'Starter Website',
      price: '₹9,999',
      badge: 'Best for Local Businesses',
      delivery: 'Delivery: 5–7 days from content received',
      features: [
        'Up to 5 pages (Home, About, Services, Gallery, Contact)',
        'Mobile-friendly design with your logo, colours and photos',
        'WhatsApp chat button + click-to-call',
        'Google Maps, contact form and social links',
        'Basic SEO setup',
      ],
      waText: 'Hi Vidhyonix, I want the ₹9,999 Small Business Website package in Mohali.',
    },
    {
      name: 'Growth Website',
      price: '₹16,999',
      delivery: 'Delivery: 7–10 days',
      features: [
        'Everything in Starter, up to 10 pages',
        'Service-wise pages so local customers find you on Google',
        'Enquiry/booking form with WhatsApp + email alerts',
        'Google Business Profile setup/optimisation',
        'Speed optimisation + Google Analytics + 30 days support',
      ],
      waText: 'Hi Vidhyonix, I want the ₹16,999 Growth Website package for my business.',
    },
  ],
  whyBullets: [
    'Built specifically for Mohali & Tricity clinics, salons, boutiques, gyms & coaching centres.',
    'Turns Instagram & Google Maps visitors into direct WhatsApp enquiries.',
    'No technical headache — send us your photos & details on WhatsApp and we handle the rest.',
    'Domain & website stay 100% in your name.',
    'Pay 50% to start and 50% only after your website is ready to launch.',
    'Live in just 5–7 days.',
  ],
  faqs: [
    {
      q: 'I already have an Instagram page — why do I need a website?',
      a: 'Instagram posts disappear in feeds and do not rank on Google Search. A ₹9,999 website gives your business credibility, shows up when Mohali customers search Google, and lets people see your services, prices, and location in one place.',
    },
    {
      q: 'What if I don’t have professional photos or written text?',
      a: 'You can share basic phone photos and a short voice note of your services on WhatsApp—we structure it cleanly, or write full copy as a simple add-on.',
    },
    {
      q: 'Are there any hidden monthly charges?',
      a: 'No. Domain and hosting are bought directly in your name at actuals. You only pay us if you choose an optional monthly care plan later.',
    },
  ],
  relatedLinks: [
    { label: 'Website Development Mohali', href: '/website-development-mohali' },
    { label: 'eCommerce Website Mohali', href: '/ecommerce-website-development-mohali' },
    { label: 'Website Development Chandigarh', href: '/website-development-chandigarh' },
  ],
};

export default function SmallBusinessWebsiteMohaliPage() {
  return <MoneyPageTemplate config={config} />;
}
