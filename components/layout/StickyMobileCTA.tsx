'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Briefcase, Layers, Info, FileText } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function StickyMobileCTA() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<string>('Home');

  useEffect(() => {
    if (pathname === '/') setSelectedLabel('Home');
    else if (pathname === '/portfolio') setSelectedLabel('Work');
    else if (pathname?.startsWith('/services')) setSelectedLabel('Services');
    else if (pathname === '/about') setSelectedLabel('About');
    else if (pathname === '/get-quote' || pathname === '/contact') setSelectedLabel('Get Quote');
  }, [pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 30;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const tabs = [
    {
      label: 'Home',
      href: '/',
      icon: Home,
    },
    {
      label: 'Work',
      href: isHome ? '#work' : '/portfolio',
      icon: Briefcase,
    },
    {
      label: 'Services',
      href: '/services',
      icon: Layers,
    },
    {
      label: 'About',
      href: '/about',
      icon: Info,
    },
    {
      label: 'Get Quote',
      href: isHome || pathname === '/get-quote' ? '#quote-form' : '/get-quote',
      icon: FileText,
      highlight: true,
    },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 pointer-events-none flex justify-center pb-[env(safe-area-inset-bottom)]">
      <motion.nav
        aria-label="Mobile bottom navigation"
        layout
        initial={false}
        animate={{
          width: isScrolled ? 'calc(100% - 24px)' : '100%',
          marginBottom: isScrolled ? 10 : 0,
          borderRadius: isScrolled ? 9999 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 380,
          damping: 32,
          mass: 0.75,
        }}
        className={`pointer-events-auto overflow-hidden transition-colors duration-300 ${
          isScrolled
            ? 'bg-slate-900/55 backdrop-blur-2xl border border-white/25 shadow-[0_12px_40px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.2)]'
            : 'bg-brand-dark/90 backdrop-blur-xl border-t border-white/15 shadow-[0_-8px_30px_rgba(0,0,0,0.5)]'
        }`}
      >
        {/* Subtle Top Glass Specular Highlight */}
        {isScrolled && (
          <div className="absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
        )}

        <div className="grid grid-cols-5 items-center h-[52px] px-1.5 relative z-10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedLabel === tab.label;

            return (
              <Link
                key={tab.label}
                href={tab.href}
                onClick={() => {
                  setSelectedLabel(tab.label);
                  trackEvent('cta_click', { location: 'mobile_bottom_nav', label: tab.label });
                }}
                className="relative flex flex-col items-center justify-center gap-0.5 h-[42px] rounded-full active:scale-95 transition-transform duration-150"
              >
                {/* Animated Glassy Selected Pill */}
                {isSelected && (
                  <motion.div
                    layoutId="bottomNavGlassPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                    className={`absolute inset-x-1 inset-y-0.5 rounded-full backdrop-blur-xl border ${
                      tab.highlight
                        ? 'bg-gradient-to-r from-brand-cyan/25 to-brand-violet/25 border-brand-cyan/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_14px_rgba(34,211,238,0.25)]'
                        : 'bg-white/15 border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_12px_rgba(0,0,0,0.3)]'
                    }`}
                  />
                )}

                <Icon
                  size={15}
                  className={`relative z-10 transition-colors ${
                    isSelected
                      ? tab.highlight
                        ? 'text-brand-cyan'
                        : 'text-white'
                      : tab.highlight
                        ? 'text-brand-cyan/90'
                        : 'text-slate-400'
                  }`}
                />
                <span
                  className={`relative z-10 text-[9px] leading-none tracking-tight ${
                    isSelected
                      ? tab.highlight
                        ? 'text-brand-cyan font-bold'
                        : 'text-white font-bold'
                      : tab.highlight
                        ? 'text-brand-cyan/90 font-semibold'
                        : 'text-slate-400'
                  }`}
                >
                  {tab.label}
                </span>
              </Link>
            );
          })}
        </div>
      </motion.nav>
    </div>
  );
}
