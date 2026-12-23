'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import logo from '@/app/assets/logo/logobgtransparent.png';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore.';

export const APP_NAME = 'Vidhyonix';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark relative overflow-hidden pt-14 pb-24 md:pb-12 border-t border-white/10">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Address */}
          <div className="md:col-span-6 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src={logo}
                alt="Vidhyonix Logo"
                width={140}
                height={40}
                className="h-9 w-auto object-contain brightness-110"
              />
            </Link>
            <p className="text-slate-300 text-sm max-w-md">
              Websites &amp; online stores for growing businesses — Mohali, Chandigarh, Panchkula &amp; across India.
            </p>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin size={16} className="text-brand-cyan shrink-0 mt-0.5" />
                <span>Vidhyonix IT Solutions, Sector 119, Balongi, Mohali, Punjab 160055</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                  className="flex items-center gap-2 hover:text-brand-cyan transition-colors"
                >
                  <Phone size={15} className="text-brand-cyan" />
                  <span>Phone/WhatsApp: +91 87702 83188</span>
                </a>
                <a
                  href="mailto:vidhyonixitsolutions@gmail.com"
                  onClick={() => trackEvent('email_click', { location: 'footer' })}
                  className="flex items-center gap-2 hover:text-brand-cyan transition-colors"
                >
                  <Mail size={15} className="text-brand-cyan" />
                  <span>vidhyonixitsolutions@gmail.com</span>
                </a>
              </div>
              <p className="text-[11px] text-slate-500">
                Alternate email:{' '}
                <a
                  href="mailto:vidhyonixitsolutions@gmail.com"
                  className="hover:text-slate-300 underline"
                >
                  vidhyonixitsolutions@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-6 flex flex-col md:items-end justify-between gap-6">
            <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-300">
              <Link href="/#work" className="hover:text-brand-cyan transition-colors">
                Work
              </Link>
              <Link href="/services" className="hover:text-brand-cyan transition-colors">
                Services
              </Link>
              <Link href="/get-quote" className="hover:text-brand-cyan transition-colors">
                Get Quote
              </Link>
              <Link href="/about" className="hover:text-brand-cyan transition-colors">
                About
              </Link>
              <Link href="/contact" className="hover:text-brand-cyan transition-colors">
                Contact
              </Link>
              <Link href="/privacy-policy" className="hover:text-brand-cyan transition-colors">
                Privacy Policy
              </Link>
            </nav>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
              <Link href="/website-development-mohali" className="hover:text-brand-cyan transition-colors">
                Website Development Mohali
              </Link>
              <Link href="/website-development-chandigarh" className="hover:text-brand-cyan transition-colors">
                Website Development Chandigarh
              </Link>
              <Link href="/ecommerce-website-development-mohali" className="hover:text-brand-cyan transition-colors">
                eCommerce Mohali
              </Link>
              <Link href="/ai-software-development-company" className="hover:text-brand-cyan transition-colors">
                US &amp; AI Software
              </Link>
            </div>

            <p className="text-xs text-slate-500">
              © {currentYear} Vidhyonix IT Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
