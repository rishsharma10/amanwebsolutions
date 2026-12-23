'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

export default function StickyWhatsApp() {
  const handleClick = () => {
    trackEvent('whatsapp_click', { location: 'sticky_whatsapp_button' });
    if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
      (window as any).fbq('track', 'Lead', { content_name: 'Sticky WhatsApp' });
    }
  };

  return (
    <>
      {/* Desktop: Bottom-Right Icon-Only Circle */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="Chat with Vidhyonix on WhatsApp"
        title="WhatsApp Us"
        className="hidden md:flex fixed bottom-6 right-6 z-50 w-14 h-14 items-center justify-center bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:scale-105 transition-all duration-200"
      >
        <MessageCircle size={24} className="fill-white/20" />
      </a>

      {/* Mobile: Slim Side Edge Icon Dock (never blocks content or bottom navbar) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label="Chat with Vidhyonix on WhatsApp"
        className="md:hidden fixed right-0 top-[42%] -translate-y-1/2 z-40 flex items-center justify-center bg-[#25D366]/95 text-white p-2.5 rounded-l-xl shadow-[0_4px_20px_rgba(37,211,102,0.4)] border-y border-l border-white/20"
      >
        <MessageCircle size={20} />
      </a>
    </>
  );
}
