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
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Chat with Vidhyonix on WhatsApp"
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-sm px-4 py-3.5 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.45)] hover:scale-105 transition-all duration-200"
    >
      <MessageCircle size={22} className="fill-white/20" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
