import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopBanner from '@/components/home/TopBanner';
import QuoteForm from '@/components/shared/QuoteForm';
import {
  ArrowRight, MessageCircle, Globe, ShoppingCart, CalendarCheck,
  CheckCircle2, MapPin, ExternalLink
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Website Development Company in Mohali | Affordable Websites & Online Stores',
  description:
    'Looking for a website development company in Mohali? Vidhyonix builds affordable, professional websites and online stores for local businesses. Real client work, WhatsApp support, free quote.',
  alternates: {
    canonical: 'https://vidhyonix.com/website-development-mohali',
  },
  openGraph: {
    title: 'Website Development Company in Mohali | Affordable Websites & Online Stores',
    description:
      'Vidhyonix builds affordable, professional websites and online stores for Mohali, Chandigarh and Panchkula businesses. Real client work, WhatsApp support, free quote.',
    url: 'https://vidhyonix.com/website-development-mohali',
    type: 'website',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore%20in%20Mohali.';

const faqs = [
  {
    q: 'How much does a website cost in Mohali?',
    a: 'It depends on pages and features. Small business websites are our most affordable package; online stores cost more because of payments and product setup. Tell us what you need and we will send a free, exact quote — no obligation.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'Most business websites take 5–10 days after we receive your logo, photos and content. Online stores usually take 7–14 days depending on product count.',
  },
  {
    q: 'I only have Instagram. Do I need a website?',
    a: 'Instagram is great for discovery, but customers check Google before buying. A website builds trust, shows up in Google searches like "salon near me", and takes orders/enquiries without commission.',
  },
  {
    q: 'Can I update the website myself?',
    a: 'Yes. We include training so you can change photos, prices, products and offers without paying a developer every time.',
  },
  {
    q: 'Do you work with businesses outside Mohali?',
    a: 'Yes — Chandigarh, Panchkula and across India. Everything can be done on WhatsApp and calls.',
  },
];

export default function WebsiteDevelopmentMohaliPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://vidhyonix.com/#localbusiness-mohali',
        name: 'Vidhyonix IT Solutions',
        url: 'https://vidhyonix.com/website-development-mohali',
        telephone: '+91 87702 83188',
        email: 'hello@vidhyonix.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sector 119, Balongi',
          addressLocality: 'Mohali',
          addressRegion: 'Punjab',
          postalCode: '160055',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'City', name: 'Mohali' },
          { '@type': 'City', name: 'Chandigarh' },
          { '@type': 'City', name: 'Panchkula' },
        ],
      },
      {
        '@type': 'Organization',
        name: 'Vidhyonix IT Solutions',
        url: 'https://vidhyonix.com',
        logo: 'https://vidhyonix.com/favicon.png',
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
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
      <TopBanner />
      <Header bannerPresent={true} />

      {/* HERO */}
      <section className="pt-12 pb-20 md:pt-16 md:pb-24 border-b border-white/10 relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono font-semibold">
            <MapPin size={13} />
            <span>Mohali · Chandigarh · Panchkula</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Website Development Company in Mohali
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            We build affordable, professional websites and online stores for Mohali, Chandigarh and Panchkula businesses — boutiques, salons, clinics, gyms, coaching institutes and retailers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/get-quote"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-all"
            >
              <span>Get a Free Quote</span>
              <ArrowRight size={18} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/45 text-white font-heading font-bold text-base flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 pt-1">
            Based in Mohali · Real client work · Reply on WhatsApp within business hours
          </p>
        </div>
      </section>

      {/* SECTION: IS YOUR BUSINESS ONLY ON INSTAGRAM AND WHATSAPP? */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center">
            Is your business only on Instagram and WhatsApp?
          </h2>
          <div className="space-y-4">
            {[
              'Customers Google you before they visit. If they find only an Instagram page, many choose the competitor with a proper website.',
              'A website makes you look established, shows your services and prices clearly, and takes enquiries 24x7 — even while you sleep.',
              'Selling products? Your own online store means no marketplace commission on every order.',
            ].map((point) => (
              <div
                key={point}
                className="p-5 rounded-2xl bg-brand-dark border border-white/10 flex items-start gap-3"
              >
                <CheckCircle2 size={18} className="text-brand-cyan shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: WHAT WE BUILD FOR LOCAL BUSINESSES */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center mb-10">
            What we build for local businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-cyan/10 text-brand-cyan flex items-center justify-center">
                <Globe size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">1. Business websites</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Services, photos, Google Maps, click-to-call, WhatsApp button, enquiry form.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <ShoppingCart size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">2. Online stores</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Product catalogue, cart, UPI/card payments, order alerts on WhatsApp.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-violet/15 text-brand-cyan flex items-center justify-center">
                <CalendarCheck size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">3. Booking/enquiry websites</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Clinics, salons, coaching: appointment and admission enquiries straight to your phone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: REAL WORK */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center">
            Real work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://wickervibes.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-brand-dark border border-white/15 hover:border-brand-cyan/50 overflow-hidden group transition-all"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/work/wickervibes.jpg"
                  alt="Wicker Vibes — premium outdoor furniture storefront"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-white">Wicker Vibes (wickervibes.com)</h3>
                  <p className="text-xs text-slate-400">Premium outdoor furniture storefront.</p>
                </div>
                <ExternalLink size={16} className="text-brand-cyan shrink-0" />
              </div>
            </a>

            <a
              href="https://nirakt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-brand-dark border border-white/15 hover:border-brand-cyan/50 overflow-hidden group transition-all"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/work/nirakt.jpg"
                  alt="Nirakt — eCommerce and rental platform for studio equipment and IT products"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-white">Nirakt (nirakt.com)</h3>
                  <p className="text-xs text-slate-400">eCommerce and rental platform for studio equipment and IT products.</p>
                </div>
                <ExternalLink size={16} className="text-brand-cyan shrink-0" />
              </div>
            </a>
          </div>
          <p className="text-center text-sm text-slate-300 font-mono">
            Real client websites built by Vidhyonix. Yours can look this good.
          </p>
        </div>
      </section>

      {/* SECTION: WHY LOCAL BUSINESSES CHOOSE VIDHYONIX */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl space-y-8">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center">
            Why local businesses choose Vidhyonix
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Mohali-based team — talk to the people building your site, on WhatsApp, in Hindi, Punjabi or English.',
              'Affordable packages for small businesses; free quote before you commit.',
              'Fast delivery: most business websites live in 5–10 days once content is ready.',
              'Training included: we show you how to update products, photos and offers yourself.',
              'Support after launch, not just delivery.',
            ].map((item) => (
              <div
                key={item}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3"
              >
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-200 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: HOW IT WORKS */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center mb-10">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { n: '01', t: 'Tell us about your business (2-minute form or WhatsApp).' },
              { n: '02', t: 'Get a free quote with clear inclusions — no hidden charges.' },
              { n: '03', t: 'We design and build; you review on your phone.' },
              { n: '04', t: 'Launch + training + Google Business Profile setup help.' },
            ].map((s) => (
              <div key={s.n} className="p-6 rounded-2xl bg-brand-dark border border-white/10 space-y-2">
                <span className="text-xl font-mono font-extrabold text-brand-cyan">{s.n}</span>
                <p className="text-sm text-slate-200 leading-relaxed">{s.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: FAQ */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-3xl space-y-4">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          {faqs.map((f) => (
            <div key={f.q} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA + QUOTE FORM */}
      <section id="quote-form" className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-3xl space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white">
              Ready to get your business online properly?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/get-quote"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-cyan text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Get a Free Quote</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Us</span>
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Free quote · No obligation · Reply within business hours
            </p>
          </div>

          <QuoteForm defaultInterest="Business Website" source="mohali_money_page" />
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-5xl flex flex-wrap items-center justify-center gap-5 text-xs font-mono">
          <Link href="/get-quote" className="text-brand-cyan hover:underline">→ Get a Free Quote</Link>
          <Link href="/portfolio" className="text-slate-300 hover:text-brand-cyan">→ Portfolio</Link>
          <Link href="/services/website-development" className="text-slate-300 hover:text-brand-cyan">→ Website Development Service</Link>
          <Link href="/blog/website-cost-in-mohali" className="text-slate-300 hover:text-brand-cyan">→ Website Cost in Mohali 2027</Link>
          <Link href="/blog/website-development-cost-india-2027" className="text-slate-300 hover:text-brand-cyan">→ Website Cost in India 2027</Link>
          <Link href="/blog/website-redesign-checklist-2027" className="text-slate-300 hover:text-brand-cyan">→ Website Redesign Checklist 2027</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
