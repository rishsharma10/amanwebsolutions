'use client';

import React from 'react';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

function WhatsAppLogo({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16C3 18.54 3.73 20.91 4.99 22.91L3.69 27.67L8.58 26.39C10.51 27.54 12.77 28.2 15.2 28.2H16C23.18 28.2 29 22.38 29 15.2C29 8.02 23.18 3 16 3ZM16 25.85C13.86 25.85 11.86 25.25 10.16 24.21L9.74 23.96L6.84 24.72L7.62 21.89L7.34 21.45C6.19 19.68 5.55 17.59 5.55 15.35C5.55 9.83 10.23 5.35 16 5.35C21.77 5.35 26.45 9.83 26.45 15.35C26.45 20.87 21.77 25.85 16 25.85ZM21.73 18.37C21.42 18.21 19.88 17.46 19.59 17.35C19.3 17.24 19.1 17.19 18.89 17.51C18.68 17.82 18.08 18.52 17.9 18.73C17.72 18.94 17.53 18.97 17.22 18.81C16.91 18.65 15.9 18.32 14.71 17.26C13.78 16.43 13.16 15.41 12.98 15.1C12.8 14.79 12.96 14.62 13.12 14.46C13.26 14.32 13.43 14.1 13.59 13.92C13.74 13.74 13.8 13.61 13.9 13.4C14 13.19 13.95 13.01 13.87 12.85C13.8 12.7 13.17 11.16 12.91 10.54C12.66 9.93 12.4 10.02 12.21 10.01C12.03 10 11.82 10 11.61 10C11.4 10 11.06 10.08 10.77 10.39C10.48 10.7 9.67 11.46 9.67 13C9.67 14.54 10.79 16.03 10.95 16.24C11.11 16.45 13.16 19.61 16.3 20.97C17.05 21.29 17.63 21.48 18.08 21.63C18.83 21.87 19.51 21.83 20.05 21.75C20.65 21.66 21.9 20.99 22.16 20.26C22.42 19.53 22.42 18.91 22.34 18.78C22.26 18.65 22.05 18.53 21.73 18.37Z"
        fill="currentColor"
      />
    </svg>
  );
}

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
        <WhatsAppLogo size={28} />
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
        <WhatsAppLogo size={22} />
      </a>
    </>
  );
}
