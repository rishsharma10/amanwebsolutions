import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  MapPin,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  MessageSquare,
  Globe2,
  ShoppingCart,
  RefreshCw,
  Search,
  Map,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Website Development Company in Chandigarh from ₹9,999 | Vidhyonix',
  description:
    'Vidhyonix builds websites and online stores for Chandigarh businesses from ₹9,999. Mobile-friendly, WhatsApp enquiries, Google Maps, real local work. Get a free quote today.',
  alternates: {
    canonical: 'https://vidhyonix.com/locations/chandigarh',
  },
  openGraph: {
    title: 'Website Development Company in Chandigarh from ₹9,999 | Vidhyonix',
    description:
      'Vidhyonix builds websites and online stores for Chandigarh businesses from ₹9,999. Mobile-friendly, WhatsApp enquiries, Google Maps, real local work. Get a free quote today.',
    url: 'https://vidhyonix.com/locations/chandigarh',
    type: 'website',
    images: [
      {
        url: '/favicon.png',
        width: 1200,
        height: 630,
        alt: 'Website Development Company in Chandigarh - Vidhyonix',
      },
    ],
  },
};

const whatsappUrl =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20a%20website%20in%20Chandigarh.';

const services = [
  {
    icon: Globe2,
    title: 'Business Websites',
    desc: 'Fast, mobile-first websites with your services, photo gallery, Google Maps, click-to-call, and WhatsApp enquiry buttons.',
  },
  {
    icon: ShoppingCart,
    title: 'eCommerce Stores',
    desc: 'Sell products directly with zero marketplace commission — product catalogue, cart, UPI/cards checkout, and WhatsApp order alerts.',
  },
  {
    icon: RefreshCw,
    title: 'Website Redesigns',
    desc: 'Upgrade slow, outdated templates into clean, modern mobile-first sites that load fast and convert Chandigarh searchers into calls.',
  },
  {
    icon: Search,
    title: 'Local SEO',
    desc: 'Proper page titles, clean structure, FAQ/LocalBusiness schema, and local service pages so customers find you on Google.',
  },
  {
    icon: Map,
    title: 'Google Business Profile Setup',
    desc: 'Optimise your Google Maps listing with categories, services, photos, and website links to capture "near me" searches across Tricity.',
  },
];

const realWork = [
  {
    name: 'Wicker Vibes',
    url: 'https://wickervibes.com',
    image: '/images/work/wickervibes.jpg',
    tag: 'Business & Catalogue Website',
    desc: 'Premium outdoor furniture storefront with curated collections, mobile browsing, and direct enquiry flow.',
  },
  {
    name: 'Nirakt',
    url: 'https://nirakt.com',
    image: '/images/work/nirakt.jpg',
    tag: 'eCommerce Store',
    desc: 'Full online store and rental platform for studio equipment and IT products with smooth category navigation and checkout.',
  },
  {
    name: 'Madam Jan',
    url: 'https://madamjanindia.com',
    image: '/images/work/madamjan.jpg',
    tag: 'Custom Shopify Store',
    desc: 'Custom Shopify storefront with interactive 3D product showcase and mobile-optimised shopping experience.',
  },
];

const pricingPackages = [
  {
    name: 'Starter Website',
    price: '₹9,999',
    timeline: '5–7 days',
    features: [
      'Up to 5 pages (Home, About, Services, Gallery, Contact)',
      'Mobile-first design with your logo & photos',
      'WhatsApp chat button + click-to-call',
      'Google Maps, enquiry form & basic SEO',
    ],
  },
  {
    name: 'Growth Website',
    price: '₹16,999',
    timeline: '7–10 days',
    popular: true,
    features: [
      'Everything in Starter, up to 10 pages',
      'Service-wise SEO pages for Google ranking',
      'Google Business Profile setup/optimisation',
      'Speed optimisation, GA4 & 30 days free support',
    ],
  },
  {
    name: 'Starter Store',
    price: '₹14,999',
    timeline: '7–10 days',
    features: [
      'Online store with up to 30 products uploaded',
      'Categories, search, cart & UPI/card checkout',
      'WhatsApp order enquiry button',
      'Training to add products yourself',
    ],
  },
  {
    name: 'Growth Store',
    price: '₹24,999',
    timeline: '10–14 days',
    features: [
      'Everything in Starter Store, up to 100 products',
      'Discount coupons & abandoned-cart WhatsApp reminders',
      'Instagram selling setup + Google Business Profile',
      'Order/invoice setup & 30 days free support',
    ],
  },
];

const areasServed = [
  'Sector 17',
  'Sector 22',
  'Sector 34',
  'Sector 35',
  'Sector 43',
  'IT Park',
  'Manimajra',
  'Panchkula',
  'Mohali',
];

const faqs = [
  {
    q: 'How much does a website cost in Chandigarh?',
    a: 'Business websites start at ₹9,999 (Starter, up to 5 pages) and ₹16,999 (Growth, up to 10 pages). Online stores start at ₹14,999 (Starter Store, up to 30 products) and ₹24,999 (Growth Store, up to 100 products). Terms are 50% advance, 50% on launch, with domain and hosting extra at actuals in your name.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'Most Chandigarh business websites launch in 5–10 days after we receive your logo, photos, and content. Online stores usually take 7–14 days depending on product count.',
  },
  {
    q: 'Can customers order or enquire directly on WhatsApp?',
    a: 'Yes. Every website and online store includes sticky WhatsApp chat buttons, click-to-call, and WhatsApp order/enquiry alerts so Chandigarh customers can reach you in one tap.',
  },
  {
    q: 'Can you redesign an existing slow or outdated website?',
    a: 'Yes. We rebuild outdated sites into fast, mobile-first websites with clean SEO structure, Google Maps integration, and proper WhatsApp/form lead tracking.',
  },
  {
    q: 'Do you provide training and support after launch?',
    a: 'Yes. We train you to update photos, text, prices, and products yourself. Growth packages also include 30 days of free post-launch support.',
  },
];

export default function ChandigarhLocationPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': 'https://vidhyonix.com/locations/chandigarh/#localbusiness',
        name: 'Vidhyonix IT Solutions - Chandigarh',
        description:
          'Vidhyonix builds websites and online stores for Chandigarh businesses from ₹9,999. Mobile-friendly, WhatsApp enquiries, Google Maps, real local work.',
        url: 'https://vidhyonix.com/locations/chandigarh',
        telephone: '+91 8770283188',
        email: 'vidhyonixitsolutions@gmail.com',
        priceRange: '₹9,999 - ₹24,999+',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sector 119, Balongi',
          addressLocality: 'Mohali',
          addressRegion: 'Punjab',
          postalCode: '160055',
          addressCountry: 'IN',
        },
        areaServed: areasServed.map((area) => ({
          '@type': 'Place',
          name: area,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vidhyonix.com' },
          { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://vidhyonix.com/locations' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Chandigarh',
            item: 'https://vidhyonix.com/locations/chandigarh',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-brand-dark text-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      <Header />

      {/* HERO */}
      <section className="relative pt-36 pb-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono uppercase tracking-wider">
            <MapPin size={14} /> Chandigarh · Mohali · Panchkula
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Website Development Company in Chandigarh
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Looking for a website development company in Chandigarh that understands local customers? Vidhyonix, based in Mohali, builds fast, mobile-friendly websites and online stores for Chandigarh boutiques, salons, clinics, gyms, coaching institutes, and retailers — starting at <strong className="text-white">₹9,999</strong>, with WhatsApp enquiries built in.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/get-quote"
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-cyan/20"
            >
              <span>Get Free Quote</span>
              <ArrowRight size={17} />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageSquare size={17} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 1. SERVICES IN CHANDIGARH */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
              Services in Chandigarh
            </h2>
            <p className="text-sm text-slate-400">
              Everything local businesses need to get found on Google and turn visitors into WhatsApp enquiries.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-cyan/15 text-brand-cyan flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white">{s.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. REAL WORK */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
              Real client work — live websites you can check
            </h2>
            <p className="text-sm text-slate-400">
              Real businesses, real products, real storefronts built by our team.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {realWork.map((work) => (
              <div
                key={work.name}
                className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full bg-slate-900 overflow-hidden">
                  <img
                    src={work.image}
                    alt={`${work.name} live website built by Vidhyonix`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase text-brand-cyan">
                      {work.tag}
                    </span>
                    <h3 className="text-lg font-heading font-bold text-white">{work.name}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{work.desc}</p>
                  </div>
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-cyan hover:underline"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRICING SNAPSHOT */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
              Transparent Chandigarh Website Pricing
            </h2>
            <p className="text-sm text-slate-400">
              50% advance to start, 50% on launch. Domain and hosting are extra at actuals and registered in your name.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pricingPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={`p-6 rounded-2xl border flex flex-col justify-between space-y-5 ${
                  pkg.popular
                    ? 'bg-brand-cyan/[0.06] border-brand-cyan/40'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-heading font-bold text-white">{pkg.name}</h3>
                    <span className="text-[11px] font-mono text-slate-400">{pkg.timeline}</span>
                  </div>
                  <div className="text-3xl font-heading font-extrabold text-brand-cyan">
                    {pkg.price}
                  </div>
                  <ul className="space-y-2 pt-2">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 size={14} className="text-brand-cyan shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/get-quote"
                  className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-heading font-bold text-center transition-colors"
                >
                  Get Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. AREAS SERVED */}
      <section className="py-14 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-5">
          <h2 className="text-2xl font-heading font-bold text-white">
            Areas We Serve Across Chandigarh &amp; Tricity
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {areasServed.map((area) => (
              <span
                key={area}
                className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
              >
                {area}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400 pt-2">
            Explore more:{' '}
            <Link href="/website-development-chandigarh" className="text-brand-cyan hover:underline">
              Website Development Chandigarh
            </Link>{' '}
            ·{' '}
            <Link href="/ecommerce-website-development-mohali" className="text-brand-cyan hover:underline">
              eCommerce Website Development Mohali
            </Link>{' '}
            ·{' '}
            <Link href="/blog/website-cost-in-mohali" className="text-brand-cyan hover:underline">
              Website Cost Guide (2026)
            </Link>{' '}
            ·{' '}
            <Link href="/get-quote" className="text-brand-cyan hover:underline">
              Get a Free Quote
            </Link>
          </p>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
              >
                <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="p-8 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 text-center space-y-5">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
              Ready to launch your Chandigarh website?
            </h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto">
              Tell us about your business and get a clear, written quote within 24 hours — no obligation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/get-quote"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Get Free Quote</span>
                <ArrowRight size={17} />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <MessageSquare size={17} />
                <span>WhatsApp +91 87702 83188</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
