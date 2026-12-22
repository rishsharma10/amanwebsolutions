'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const packages = [
  {
    name: 'Starter Website',
    price: '₹9,999',
    badge: null,
    delivery: 'Delivery: 5–7 days from content received',
    features: [
      'Up to 5 pages (Home, About, Services, Gallery, Contact)',
      'Mobile-friendly design with your logo, colours and photos',
      'WhatsApp chat button + click-to-call',
      'Google Maps, contact form and social links',
      'Basic SEO setup',
    ],
    cta: 'Start with Starter',
    waText: 'Hi Vidhyonix, I want the Starter Website ₹9,999 package.',
    highlight: false,
  },
  {
    name: 'Growth Website',
    price: '₹16,999',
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
    cta: 'Start with Growth',
    waText: 'Hi Vidhyonix, I want the Growth Website ₹16,999 package.',
    highlight: true,
  },
  {
    name: 'Starter Store',
    price: '₹14,999',
    badge: null,
    delivery: 'Delivery: 7–10 days',
    features: [
      'Online store with up to 30 products uploaded',
      'Categories, search, cart and checkout',
      'UPI + card payments',
      'WhatsApp order enquiry button',
      'Training to add products yourself',
    ],
    cta: 'Start My Store',
    waText: 'Hi Vidhyonix, I want the Starter Store ₹14,999 package.',
    highlight: false,
  },
  {
    name: 'Growth Store',
    price: '₹24,999',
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
    cta: 'Grow My Store',
    waText: 'Hi Vidhyonix, I want the Growth Store ₹24,999 package.',
    highlight: true,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-white/[0.02] border-t border-white/10 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
          <span className="text-brand-cyan text-xs font-mono uppercase tracking-widest font-bold block">
            Transparent Pricing
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Clear packages. No hidden surprises.
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Domain and hosting are extra at actuals and bought in your name. 50% advance to start, 50% on launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {packages.map((pkg) => {
            const waUrl = `https://wa.me/918770283188?text=${encodeURIComponent(pkg.waText)}`;
            return (
              <div
                key={pkg.name}
                className={`p-7 rounded-3xl flex flex-col justify-between relative transition-all ${
                  pkg.highlight
                    ? 'bg-gradient-to-b from-brand-cyan/15 to-brand-dark border-2 border-brand-cyan/50 shadow-[0_0_30px_rgba(34,211,238,0.15)]'
                    : 'bg-brand-dark border border-white/15'
                }`}
              >
                <div>
                  {pkg.badge && (
                    <span className="inline-block px-3 py-1 rounded-full bg-brand-cyan text-brand-dark text-[11px] font-heading font-extrabold uppercase tracking-wider mb-4">
                      {pkg.badge}
                    </span>
                  )}

                  <h3 className="text-xl font-heading font-bold text-white">{pkg.name}</h3>
                  <div className="text-3xl sm:text-4xl font-heading font-extrabold text-white mt-2 mb-1">
                    {pkg.price}
                  </div>
                  <p className="text-xs font-mono text-brand-cyan mb-6">{pkg.delivery}</p>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent('whatsapp_click', { location: 'pricing', package: pkg.name });
                    if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
                      (window as any).fbq('track', 'Lead', { content_name: pkg.name });
                    }
                  }}
                  className={`w-full py-3.5 px-4 rounded-xl font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    pkg.highlight
                      ? 'bg-brand-cyan hover:bg-cyan-300 text-brand-dark'
                      : 'bg-white/10 hover:bg-[#25D366] text-white'
                  }`}
                >
                  <MessageCircle size={16} />
                  <span>{pkg.cta}</span>
                </a>
              </div>
            );
          })}
        </div>

        <p className="text-center text-sm text-slate-300 mt-10 max-w-2xl mx-auto">
          Need something bigger — marketplace, mobile app, custom software or AI?{' '}
          <Link href="#quote-form" className="text-brand-cyan font-bold underline hover:text-white">
            Tell us your idea and get a written quote within 24 hours.
          </Link>
        </p>
      </div>
    </section>
  );
}
