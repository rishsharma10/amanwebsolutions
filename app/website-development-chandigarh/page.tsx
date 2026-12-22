import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopBanner from '@/components/home/TopBanner';
import QuoteForm from '@/components/shared/QuoteForm';
import {
  ArrowRight, MessageCircle, CheckCircle2, MapPin, ExternalLink,
  ShoppingBag, Stethoscope, GraduationCap, UtensilsCrossed, ShoppingCart
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Website Development Company in Chandigarh | Websites & Online Stores — Vidhyonix',
  description:
    'Vidhyonix is a website development company serving Chandigarh businesses — affordable professional websites and online stores for boutiques, clinics, salons, gyms and retailers. Free quote on WhatsApp.',
  alternates: {
    canonical: 'https://vidhyonix.com/website-development-chandigarh',
  },
  openGraph: {
    title: 'Website Development Company in Chandigarh | Websites & Online Stores — Vidhyonix',
    description:
      'Vidhyonix is a website development company serving Chandigarh businesses — affordable professional websites and online stores.',
    url: 'https://vidhyonix.com/website-development-chandigarh',
    type: 'website',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore%20in%20Chandigarh.';

const faqs = [
  {
    q: 'How much does a website cost in Chandigarh?',
    a: 'It depends on the number of pages and features like online payments or booking. We will send a free exact quote for your business — no obligation to proceed.',
  },
  {
    q: 'My shop is in Chandigarh but you are in Mohali. Is that a problem?',
    a: 'Not at all. We serve the whole Tricity and most work happens on WhatsApp and calls. If needed, we can meet in Chandigarh.',
  },
  {
    q: 'Will my website show on Google?',
    a: 'We build with SEO basics — proper titles, fast loading, mobile-first design — and help set up your Google Business Profile so customers find you on Search and Maps.',
  },
  {
    q: 'Can customers order/pay on my website?',
    a: 'Yes. Online stores accept UPI and cards, and you get order alerts instantly. No marketplace commission on your sales.',
  },
  {
    q: 'How long will it take?',
    a: 'Most business websites go live in 5–10 days after content is ready. Online stores take 7–14 days depending on products.',
  },
];

export default function WebsiteDevelopmentChandigarhPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://vidhyonix.com/#localbusiness-chandigarh',
        name: 'Vidhyonix IT Solutions',
        url: 'https://vidhyonix.com/website-development-chandigarh',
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
          { '@type': 'City', name: 'Chandigarh' },
          { '@type': 'City', name: 'Mohali' },
          { '@type': 'City', name: 'Panchkula' },
        ],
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
            <span>Chandigarh · Mohali · Panchkula</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Website Development Company in Chandigarh
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            From Sector 17 showrooms to Sector 35 boutiques and clinics across the city — we build websites and online stores that turn Google searches into calls, visits and orders.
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
            Tricity-based team · Real client work · Free quote, no obligation
          </p>
        </div>
      </section>

      {/* SECTION: YOUR CUSTOMERS SEARCH GOOGLE FIRST */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center">
            Your customers search Google first
          </h2>
          <div className="space-y-4">
            {[
              '“Boutique near me”, “best salon in Chandigarh”, “clinic in Sector 34” — these searches decide where customers go.',
              'If your business has no website, you are invisible in those results. Instagram alone does not show up properly on Google.',
              'A professional website puts your services, photos, location and WhatsApp number in front of ready-to-buy customers.',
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

      {/* SECTION: WEBSITES WE BUILD FOR CHANDIGARH BUSINESSES */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center mb-10">
            Websites we build for Chandigarh businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShoppingBag,
                title: '1. Retail & boutiques',
                desc: 'Lookbook, collections, WhatsApp enquiry for every product, store directions.',
              },
              {
                icon: Stethoscope,
                title: '2. Clinics & salons',
                desc: 'Services, doctor/stylist profiles, appointment enquiry form, Google Maps.',
              },
              {
                icon: GraduationCap,
                title: '3. Gyms, coaching & institutes',
                desc: 'Courses, batches, fees enquiry, trial/demo booking form.',
              },
              {
                icon: UtensilsCrossed,
                title: '4. Restaurants & cafes',
                desc: 'Menu, photos, table/party enquiry, location and timings.',
              },
              {
                icon: ShoppingCart,
                title: '5. Online stores',
                desc: 'Full catalogue, cart, UPI/card payments, zero marketplace commission.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-cyan/10 text-brand-cyan flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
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
                  alt="Wicker Vibes — premium furniture storefront with collections and enquiry flow"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-white">Wicker Vibes (wickervibes.com)</h3>
                  <p className="text-xs text-slate-400">
                    Premium furniture storefront with collections and enquiry flow.
                  </p>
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
                  alt="Nirakt — eCommerce and rental platform with product catalogue and checkout"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-white">Nirakt (nirakt.com)</h3>
                  <p className="text-xs text-slate-400">
                    eCommerce and rental platform with product catalogue and checkout.
                  </p>
                </div>
                <ExternalLink size={16} className="text-brand-cyan shrink-0" />
              </div>
            </a>
          </div>
          <p className="text-center text-sm text-slate-300 font-mono">
            Real websites built by Vidhyonix for real businesses.
          </p>
        </div>
      </section>

      {/* SECTION: WHY CHANDIGARH BUSINESSES CHOOSE US */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl space-y-8">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center">
            Why Chandigarh businesses choose us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'We are in the Tricity — Mohali-based, minutes from Chandigarh. Meet us, or do everything on WhatsApp.',
              'Affordable small-business packages with a free, exact quote before you commit.',
              'Hindi, Punjabi or English — talk in the language you are comfortable in.',
              'Google Business Profile setup help so you also show up on Google Maps.',
              'Training included: update photos, offers and products yourself.',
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
              { n: '01', t: 'WhatsApp us or fill the 2-minute form.' },
              { n: '02', t: 'Free quote with clear inclusions.' },
              { n: '03', t: 'Design + build; review everything on your phone.' },
              { n: '04', t: 'Launch, training, and Google listing help.' },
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
              Your competitors are already on Google. Are you?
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
          </div>

          <QuoteForm defaultInterest="Business Website" source="chandigarh_money_page" />
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-5xl flex flex-wrap items-center justify-center gap-5 text-xs font-mono">
          <Link href="/get-quote" className="text-brand-cyan hover:underline">→ Get a Free Quote</Link>
          <Link href="/website-development-mohali" className="text-slate-300 hover:text-brand-cyan">→ Website Development Mohali</Link>
          <Link href="/ecommerce-website-development-mohali" className="text-slate-300 hover:text-brand-cyan">→ eCommerce Website Mohali</Link>
          <Link href="/portfolio" className="text-slate-300 hover:text-brand-cyan">→ Portfolio</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
