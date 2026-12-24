'use client';

import React, { useState, useEffect } from 'react';
import { X, Monitor, Smartphone, ExternalLink, ArrowRight, Loader2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export interface PreviewSite {
  name: string;
  url: string;
  domain: string;
  desc?: string;
  noEmbed?: boolean;
  fallbackImg?: string;
  fallbackMobileImg?: string;
}

interface LiveSitePreviewModalProps {
  site: PreviewSite | null;
  sites?: PreviewSite[];
  onSelectSite?: (site: PreviewSite) => void;
  onClose: () => void;
}

export default function LiveSitePreviewModal({
  site,
  sites,
  onSelectSite,
  onClose,
}: LiveSitePreviewModalProps) {
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!site) return;
    setIsLoading(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [site, onClose]);

  if (!site) return null;

  const handleQuoteClick = () => {
    trackEvent('cta_click', { location: 'live_preview_modal', label: `Quote like ${site.name}` });
    onClose();
    const el = document.getElementById('quote-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#quote-form';
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex flex-col p-2 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Interactive live preview of ${site.name}`}
    >
      {/* Top Control Bar */}
      <div className="bg-brand-dark border border-white/15 rounded-t-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Site Info / Switcher */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-heading font-bold text-white text-sm sm:text-base">
              {site.name}
            </span>
          </div>

          {sites && sites.length > 1 && onSelectSite && (
            <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
              {sites.map((s) => (
                <button
                  key={s.domain}
                  onClick={() => {
                    onSelectSite(s);
                    setIsLoading(true);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                    s.domain === site.domain
                      ? 'bg-brand-cyan text-brand-dark font-bold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}

          <span className="hidden sm:inline text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
            {site.domain}
          </span>
        </div>

        {/* Center: Desktop / Mobile Toggle */}
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setDevice('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              device === 'desktop'
                ? 'bg-white text-brand-dark'
                : 'text-slate-300 hover:text-white'
            }`}
            aria-label="Desktop view"
          >
            <Monitor size={14} />
            <span className="hidden sm:inline">Desktop</span>
          </button>
          <button
            onClick={() => setDevice('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              device === 'mobile'
                ? 'bg-white text-brand-dark'
                : 'text-slate-300 hover:text-white'
            }`}
            aria-label="Mobile view"
          >
            <Smartphone size={14} />
            <span className="hidden sm:inline">Mobile</span>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleQuoteClick}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-xs hover:opacity-95 transition-all"
          >
            <span>Get a Site Like This</span>
            <ArrowRight size={14} />
          </button>

          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
          >
            <span className="hidden sm:inline">Open Tab</span>
            <ExternalLink size={14} />
          </a>

          <button
            onClick={onClose}
            aria-label="Close live preview"
            className="p-2 rounded-xl bg-white/10 hover:bg-rose-500/20 hover:text-rose-300 text-slate-300 transition-colors"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Viewport: Live Iframe or Fallback Screenshot Preview */}
      <div className="flex-1 bg-slate-950 border-x border-b border-white/15 rounded-b-2xl relative overflow-hidden flex items-center justify-center p-2 sm:p-4">
        {!site.noEmbed && isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-950/90 z-10 pointer-events-none">
            <Loader2 size={28} className="text-brand-cyan animate-spin" />
            <p className="text-xs font-mono text-slate-300">
              Loading live website ({site.domain})...
            </p>
          </div>
        )}

        <div
          className={`h-full transition-all duration-300 bg-white overflow-hidden shadow-2xl relative ${
            device === 'mobile'
              ? 'w-[390px] max-w-full rounded-[2rem] border-[6px] border-slate-800'
              : 'w-full rounded-xl border border-white/10'
          }`}
        >
          {site.noEmbed && site.fallbackImg ? (
            <div className="w-full h-full overflow-y-auto bg-slate-950 relative flex flex-col items-center">
              <img
                src={device === 'mobile' && site.fallbackMobileImg ? site.fallbackMobileImg : site.fallbackImg}
                alt={`${site.name} ${device} preview`}
                className="w-full h-auto object-contain"
              />
              <div className="sticky bottom-4 mt-4 mb-4 z-20">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-cyan text-brand-dark font-heading font-extrabold text-xs shadow-2xl hover:scale-105 transition-transform"
                >
                  <span>Open Interactive Live Site ({site.domain})</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ) : (
            <iframe
              key={site.url}
              src={site.url}
              title={`Live preview of ${site.name}`}
              onLoad={() => setIsLoading(false)}
              className="w-full h-full border-0 bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          )}
        </div>
      </div>

      {/* Mobile Bottom Conversion Bar */}
      <div className="sm:hidden mt-2">
        <button
          onClick={handleQuoteClick}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
        >
          <span>Want a Site Like This? Get Free Quote</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
