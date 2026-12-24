'use client';

import React from 'react';
import Link from 'next/link';
import { Globe, ShoppingCart, Cpu, ArrowRight, Stethoscope } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const offers = [
  {
    title: 'Business Website',
    price: 'Free Quote',
    desc: 'A professional website that makes customers trust you and contact you: services, gallery, Google Maps, WhatsApp button and enquiry form.',
    cta: 'Get Free Quote',
    href: '#quote-form',
    icon: Globe,
    accent: 'text-brand-cyan',
    bg: 'bg-brand-cyan/10',
  },
  {
    title: 'Online Store (eCommerce)',
    price: 'Free Quote',
    desc: 'Sell products online with cart, UPI/card payments, offers and WhatsApp order support. We upload your first products and train you to manage the store.',
    cta: 'Get Free Quote',
    href: '#quote-form',
    icon: ShoppingCart,
    accent: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
  },
  {
    title: 'Custom Software & AI',
    price: 'Free Quote',
    desc: 'Booking systems, dashboards, AI chat/voice agents, automation and SaaS products — built by senior engineers, with full code ownership.',
    cta: 'Get Free Quote',
    href: '#quote-form',
    icon: Cpu,
    accent: 'text-brand-fuchsia',
    bg: 'bg-brand-fuchsia/10',
  },
  {
    title: 'Healthcare & Clinic Websites (Maharashtra Bill 2026)',
    price: '5–7 Days',
    desc: 'Compliance-ready clinic & hospital websites with published ₹ rate list (/rates), EN/HI/MR toggle, MMC doctor profiles, and WhatsApp booking.',
    cta: 'Explore Clinic Solution',
    href: '/clinic-website-maharashtra',
    icon: Stethoscope,
    accent: 'text-cyan-300',
    bg: 'bg-cyan-500/10',
  },
];

export default function HeroServices() {
  return (
    <section id="services" className="py-20 bg-brand-dark border-t border-white/10 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-brand-cyan text-xs font-mono uppercase tracking-widest font-bold block mb-2">
            Services
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            What do you want to build?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {offers.map((offer) => {
            const Icon = offer.icon;
            return (
              <div
                key={offer.title}
                className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-brand-cyan/40 flex flex-col justify-between space-y-6 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${offer.bg} ${offer.accent} flex items-center justify-center`}>
                      <Icon size={24} />
                    </div>
                    <span className="text-sm font-mono font-bold text-white bg-white/10 px-3 py-1 rounded-full">
                      {offer.price}
                    </span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white">{offer.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{offer.desc}</p>
                </div>

                <Link
                  href={offer.href}
                  onClick={() => trackEvent('cta_click', { location: 'hero_services', label: offer.cta })}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-brand-dark font-heading font-bold text-sm transition-all"
                >
                  <span>{offer.cta}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10 space-y-4">
          <Link
            href="/services"
            className="text-sm text-slate-400 hover:text-brand-cyan transition-colors inline-flex items-center gap-1"
          >
            <span>Looking for mobile apps, Shopify, or automation?</span>
            <span className="font-bold text-brand-cyan underline">See all services →</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-mono">
            <span className="text-slate-500">Local pages:</span>
            <Link href="/website-development-mohali" className="text-slate-300 hover:text-brand-cyan underline">
              Website Development in Mohali
            </Link>
            <span className="text-slate-600">·</span>
            <Link href="/website-development-chandigarh" className="text-slate-300 hover:text-brand-cyan underline">
              Website Development in Chandigarh
            </Link>
            <span className="text-slate-600">·</span>
            <Link href="/ecommerce-website-development-mohali" className="text-slate-300 hover:text-brand-cyan underline">
              eCommerce Development in Mohali
            </Link>
            <span className="text-slate-600">·</span>
            <Link href="/website-development-panchkula" className="text-slate-300 hover:text-brand-cyan underline">
              Website Development in Panchkula
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
