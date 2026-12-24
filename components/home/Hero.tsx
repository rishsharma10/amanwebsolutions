'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, CheckCircle2, Eye } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import LiveSitePreviewModal, { PreviewSite } from '@/components/shared/LiveSitePreviewModal';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

const heroPreviewSites: PreviewSite[] = [
  {
    name: 'Wicker Vibes',
    url: 'https://wickervibes.com',
    domain: 'wickervibes.com',
  },
  {
    name: 'Nirakt',
    url: 'https://nirakt.com',
    domain: 'nirakt.com',
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'wickervibes' | 'nirakt'>('wickervibes');
  const [previewSite, setPreviewSite] = useState<PreviewSite | null>(null);

  const currentSite = activeTab === 'wickervibes' ? heroPreviewSites[0] : heroPreviewSites[1];
  const currentImg =
    activeTab === 'wickervibes' ? '/images/work/wickervibes.jpg' : '/images/work/nirakt.jpg';

  return (
    <section className="relative pt-4 pb-16 sm:pt-6 md:pt-8 md:pb-20 overflow-hidden bg-brand-dark">
      {/* Subtle Ambient Grid & Glows */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-brand-cyan/12 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[520px] h-[520px] bg-brand-violet/12 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs sm:text-sm font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>Mohali · Chandigarh · Tricity</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-heading font-extrabold text-white tracking-tight leading-[1.1]">
              Websites &amp; Stores That Bring{' '}
              <span className="bg-gradient-to-r from-brand-cyan via-cyan-300 to-brand-violet bg-clip-text text-transparent">
                Real Customers
              </span>
              <span className="block text-base sm:text-xl lg:text-2xl font-bold text-slate-300 mt-2.5">
                Built in Mohali &amp; Chandigarh · Serving Businesses Across India
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              We build fast, mobile-first websites and eCommerce stores for growing businesses  with WhatsApp enquiry, Google-ready pages and online payments built in.{' '}
              <span className="text-white font-bold">
                Get a free, exact quote within 24 hours.
              </span>
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
              <Link
                href="#quote-form"
                onClick={() => trackEvent('cta_click', { location: 'hero_primary', label: 'Get My Free Quote' })}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet hover:from-cyan-400 hover:to-violet-500 text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(34,211,238,0.35)] hover:scale-[1.02] transition-all"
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
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/45 text-white font-heading font-bold text-base flex items-center justify-center gap-2 transition-all"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Trust line */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-slate-300">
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
              <Link
                href="/brochure"
                className="text-brand-cyan hover:underline font-semibold"
              >
                Company Brochure (PDF) →
              </Link>
            </div>
          </div>

          {/* Right Column: Clean Single Browser Showcase with Switcher */}
          <div className="lg:col-span-6">
            <div className="p-4 sm:p-5 rounded-3xl bg-white/[0.03] border border-white/15 backdrop-blur-xl shadow-2xl space-y-3.5">
              {/* Clean Switcher */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-brand-dark border border-white/10 text-xs font-heading font-bold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('wickervibes')}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      activeTab === 'wickervibes'
                        ? 'bg-brand-cyan text-brand-dark'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Wicker Vibes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('nirakt')}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      activeTab === 'nirakt'
                        ? 'bg-emerald-400 text-brand-dark'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Nirakt Store
                  </button>
                </div>

                <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                  Tap frame to scroll live
                </span>
              </div>

              {/* Single Clean Browser Frame */}
              <div
                onClick={() => {
                  trackEvent('cta_click', { location: 'hero_collage_preview', label: currentSite.name });
                  setPreviewSite(currentSite);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setPreviewSite(currentSite)}
                className="cursor-pointer rounded-2xl overflow-hidden border border-white/15 hover:border-brand-cyan/60 bg-slate-950 group transition-all shadow-xl"
              >
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-white/10 text-xs font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-slate-300 font-semibold">{currentSite.domain}</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-brand-cyan font-bold bg-brand-cyan/10 px-2.5 py-1 rounded-md border border-brand-cyan/20 group-hover:bg-brand-cyan group-hover:text-brand-dark transition-colors">
                    <Eye size={12} />
                    <span>Live Preview</span>
                  </span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-slate-900">
                  <Image
                    src={currentImg}
                    alt={`${currentSite.name} — Live client work`}
                    fill
                    priority
                    className="object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                  />
                </div>
              </div>

              <p className="text-center text-xs text-slate-400 font-mono">
                Recent client work — tap to view live.
              </p>
            </div>
          </div>
        </div>
      </div>

      <LiveSitePreviewModal
        site={previewSite}
        sites={heroPreviewSites}
        onSelectSite={setPreviewSite}
        onClose={() => setPreviewSite(null)}
      />
    </section>
  );
}
