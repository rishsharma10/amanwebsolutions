'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Eye, ExternalLink, Monitor, Smartphone } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import LiveSitePreviewModal, { PreviewSite } from '@/components/shared/LiveSitePreviewModal';

const showcaseItems = [
  {
    id: 'wickervibes',
    name: 'Wicker Vibes',
    subtitle: 'Premium outdoor furniture catalogue website, New Delhi',
    url: 'https://wickervibes.com',
    domain: 'wickervibes.com',
    desktopImg: '/images/work/wickervibes.jpg',
    mobileImg: '/images/work/wickervibes-mobile.jpg',
  },
  {
    id: 'nirakt',
    name: 'Nirakt',
    subtitle: 'Mobile-friendly eCommerce store with smooth checkout',
    url: 'https://nirakt.com',
    domain: 'nirakt.com',
    desktopImg: '/images/work/nirakt.jpg',
    mobileImg: '/images/work/nirakt-mobile.jpg',
  },
  {
    id: 'healthcare',
    name: 'Vidhyonix Health',
    subtitle: 'Maharashtra Clinical Establishments Bill 2026 Ready Demo',
    url: 'https://healthcare.vidhyonix.com',
    domain: 'healthcare.vidhyonix.com',
    desktopImg: '/images/work/healthcare.jpg',
    mobileImg: '/images/work/healthcare-mobile.jpg',
  },
];

export default function DesktopMobileShowcase() {
  const [activeId, setActiveId] = useState<'wickervibes' | 'nirakt' | 'healthcare'>('wickervibes');
  const [previewSite, setPreviewSite] = useState<PreviewSite | null>(null);

  const active = showcaseItems.find((i) => i.id === activeId) || showcaseItems[0];
  const previewSites: PreviewSite[] = showcaseItems.map(({ id, name, url, domain, subtitle, desktopImg, mobileImg }) => ({
    name,
    url,
    domain,
    desc: subtitle,
    noEmbed: id === 'healthcare',
    fallbackImg: desktopImg,
    fallbackMobileImg: mobileImg,
  }));

  return (
    <section className="py-20 bg-white/[0.02] border-t border-white/10">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header + Project Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <span className="text-brand-cyan text-xs font-mono uppercase tracking-widest font-bold block">
              Desktop &amp; Mobile Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white tracking-tight">
              See how our websites look on Laptop &amp; Phone
            </h2>
            <p className="text-sm text-slate-400">
              {active.subtitle} — tap any frame below to scroll the live website.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-brand-dark border border-white/15 self-start md:self-auto">
            {showcaseItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id as 'wickervibes' | 'nirakt' | 'healthcare')}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-bold transition-all whitespace-nowrap ${
                  activeId === item.id
                    ? 'bg-brand-cyan text-brand-dark shadow-lg'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Spacious 2-Column Desktop + Mobile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Desktop Frame (8 cols) */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between gap-2 mb-3 px-1">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 min-w-0 truncate">
                <Monitor size={14} className="text-brand-cyan shrink-0" />
                <span className="truncate">Desktop View · {active.domain}</span>
              </span>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-brand-cyan hover:underline shrink-0 whitespace-nowrap"
              >
                <span>Open site</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div
              onClick={() => {
                trackEvent('cta_click', { location: 'desktop_mobile_showcase', label: `${active.name} Desktop` });
                setPreviewSite({
                  name: active.name,
                  url: active.url,
                  domain: active.domain,
                  desc: active.subtitle,
                  noEmbed: active.id === 'healthcare',
                  fallbackImg: active.desktopImg,
                  fallbackMobileImg: active.mobileImg,
                });
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === 'Enter' &&
                setPreviewSite({
                  name: active.name,
                  url: active.url,
                  domain: active.domain,
                  desc: active.subtitle,
                  noEmbed: active.id === 'healthcare',
                  fallbackImg: active.desktopImg,
                  fallbackMobileImg: active.mobileImg,
                })
              }
              className="cursor-pointer rounded-2xl overflow-hidden border border-white/15 hover:border-brand-cyan/60 bg-slate-950 shadow-2xl group transition-all"
            >
              <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-slate-900 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-500/80 shrink-0" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-500/80 shrink-0" />
                  <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500/80 shrink-0" />
                  <span className="ml-1.5 sm:ml-2 text-slate-300 truncate">{active.domain}</span>
                </div>
                <span className="inline-flex items-center gap-1 sm:gap-1.5 text-brand-cyan font-bold bg-brand-cyan/10 px-2 sm:px-2.5 py-1 rounded-md border border-brand-cyan/20 group-hover:bg-brand-cyan group-hover:text-brand-dark transition-colors whitespace-nowrap shrink-0 text-[10px] sm:text-xs">
                  <Eye size={12} className="shrink-0" />
                  <span>Scroll Live Site</span>
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-slate-900">
                <Image
                  src={active.desktopImg}
                  alt={`${active.name} desktop view`}
                  fill
                  className="object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Mobile Phone Frame (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300 mb-3">
              <Smartphone size={14} className="text-emerald-400" />
              <span>Mobile View · {active.domain}</span>
            </div>

            <div
              onClick={() => {
                trackEvent('cta_click', { location: 'desktop_mobile_showcase', label: `${active.name} Mobile` });
                setPreviewSite({
                  name: active.name,
                  url: active.url,
                  domain: active.domain,
                  desc: active.subtitle,
                  noEmbed: active.id === 'healthcare',
                  fallbackImg: active.desktopImg,
                  fallbackMobileImg: active.mobileImg,
                });
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === 'Enter' &&
                setPreviewSite({
                  name: active.name,
                  url: active.url,
                  domain: active.domain,
                  desc: active.subtitle,
                  noEmbed: active.id === 'healthcare',
                  fallbackImg: active.desktopImg,
                  fallbackMobileImg: active.mobileImg,
                })
              }
              className="cursor-pointer w-[240px] sm:w-[260px] rounded-[2.2rem] border-[6px] border-slate-800 hover:border-brand-cyan/70 bg-slate-950 overflow-hidden shadow-2xl group transition-all"
            >
              <div className="bg-slate-900 py-2 px-4 flex items-center justify-center border-b border-white/10">
                <span className="w-10 h-1.5 rounded-full bg-slate-700" />
              </div>
              <div className="relative aspect-[9/17] w-full bg-white">
                <Image
                  src={active.mobileImg}
                  alt={`${active.name} mobile view`}
                  fill
                  className="object-cover object-top group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>
              <div className="bg-slate-900 py-2 text-center text-[11px] font-mono text-brand-cyan font-bold border-t border-white/10">
                Tap to Scroll Mobile Site
              </div>
            </div>
          </div>
        </div>
      </div>

      <LiveSitePreviewModal
        site={previewSite}
        sites={previewSites}
        onSelectSite={setPreviewSite}
        onClose={() => setPreviewSite(null)}
      />
    </section>
  );
}
