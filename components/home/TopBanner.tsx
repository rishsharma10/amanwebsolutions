'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

export default function TopBanner() {
  return (
    <div className="w-full bg-gradient-to-r from-brand-cyan/15 via-brand-violet/15 to-brand-cyan/15 border-b border-white/10 backdrop-blur-md relative z-50">
      <div className="container mx-auto px-4 py-2 text-center">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'top_bar' })}
          className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-medium text-slate-200 hover:text-brand-cyan transition-colors"
        >
          <span>Free website audit + exact quote within 24 hours</span>
          <span className="inline-flex items-center gap-1 font-bold text-brand-cyan">
            <span>→ WhatsApp us</span>
            <ArrowRight size={13} />
          </span>
        </a>
      </div>
    </div>
  );
}
