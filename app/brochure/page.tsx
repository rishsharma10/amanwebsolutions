import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Download, ExternalLink, ArrowRight, MessageSquare, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Company Brochure (PDF) | Vidhyonix IT Solutions',
  description:
    'Download or view the official Vidhyonix IT Solutions company brochure — business websites, online stores, Maharashtra clinic compliance websites, custom software & AI products.',
  alternates: {
    canonical: 'https://vidhyonix.com/brochure',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20saw%20your%20company%20brochure%20and%20want%20a%20free%20quote.';

export default function BrochurePage() {
  return (
    <main className="relative min-h-screen bg-brand-dark text-white overflow-x-hidden">
      <Header />

      <section className="relative pt-36 pb-12 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono uppercase tracking-wider font-bold">
            <FileText size={14} /> Official Company Brochure (PDF)
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Vidhyonix IT Solutions — Company Brochure
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Explore our services, real client work (Wicker Vibes, Nirakt, Madam Jan, SkillyTalk, Pali Yoga), our Maharashtra compliance-ready healthcare demo, and our 4-step delivery process.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
            <a
              href="/vidhyonix-brochure.pdf"
              download="Vidhyonix-IT-Solutions-Brochure.pdf"
              className="px-6 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-cyan/20"
            >
              <Download size={16} />
              <span>Download Brochure (PDF)</span>
            </a>
            <a
              href="/vidhyonix-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Open PDF in New Tab</span>
              <ExternalLink size={15} />
            </a>
            <Link
              href="/get-quote"
              className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Get Free Quote</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageSquare size={16} />
              <span>WhatsApp +91 87702 83188</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl space-y-4">
          <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
            <iframe
              src="/vidhyonix-brochure.pdf"
              title="Vidhyonix IT Solutions Company Brochure"
              className="w-full h-[650px] sm:h-[820px] bg-slate-900"
            />
          </div>
          <p className="text-xs text-slate-400 text-center">
            On mobile?{' '}
            <a
              href="/vidhyonix-brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cyan underline"
            >
              Tap here to open or download the PDF directly
            </a>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
