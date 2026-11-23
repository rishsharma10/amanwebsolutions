import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ExternalLink, Coffee, QrCode, ShoppingBag, ArrowRight,
  CheckCircle2, Zap, ShieldCheck, Clock, DollarSign, Smartphone, HelpCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Vidhyonix Cafe Demo | Contactless QR Dine-In & Online Ordering Platform',
  description: 'Test the live demo of Vidhyonix Cafe (cafe.vidhyonix.com). Zero-commission QR code table ordering, real-time kitchen displays, instant WhatsApp receipts, and fast checkout for restaurants.',
  keywords: [
    'cafe website demo',
    'restaurant online ordering demo',
    'qr code menu demo',
    'contactless dining app',
    'cloud kitchen ordering software',
    'restaurant pos website',
    'cafe.vidhyonix.com'
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/demos/cafe',
  },
  openGraph: {
    title: 'Vidhyonix Cafe Live Demo | Restaurant & Cafe Ordering System',
    description: 'Explore our zero-commission contactless restaurant ordering web platform. Test live at cafe.vidhyonix.com.',
    url: 'https://vidhyonix.com/demos/cafe',
    type: 'website'
  }
};

export default function CafeDemoPage() {
  const cafeSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    'name': 'Vidhyonix Cafe Ordering System',
    'applicationCategory': 'FoodAndDrinkApplication',
    'operatingSystem': 'Web Browser, iOS, Android',
    'url': 'https://cafe.vidhyonix.com',
    'description': 'Contactless QR code dine-in and online ordering system for modern cafes and restaurants.',
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.9',
      'reviewCount': '28'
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cafeSchema) }}
      />
      <Header />

      {/* Ad Landing Hero */}
      <section className="relative pt-36 md:pt-44 pb-20 border-b border-white/10">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          {/* Official Vidhyonix Cafe Logo */}
          <div className="flex justify-center mb-6">
            <div className="relative w-48 h-32 md:w-64 md:h-40 drop-shadow-[0_0_35px_rgba(245,158,11,0.5)]">
              <Image
                src="/assets/cafe/vidhyonix-cafe-logo.png"
                alt="Vidhyonix Café Official Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs md:text-sm font-mono uppercase tracking-wider mb-5">
            <Coffee size={14} />
            <span>Interactive Demo · cafe.vidhyonix.com</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            Say Goodbye to 30% Aggregator Cuts.{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-600 bg-clip-text text-transparent">
              Own Your Cafe Ordering.
            </span>
          </h1>

          <p className="text-base md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
            A lightning-fast web ordering system where guests scan table QR codes, customize beverages, and pay in under 60 seconds. Zero app downloads, zero aggregator commissions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://cafe.vidhyonix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark rounded-xl font-heading font-bold text-base hover:bg-amber-400 transition-all flex items-center justify-center gap-2 shadow-xl shadow-amber-500/20"
            >
              <span>Launch Live Cafe Demo ↗</span>
              <ExternalLink size={18} />
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/20 bg-white/5 text-white font-heading font-bold text-base hover:bg-white/10 transition-all text-center"
            >
              Get Custom Pricing for Your Cafe
            </Link>
          </div>
        </div>
      </section>

      {/* 4 Key Pillars */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <QrCode size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Instant Table QR Scan</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Customers scan the table sticker with their native camera app. The full interactive menu loads in &lt; 0.5s without requiring any app store installation.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Clock size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Real-Time Kitchen KDS</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                As soon as an order is placed, kitchen displays update instantly with table number, dietary modifications, and timestamped item tickets.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <DollarSign size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">100% Commission-Free</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Keep every rupee of your revenue. Payments route straight into your UPI, Razorpay, or cash register with automated WhatsApp e-receipts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Flow */}
      <section className="py-20 border-t border-white/10 bg-white/[0.02] relative z-10">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
              Tested Live on Real Guests
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              Experience the 4-step guest flow currently running on cafe.vidhyonix.com
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <span className="text-xs font-mono text-amber-400 font-bold">01 · Scan</span>
              <h4 className="text-base font-bold text-white">Browse Menu</h4>
              <p className="text-xs text-slate-400">Coffee, Shakes, Pizzas, Bakery items separated into intuitive scroll categories.</p>
            </div>
            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <span className="text-xs font-mono text-amber-400 font-bold">02 · Select</span>
              <h4 className="text-base font-bold text-white">Persistent Cart</h4>
              <p className="text-xs text-slate-400">Subtotal updates dynamically with quantity modifiers and special kitchen notes.</p>
            </div>
            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <span className="text-xs font-mono text-amber-400 font-bold">03 · Checkout</span>
              <h4 className="text-base font-bold text-white">One-Tap Order</h4>
              <p className="text-xs text-slate-400">Name, phone, and table number pre-populated from QR code session.</p>
            </div>
            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <span className="text-xs font-mono text-amber-400 font-bold">04 · Track</span>
              <h4 className="text-base font-bold text-white">Live Status</h4>
              <p className="text-xs text-slate-400">Live order ID with preparation status and waiter service call bell.</p>
            </div>
          </div>

          <div className="pt-6">
            <a
              href="https://cafe.vidhyonix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-brand-dark rounded-xl font-heading font-bold text-base transition-all"
            >
              <span>Test This Live Flow on cafe.vidhyonix.com</span>
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Ad Lead Capture CTA */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-amber-500/30 backdrop-blur-xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
              Turnkey Cafe Deployment
            </span>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
              Deploy Vidhyonix Cafe for Your Restaurant in 14 Days
            </h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              We provide the complete custom setup: branded custom domain, high-res menu upload, QR table stand print templates, staff KDS training, and payment gateway setup.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark rounded-full font-heading font-bold text-base hover:bg-amber-400 transition-all shadow-lg"
              >
                Get Turnkey Deployment Quote
              </Link>
              <Link
                href="/case-studies/vidhyonix-cafe"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-heading font-semibold text-base hover:bg-white/10 transition-all"
              >
                Read Cafe Case Study
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
