'use client';

import React from 'react';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

export default function TopBanner() {
  return (
    <div className="w-full bg-gradient-to-r from-brand-cyan/15 via-brand-violet/15 to-brand-cyan/15 border-b border-white/10 backdrop-blur-md relative z-50">
      <div className="container mx-auto px-3 py-2 text-center">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'top_bar' })}
          className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] sm:text-sm font-medium text-slate-200 hover:text-brand-cyan transition-colors leading-snug"
        >
          <span>🎉 Happy New Year 2027 — free website audit + exact quote in 24 hrs</span>
          <span className="font-bold text-brand-cyan whitespace-nowrap">
            → WhatsApp us
          </span>
        </a>
      </div>
    </div>
  );
}
