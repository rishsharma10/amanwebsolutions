'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

export default function StickyMobileCTA() {
  const pathname = usePathname();
  const quoteHref = pathname === '/' || pathname === '/get-quote' ? '#quote-form' : '/#quote-form';

  const handleWhatsApp = () => {
    trackEvent('whatsapp_click', { location: 'sticky_mobile_cta' });
    if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
      (window as any).fbq('track', 'Lead', { content_name: 'Sticky Mobile Bar WhatsApp' });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-2.5 bg-neutral-950/95 border-t border-white/15 backdrop-blur-xl flex items-center gap-2 shadow-2xl">
      <a
        href="tel:+918770283188"
        onClick={() => trackEvent('phone_click', { location: 'sticky_mobile_cta' })}
        className="flex-1 py-2.5 px-2 rounded-xl bg-white/10 border border-white/10 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-white/20 transition-all"
      >
        <Phone className="w-3.5 h-3.5 text-brand-cyan" />
        <span>Call Now</span>
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsApp}
        className="flex-1 py-2.5 px-2 rounded-xl bg-[#25D366] text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#20bd5a] transition-all"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span>WhatsApp</span>
      </a>
      <Link
        href={quoteHref}
        onClick={() => trackEvent('cta_click', { location: 'sticky_mobile_cta', label: 'Free Quote' })}
        className="flex-1 py-2.5 px-2 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 transition-all"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>Free Quote</span>
      </Link>
    </div>
  );
}
