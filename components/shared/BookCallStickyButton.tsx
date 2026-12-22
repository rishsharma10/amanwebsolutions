'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function BookCallStickyButton() {
  return (
    <Link
      href="#book-call"
      onClick={() => trackEvent('book_call_click', { location: 'us_sticky_button' })}
      className="fixed bottom-20 md:bottom-6 left-4 md:left-6 z-50 inline-flex items-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-xs sm:text-sm shadow-2xl hover:scale-105 transition-transform"
    >
      <Calendar size={16} />
      <span>Book a Free Intro Call</span>
    </Link>
  );
}
