'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Youtube } from 'lucide-react';
import logo from '@/app/assets/logo/logobgtransparent.png';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_URL = 'https://wa.me/918770283188';

export const APP_NAME = 'Vidhyonix';

const serviceLinks = [
  { label: 'Website Development', href: '/services/website-development' },
  { label: 'eCommerce Development', href: '/services/ecommerce-development' },
  { label: 'Shopify Development', href: '/services/shopify-development' },
  { label: 'AI Development', href: '/services/ai-development' },
  { label: 'Custom Software', href: '/services/custom-software-development' },
  { label: 'SEO Services', href: '/services/seo' },
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'Lead Generation', href: '/services/lead-generation' },
  { label: 'All Services', href: '/services' },
];

const locationLinks = [
  { label: 'Website Development in Mohali', href: '/website-development-mohali' },
  { label: 'Website Development in Chandigarh', href: '/website-development-chandigarh' },
  { label: 'eCommerce Development in Mohali', href: '/ecommerce-website-development-mohali' },
  { label: 'Website Development in Panchkula', href: '/website-development-panchkula' },
  { label: 'Small Business Website Mohali', href: '/small-business-website-mohali' },
  { label: 'AI & Software (International)', href: '/ai-software-development-company' },
  { label: 'All Locations', href: '/locations' },
];

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Live Demos', href: '/demos' },
  { label: 'Industries', href: '/industries' },
  { label: 'Technologies', href: '/technologies' },
  { label: 'Blog', href: '/blog' },
  { label: 'Partner With Us', href: '/partner-with-us' },
  { label: 'Company Brochure (PDF)', href: '/brochure' },
  { label: 'Contact', href: '/contact' },
  { label: 'Get a Free Quote', href: '/get-quote' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark relative overflow-hidden pt-16 pb-24 md:pb-12 border-t border-white/10">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Contact Block */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src={logo}
                alt="Vidhyonix Logo"
                width={140}
                height={40}
                className="h-9 w-auto object-contain brightness-110"
              />
            </Link>
            <p className="text-slate-300 text-sm max-w-sm leading-relaxed">
              Websites &amp; online stores for growing businesses — Mohali, Chandigarh, Panchkula &amp; across India.
            </p>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin size={16} className="text-brand-cyan shrink-0 mt-0.5" />
                <span>Vidhyonix IT Solutions, Sector 119, Balongi, Mohali, Punjab 160055</span>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
                className="flex items-center gap-2 hover:text-brand-cyan transition-colors"
              >
                <Phone size={15} className="text-brand-cyan shrink-0" />
                <span>Phone/WhatsApp: +91 87702 83188</span>
              </a>
              <a
                href="mailto:vidhyonixitsolutions@gmail.com"
                onClick={() => trackEvent('email_click', { location: 'footer' })}
                className="flex items-center gap-2 hover:text-brand-cyan transition-colors"
              >
                <Mail size={15} className="text-brand-cyan shrink-0" />
                <span>vidhyonixitsolutions@gmail.com</span>
              </a>
              <a
                href="https://www.youtube.com/@VidhyonixITSolutions"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cta_click', { location: 'footer', label: 'YouTube' })}
                className="inline-flex items-center gap-2 pt-1 text-slate-300 hover:text-rose-400 transition-colors"
              >
                <Youtube size={16} className="text-rose-500 shrink-0" />
                <span>YouTube (@VidhyonixITSolutions)</span>
              </a>
            </div>
          </div>

          {/* Column 1: Services */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-white font-heading font-bold uppercase tracking-widest text-xs">
              Services
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Locations */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-white font-heading font-bold uppercase tracking-widest text-xs">
              Locations
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {locationLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-brand-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-white font-heading font-bold uppercase tracking-widest text-xs">
              Company
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={
                      item.href === '/get-quote'
                        ? 'text-brand-cyan font-bold hover:underline'
                        : 'text-slate-400 hover:text-brand-cyan transition-colors'
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} Vidhyonix IT Solutions. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-slate-300 transition-colors">
              Cookies
            </Link>
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
