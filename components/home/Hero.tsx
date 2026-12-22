'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, ExternalLink, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

export default function Hero() {
  return (
    <section className="relative pt-14 pb-20 md:pt-20 md:pb-28 overflow-hidden bg-brand-dark">
      {/* Subtle Ambient Glow */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-cyan/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-violet/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs sm:text-sm font-mono font-semibold">
              <span>Mohali · Chandigarh · Serving businesses across India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              Websites &amp; Online Stores That Bring You{' '}
              <span className="bg-gradient-to-r from-brand-cyan via-cyan-300 to-brand-violet bg-clip-text text-transparent">
                Customers
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              We build fast, mobile-first websites and eCommerce stores for growing businesses — with WhatsApp enquiry, Google-ready pages and online payments built in.{' '}
              <strong className="text-white">Business websites from ₹9,999. Online stores from ₹14,999.</strong>
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="#quote-form"
                onClick={() => trackEvent('cta_click', { location: 'hero_primary', label: 'Get My Free Quote' })}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet hover:from-cyan-400 hover:to-violet-500 text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:scale-[1.02] transition-all"
              >
                <span>Get My Free Quote</span>
                <ArrowRight size={18} />
              </Link>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent('whatsapp_click', { location: 'hero_secondary' });
                  if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
                    (window as any).fbq('track', 'Lead', { content_name: 'Hero WhatsApp' });
                  }
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-white font-heading font-bold text-base flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Trust line */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Real client work below
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" />
                50% advance, 50% on launch
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-emerald-400" />
                You own your domain, website and data
              </span>
            </div>
          </div>

          {/* Right Column: Real Screenshots Collage (Wicker Vibes + Nirakt) */}
          <div className="lg:col-span-6">
            <div className="relative p-4 sm:p-6 rounded-3xl bg-white/[0.03] border border-white/15 backdrop-blur-md shadow-2xl space-y-4">
              {/* Laptop / Desktop Frame: Wicker Vibes */}
              <a
                href="https://wickervibes.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_click', { location: 'hero_collage', label: 'Wicker Vibes' })}
                className="block rounded-2xl overflow-hidden border border-white/15 bg-slate-950 group"
              >
                <div className="flex items-center justify-between px-3 py-2 bg-white/5 border-b border-white/10 text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-slate-300">wickervibes.com</span>
                  <ExternalLink size={12} className="group-hover:text-brand-cyan transition-colors" />
                </div>
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/work/wickervibes.jpg"
                    alt="Wicker Vibes — Premium outdoor furniture catalogue website"
                    fill
                    priority
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </a>

              {/* Second Frame: Nirakt Store */}
              <a
                href="https://nirakt.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_click', { location: 'hero_collage', label: 'Nirakt' })}
                className="block rounded-2xl overflow-hidden border border-white/15 bg-slate-950 group"
              >
                <div className="flex items-center justify-between px-3 py-2 bg-white/5 border-b border-white/10 text-[11px] font-mono text-slate-400">
                  <span>nirakt.com — eCommerce Store</span>
                  <ExternalLink size={12} className="group-hover:text-brand-cyan transition-colors" />
                </div>
                <div className="relative aspect-[3/1] w-full">
                  <Image
                    src="/images/work/nirakt.jpg"
                    alt="Nirakt — Mobile-friendly eCommerce store"
                    fill
                    priority
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </a>

              <p className="text-center text-xs text-slate-400 font-mono">
                Recent client work — tap to view live.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
