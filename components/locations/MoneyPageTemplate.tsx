import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopBanner from '@/components/home/TopBanner';
import QuoteForm from '@/components/shared/QuoteForm';
import {
  ArrowRight, MessageCircle, CheckCircle2, MapPin, Phone, ExternalLink, ShieldCheck
} from 'lucide-react';

export interface MoneyPagePackage {
  name: string;
  price: string;
  delivery: string;
  badge?: string;
  features: string[];
  waText: string;
}

export interface MoneyPageConfig {
  slug: string;
  city: string;
  h1: string;
  eyebrow: string;
  subhead: string;
  defaultInterest: string;
  packages: MoneyPagePackage[];
  whyBullets: string[];
  faqs: { q: string; a: string }[];
  relatedLinks: { label: string; href: string }[];
}

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

export default function MoneyPageTemplate({ config }: { config: MoneyPageConfig }) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Vidhyonix IT Solutions',
    url: `https://vidhyonix.com/${config.slug}`,
    telephone: '+91 87702 83188',
    email: 'hello@vidhyonix.com',
    priceRange: 'Quote on Request',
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
      { '@type': 'AdministrativeArea', name: 'Tricity' },
    ],
  };

  return (
    <main className="relative min-h-screen bg-brand-dark text-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <TopBanner />
      <Header bannerPresent={true} />

      {/* HERO */}
      <section className="pt-12 pb-20 md:pt-16 md:pb-24 border-b border-white/10 relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono font-semibold">
                <MapPin size={13} />
                <span>{config.eyebrow}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
                {config.h1}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {config.subhead}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-1 justify-center lg:justify-start">
                <Link
                  href="/get-quote"
                  className="px-7 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-all"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight size={18} />
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/45 text-white font-heading font-bold text-base flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle size={18} className="text-[#25D366]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <p className="text-xs text-slate-400">
                Real client work below · 50% advance, 50% on launch · You own your domain &amp; website
              </p>
            </div>

            {/* Real Client Screenshots */}
            <div className="lg:col-span-6">
              <div className="p-4 rounded-3xl bg-white/[0.03] border border-white/15 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <a
                    href="https://wickervibes.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 group"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src="/images/work/wickervibes.jpg"
                        alt="Wicker Vibes — Real client website built by Vidhyonix"
                        fill
                        priority
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="px-3 py-2 text-xs font-mono text-slate-300 flex items-center justify-between">
                      <span>wickervibes.com</span>
                      <ExternalLink size={12} className="text-brand-cyan" />
                    </div>
                  </a>

                  <a
                    href="https://nirakt.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 group"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src="/images/work/nirakt.jpg"
                        alt="Nirakt — Real eCommerce store built by Vidhyonix"
                        fill
                        priority
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="px-3 py-2 text-xs font-mono text-slate-300 flex items-center justify-between">
                      <span>nirakt.com</span>
                      <ExternalLink size={12} className="text-brand-cyan" />
                    </div>
                  </a>
                </div>
                <p className="text-center text-xs font-mono text-slate-400">
                  Real live websites built by Vidhyonix — tap to inspect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
              Transparent Packages in {config.city}
            </h2>
            <p className="text-sm text-slate-400">
              Domain and hosting extra at actuals in your name. 50% advance to start, 50% on launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.packages.map((pkg) => {
              const waUrl = `https://wa.me/918770283188?text=${encodeURIComponent(pkg.waText)}`;
              return (
                <div
                  key={pkg.name}
                  className={`p-7 rounded-3xl flex flex-col justify-between ${
                    pkg.badge
                      ? 'bg-gradient-to-b from-brand-cyan/15 to-brand-dark border-2 border-brand-cyan/50'
                      : 'bg-brand-dark border border-white/15'
                  }`}
                >
                  <div>
                    {pkg.badge && (
                      <span className="inline-block px-3 py-1 rounded-full bg-brand-cyan text-brand-dark text-[11px] font-heading font-extrabold uppercase mb-3">
                        {pkg.badge}
                      </span>
                    )}
                    <h3 className="text-xl font-heading font-bold text-white">{pkg.name}</h3>
                    <div className="text-3xl font-heading font-extrabold text-white mt-1 mb-1">
                      {pkg.price}
                    </div>
                    <p className="text-xs font-mono text-brand-cyan mb-5">{pkg.delivery}</p>
                    <ul className="space-y-2.5 mb-6">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                          <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-xl bg-brand-cyan hover:bg-cyan-300 text-brand-dark font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle size={16} />
                    <span>Start on WhatsApp</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY LOCAL BUSINESSES CHOOSE US */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-4xl font-heading font-extrabold text-white text-center mb-10">
            Why {config.city} businesses choose Vidhyonix
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {config.whyBullets.map((b) => (
              <div
                key={b}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-3"
              >
                <ShieldCheck size={18} className="text-brand-cyan shrink-0 mt-0.5" />
                <span className="text-sm text-slate-200 leading-relaxed">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-3xl space-y-4">
          <h2 className="text-2xl md:text-4xl font-heading font-extrabold text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          {config.faqs.map((f) => (
            <div key={f.q} className="p-6 rounded-2xl bg-brand-dark border border-white/10 space-y-2">
              <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE FORM */}
      <section id="quote-form" className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-3xl font-heading font-extrabold text-white">
              Get your free quote within 24 hours
            </h2>
            <p className="text-sm text-slate-300">
              Based in Sector 119, Balongi, Mohali — meet us in person or chat on WhatsApp at +91 87702 83188.
            </p>
          </div>
          <QuoteForm defaultInterest={config.defaultInterest} source={config.slug} />
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-5xl flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
          <Link href="/get-quote" className="text-brand-cyan hover:underline">
            → Quick Ad Quote Page
          </Link>
          {config.relatedLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-slate-300 hover:text-brand-cyan transition-colors">
              → {l.label}
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
