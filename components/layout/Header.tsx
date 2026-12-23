'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import logo from '@/app/assets/logo/logobgtransparent.png';
import { Menu, X, ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export const APP_NAME = 'Vidhyonix';

export default function Header({ bannerPresent = false }: { bannerPresent?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';

  const navItems = [
    { label: 'Work', href: isHome ? '#work' : '/#work' },
    { label: 'Services', href: isHome ? '#services' : '/services' },
    { label: 'Get Quote', href: isHome ? '#quote-form' : '/get-quote' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: isHome ? '#quote-form' : '/contact' },
  ];

  const quoteHref = isHome ? '#quote-form' : '/#quote-form';

  return (
    <header
      className={cn(
        'w-full z-50 transition-all duration-300',
        bannerPresent ? 'sticky top-0' : 'fixed top-0',
        isScrolled
          ? 'py-3 bg-brand-dark/95 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'py-4 bg-brand-dark/80 backdrop-blur-md border-b border-white/5'
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative z-50 flex items-center gap-2 group">
          <Image
            src={logo}
            alt="Vidhyonix Logo"
            width={140}
            height={40}
            className="h-9 md:h-10 w-auto object-contain brightness-110 group-hover:brightness-125 transition-all"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full backdrop-blur-md">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-sm font-medium transition-all',
                pathname === item.href
                  ? 'text-brand-cyan bg-white/5'
                  : 'text-slate-300 hover:text-white'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={quoteHref}
            onClick={() => trackEvent('cta_click', { location: 'header', label: 'Get Free Quote' })}
            className="px-5 py-2.5 bg-gradient-to-r from-brand-cyan to-brand-violet hover:from-cyan-400 hover:to-violet-500 text-brand-dark rounded-full font-heading font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all flex items-center gap-1.5"
          >
            <span>Get Free Quote</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Top CTA Icons + Menu Button */}
        <div className="lg:hidden flex items-center gap-2">
          <a
            href="tel:+918770283188"
            aria-label="Call Vidhyonix"
            onClick={() => trackEvent('phone_click', { location: 'mobile_header' })}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-brand-cyan hover:bg-white/10 transition-colors"
          >
            <Phone size={18} />
          </a>
          <a
            href="https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            onClick={() => trackEvent('whatsapp_click', { location: 'mobile_header' })}
            className="p-2.5 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/30 transition-colors"
          >
            <MessageCircle size={18} />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open navigation menu'}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-dark/98 border-b border-white/10 backdrop-blur-2xl overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-base font-bold text-white py-2 border-b border-white/5"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3">
                <Link
                  href={quoteHref}
                  onClick={() => {
                    setIsOpen(false);
                    trackEvent('cta_click', { location: 'mobile_drawer', label: 'Get Free Quote' });
                  }}
                  className="w-full py-3 bg-brand-cyan text-brand-dark rounded-xl font-bold text-center block"
                >
                  Get Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
