import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ExternalLink, ShoppingCart, Zap, Gauge, CheckCircle2,
  ArrowRight, ShieldCheck, Layers, Flame, CreditCard
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Vidhyonix Ecommerce Demo | High-Performance Headless Next.js Storefront',
  description: 'Test the live demo of Vidhyonix Ecommerce (ecommerce.vidhyonix.com). Sub-second page loads, persistent slide-out cart, instant checkout, and zero theme bloat.',
  keywords: [
    'ecommerce demo website',
    'headless nextjs store demo',
    'custom shopify alternative',
    'fast ecommerce storefront demo',
    'ecommerce.vidhyonix.com',
    'sub second ecommerce'
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/demos/ecommerce',
  },
  openGraph: {
    title: 'Vidhyonix Ecommerce Demo | Next-Gen Headless Storefront',
    description: 'Experience sub-second product browsing, instant cart drawers, and frictionless checkout on ecommerce.vidhyonix.com.',
    url: 'https://vidhyonix.com/demos/ecommerce',
    type: 'website'
  }
};

export default function EcommerceDemoPage() {
  const ecommerceSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    'name': 'Vidhyonix Ecommerce Storefront',
    'applicationCategory': 'ShoppingApplication, BusinessApplication',
    'operatingSystem': 'Web Browser, iOS, Android',
    'url': 'https://ecommerce.vidhyonix.com',
    'description': 'High-performance Next.js headless ecommerce storefront demo engineered for sub-second page loads and maximum conversion.',
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.95',
      'reviewCount': '34'
    },
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'INR',
      'availability': 'https://schema.org/OnlineOnly'
    }
  };

  return (
    <main className="relative min-h-screen bg-brand-dark overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ecommerceSchema) }}
      />
      <Header />

      {/* Hero */}
      <section className="relative pt-36 md:pt-44 pb-20 border-b border-white/10">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          {/* Official Vidhyonix Ecommerce Logo */}
          <div className="flex justify-center mb-6">
            <div className="relative w-56 h-20 md:w-80 md:h-28 drop-shadow-[0_0_35px_rgba(52,211,153,0.5)]">
              <Image
                src="/assets/ecommerce/vidhyonix-ecommerce-logo-darkmode.png"
                alt="Vidhyonix Ecommerce Official Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs md:text-sm font-mono uppercase tracking-wider mb-5">
            <ShoppingCart size={14} />
            <span>Interactive Demo · ecommerce.vidhyonix.com</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            Every 100ms Faster Page Load ={' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
              +7% More Sales.
            </span>
          </h1>

          <p className="text-base md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
            Slow templates kill conversions. We engineer headless Next.js storefronts that load instantly, cache at edge servers, and keep carts synchronized with zero reload lag.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://ecommerce.vidhyonix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark rounded-xl font-heading font-bold text-base hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/20"
            >
              <span>Launch Live Store Demo ↗</span>
              <ExternalLink size={18} />
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/20 bg-white/5 text-white font-heading font-bold text-base hover:bg-white/10 transition-all text-center"
            >
              Audit My Existing Store Speed
            </Link>
          </div>
        </div>
      </section>

      {/* Benchmark Grid */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Gauge size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">98+ Google Lighthouse</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Zero bloated script libraries. Clean Next.js Server Components with edge caching guarantee pristine Core Web Vitals across both mobile and desktop.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Frictionless Drawer Cart</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Customers add products and adjust quantities without leaving the catalog page. Real-time cart calculations with automated free shipping thresholds.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <CreditCard size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Razorpay &amp; Global Gateways</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Pre-integrated with Razorpay, Stripe, UPI, Apple Pay, and Google Pay for high-converting 1-click checkout flows that prevent cart abandonment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Headless vs Monolith */}
      <section className="py-20 border-t border-white/10 bg-white/[0.02] relative z-10">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
              Headless Next.js vs Legacy Storefronts
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              Why top D2C brands are leaving monolithic templates behind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <div className="p-8 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-4">
              <div className="text-xs font-mono uppercase text-emerald-400 font-bold">Vidhyonix Headless Store</div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-white"><CheckCircle2 size={16} className="text-emerald-400" /> Sub-100ms routing between products</div>
                <div className="flex items-center gap-2 text-sm text-white"><CheckCircle2 size={16} className="text-emerald-400" /> Complete design freedom — no theme locks</div>
                <div className="flex items-center gap-2 text-sm text-white"><CheckCircle2 size={16} className="text-emerald-400" /> Zero app conflicts or monthly plugin fatigue</div>
                <div className="flex items-center gap-2 text-sm text-white"><CheckCircle2 size={16} className="text-emerald-400" /> Direct integration with any backend / ERP</div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-red-950/10 border border-white/10 space-y-4">
              <div className="text-xs font-mono uppercase text-red-400 font-bold">Standard Theme Template</div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-slate-400">❌ 2.5s to 5s page load times</div>
                <div className="flex items-center gap-2 text-sm text-slate-400">❌ 15+ conflicting third-party JS apps</div>
                <div className="flex items-center gap-2 text-sm text-slate-400">❌ Expensive monthly recurring app fees</div>
                <div className="flex items-center gap-2 text-sm text-slate-400">❌ Trapped in rigid layout boundaries</div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <a
              href="https://ecommerce.vidhyonix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-brand-dark rounded-xl font-heading font-bold text-base transition-all"
            >
              <span>Test Sub-Second Navigation on ecommerce.vidhyonix.com</span>
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Ad Lead Capture CTA */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-emerald-500/30 backdrop-blur-xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">
              Turnkey Store Engineering
            </span>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
              Build Your High-Converting Custom Storefront
            </h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Whether migrating from bloated themes or building a brand new custom ecommerce platform from scratch, we build you an engine that converts traffic into revenue.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark rounded-full font-heading font-bold text-base hover:bg-emerald-400 transition-all shadow-lg"
              >
                Schedule Free Store Architecture Review
              </Link>
              <Link
                href="/case-studies/vidhyonix-ecommerce"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-heading font-semibold text-base hover:bg-white/10 transition-all"
              >
                Read Ecommerce Case Study
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
