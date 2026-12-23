'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Briefcase, Layers, Tag, FileText } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function StickyMobileCTA() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  // Hide bottom app nav on distraction-free /get-quote ad landing page
  if (pathname === '/get-quote') {
    return null;
  }

  const tabs = [
    {
      label: 'Home',
      href: '/',
      icon: Home,
      active: pathname === '/',
    },
    {
      label: 'Work',
      href: isHome ? '#work' : '/portfolio',
      icon: Briefcase,
      active: pathname === '/portfolio',
    },
    {
      label: 'Services',
      href: '/services',
      icon: Layers,
      active: pathname?.startsWith('/services'),
    },
    {
      label: 'Pricing',
      href: isHome ? '#pricing' : '/#pricing',
      icon: Tag,
      active: false,
    },
    {
      label: 'Quote',
      href: isHome ? '#quote-form' : '/get-quote',
      icon: FileText,
      active: pathname === '/contact',
      highlight: true,
    },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-dark/95 border-t border-white/15 backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.5)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.label}
              href={tab.href}
              onClick={() =>
                trackEvent('cta_click', { location: 'mobile_bottom_nav', label: tab.label })
              }
              className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors ${
                tab.highlight
                  ? 'text-brand-cyan font-bold'
                  : tab.active
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-colors ${
                  tab.highlight
                    ? 'bg-brand-cyan/15 border border-brand-cyan/30 text-brand-cyan'
                    : tab.active
                      ? 'bg-white/10 text-white'
                      : ''
                }`}
              >
                <Icon size={18} />
              </div>
              <span className="text-[10px] leading-none tracking-tight">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
