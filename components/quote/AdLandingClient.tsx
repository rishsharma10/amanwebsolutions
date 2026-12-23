'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MessageCircle, Phone, ArrowRight, ChevronDown } from 'lucide-react';
import QuoteForm from '@/components/shared/QuoteForm';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

const shortFaqs = [
  {
    q: 'How much does it cost?',
    a: 'Every project is quoted based on pages, product count, and features. Share your requirement and we will send an exact written quote within 24 hours — no obligation. Domain & hosting are extra at actuals in your name.',
  },
  {
    q: 'How long will it take?',
    a: 'Starter websites: 5–7 days. Growth websites: 7–10 days. Online stores: 7–14 days from when we receive your logo, photos, and product details.',
  },
  {
    q: 'What do I need to provide?',
    a: 'Your logo, business details, photos, and product list (for stores). No content? We can write it for you as an add-on.',
  },
  {
    q: 'How do payments work?',
    a: '50% advance to start, 50% on launch. You get full ownership of your domain, website, and data.',
  },
];

export default function AdLandingClient() {
  const searchParams = useSearchParams();
  const variantParam = searchParams?.get('variant')?.toLowerCase();
  const isEcommerce = variantParam === 'ecommerce' || variantParam === 'store' || variantParam === 'b';
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const fireWhatsAppLead = (label: string) => {
    trackEvent('whatsapp_click', { location: 'ad_landing', variant: isEcommerce ? 'ecommerce' : 'website', label });
    if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
      (window as any).fbq('track', 'Lead', { content_name: label });
    }
  };

  const packages = isEcommerce
    ? [
        {
          name: 'Starter Store',
          price: 'Free Quote',
          delivery: 'Delivery: 7–10 days',
          features: [
            'Online store with up to 30 products uploaded',
            'Categories, search, cart and checkout',
            'UPI + card payments',
            'WhatsApp order enquiry button',
            'Training to add products yourself',
          ],
          cta: 'Get Free Quote',
          waText: 'Hi Vidhyonix, I want a free quote for the Starter Store package.',
        },
        {
          name: 'Growth Store',
          price: 'Free Quote',
          badge: 'Best for Sellers',
          delivery: 'Delivery: 10–14 days',
          features: [
            'Everything in Starter Store, up to 100 products',
            'Discount coupons, offers, abandoned-cart WhatsApp reminders',
            'Instagram selling setup help',
            'Google Business Profile + product SEO basics',
            'Order, invoice and delivery-status setup',
            '30 days free support after launch',
          ],
          cta: 'Get Free Quote',
          waText: 'Hi Vidhyonix, I want a free quote for the Growth Store package.',
        },
      ]
    : [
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
          cta: 'Get Free Quote',
          waText: 'Hi Vidhyonix, I want a free quote for the Starter Website package.',
        },
        {
          name: 'Growth Website',
          price: 'Free Quote',
          badge: 'Most Popular',
          delivery: 'Delivery: 7–10 days',
          features: [
            'Everything in Starter, up to 10 pages',
            'Service-wise pages so customers find you on Google',
            'Enquiry/booking form with WhatsApp + email alerts',
            'Google Business Profile setup/optimisation',
            'Speed optimisation + Google Analytics',
            '30 days free support after launch',
          ],
          cta: 'Get Free Quote',
          waText: 'Hi Vidhyonix, I want a free quote for the Growth Website package.',
        },
      ];

  return (
    <div className="min-h-screen bg-brand-dark text-white pb-24 md:pb-12">
      {/* Minimal Brand Bar (no nav links) */}
      <div className="border-b border-white/10 py-3 px-4 bg-brand-dark/90 backdrop-blur-md">
        <div className="container mx-auto max-w-5xl flex items-center justify-between">
          <span className="font-heading font-extrabold text-lg tracking-tight text-white">
            Vidhyonix
          </span>
          <a
            href="tel:+918770283188"
            onClick={() => trackEvent('phone_click', { location: 'ad_landing_top' })}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-cyan hover:text-white transition-colors"
          >
            <Phone size={14} />
            <span>+91 87702 83188</span>
          </a>
        </div>
      </div>

      {/* HERO */}
      <section className="py-12 md:py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {isEcommerce
                    ? 'Your Own Online Store · Zero Commission'
                    : 'Mohali · Chandigarh · Panchkula'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white leading-[1.1] tracking-tight">
                {isEcommerce ? (
                  <>
                    Start Selling{' '}
                    <span className="bg-gradient-to-r from-brand-cyan via-cyan-300 to-brand-violet bg-clip-text text-transparent">
                      Online
                    </span>
                  </>
                ) : (
                  <>
                    Your Business Deserves a{' '}
                    <span className="bg-gradient-to-r from-brand-cyan via-cyan-300 to-brand-violet bg-clip-text text-transparent">
                      Website
                    </span>
                  </>
                )}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                {isEcommerce
                  ? 'Your own online store — products, cart, UPI/card payments and WhatsApp orders. Live in 7–10 days. Get a free quote today.'
                  : 'Professional business website — mobile-friendly, WhatsApp-ready, live in 5–7 days. Serving Mohali, Chandigarh & Panchkula.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center lg:justify-start">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => fireWhatsAppLead('Ad Hero WhatsApp')}
                  className="px-7 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-base flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle size={18} />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="#quote-form"
                  className="px-7 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 transition-all"
                >
                  <span>Get Free Quote</span>
                  <ArrowRight size={18} />
                </a>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 text-left text-xs sm:text-sm text-slate-300">
                {(isEcommerce
                  ? [
                      'Up to 30–100 products uploaded',
                      'UPI/cards checkout',
                      'Coupons & offers (Growth)',
                      'Training to manage your store',
                    ]
                  : [
                      '5–10 pages with your photos & services',
                      'WhatsApp + call buttons',
                      'Google Maps & basic SEO',
                      'You own your domain & website',
                    ]
                ).map((b) => (
                  <li key={b} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proof Screenshot (Desktop + Mobile) */}
            <div className="lg:col-span-6">
              <div className="p-4 rounded-3xl bg-white/[0.04] border border-white/15 space-y-3">
                <div className="grid grid-cols-12 gap-3 items-center">
                  <div className="col-span-8 relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-900 border border-white/10">
                    <Image
                      src={isEcommerce ? '/images/work/nirakt.jpg' : '/images/work/wickervibes.jpg'}
                      alt={isEcommerce ? 'Recent client store — nirakt.com' : 'Recent client work — wickervibes.com'}
                      fill
                      priority
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="col-span-4 relative aspect-[9/17] w-full rounded-2xl overflow-hidden bg-white border-[3px] border-slate-800 shadow-xl">
                    <Image
                      src={isEcommerce ? '/images/work/nirakt-mobile.jpg' : '/images/work/wickervibes-mobile.jpg'}
                      alt={isEcommerce ? 'Nirakt mobile store' : 'Wicker Vibes mobile view'}
                      fill
                      priority
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <p className="text-center text-xs font-mono text-slate-400">
                  {isEcommerce ? 'Recent client store — nirakt.com' : 'Recent client work — wickervibes.com'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-14 border-b border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packages.map((pkg) => {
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
                    <h2 className="text-xl font-heading font-bold text-white">{pkg.name}</h2>
                    <div className="text-3xl font-heading font-extrabold text-white mt-1 mb-1">{pkg.price}</div>
                    <p className="text-xs font-mono text-brand-cyan mb-5">{pkg.delivery}</p>
                    <ul className="space-y-2.5 mb-6">
                      {pkg.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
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
                    onClick={() => fireWhatsAppLead(pkg.name)}
                    className="w-full py-3.5 px-4 rounded-xl bg-brand-cyan hover:bg-cyan-300 text-brand-dark font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle size={16} />
                    <span>{pkg.cta}</span>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section id="quote-form" className="py-14 border-b border-white/10 scroll-mt-10">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-3xl font-heading font-extrabold text-white">Get Free Quote</h2>
            <p className="text-sm text-slate-300">
              Enter your details below — we&apos;ll send your exact price &amp; timeline on WhatsApp.
            </p>
          </div>
          <QuoteForm
            compact={true}
            defaultInterest={isEcommerce ? 'Online Store' : 'Business Website'}
            source={isEcommerce ? 'ad_landing_ecommerce' : 'ad_landing_website'}
          />
        </div>
      </section>

      {/* SHORT FAQ */}
      <section className="py-14 border-b border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 max-w-2xl space-y-3">
          <h2 className="text-2xl font-heading font-extrabold text-white text-center mb-6">
            Quick Questions
          </h2>
          {shortFaqs.map((faq, i) => (
            <div key={faq.q} className="rounded-2xl bg-brand-dark border border-white/10 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown size={16} className={`text-brand-cyan transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-slate-300 border-t border-white/5 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-12 text-center px-4">
        <p className="text-lg font-heading font-bold text-white mb-4">
          Questions? WhatsApp us — replies within a few working hours.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => fireWhatsAppLead('Ad Footer WhatsApp')}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-base transition-all"
        >
          <MessageCircle size={18} />
          <span>Chat on WhatsApp (+91 87702 83188)</span>
        </a>
      </section>
    </div>
  );
}
