import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How to Display Patient Rights & Tariff in Marathi, Hindi & English Online | Vidhyonix',
  description:
    'Learn how Maharashtra clinics and hospitals publish searchable ₹ tariff lists, Patient Rights Charters, and registration details with an instant English, Hindi & Marathi toggle.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/display-patient-rights-tariff-marathi-hindi-english-online',
  },
};

export default function MultilingualPatientRightsBlogPage() {
  return (
    <main className="relative min-h-screen bg-brand-dark text-white overflow-x-hidden">
      <Header />
      <section className="relative pt-36 pb-12 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-brand-cyan mb-6 transition-colors"
          >
            <ArrowLeft size={13} /> Back to Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-mono text-slate-400">
            <span className="text-brand-cyan uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-md border border-brand-cyan/20">
              Multilingual Healthcare UX
            </span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> 25 Dec 2026</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 4 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            How to Display Patient Rights &amp; Tariff in Marathi, Hindi &amp; English Online
          </h1>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            Publishing static PDFs for clinic tariffs and patient rights makes them hard to read on mobile phones and invisible to Google. A clean, searchable web page with an instant <strong className="text-white">English + हिन्दी + मराठी</strong> toggle gives every patient in Maharashtra clarity in seconds. Test your current setup using our{' '}
            <a
              href="https://healthcare.vidhyonix.com/compliance-checker"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cyan font-semibold hover:underline"
            >
              Free Compliance Checker →
            </a>
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-white pt-4">
              Best Practices for Multilingual Clinic Tariffs &amp; Rights
            </h2>
            <ul className="space-y-2.5 p-6 rounded-2xl bg-white/[0.03] border border-white/10 list-disc pl-8">
              <li><strong className="text-white">Sitewide 1-Tap Language Toggle:</strong> Switch headers, OPD timings, rate cards, and Patient Rights between EN, हिन्दी, and मराठी.</li>
              <li><strong className="text-white">Searchable ₹ Rate Table + CSV/Print:</strong> Let patients filter by OPD, Lab, or Procedure and print if needed.</li>
              <li><strong className="text-white">Non-Technical Admin Editor (/admin):</strong> Clinic staff update ₹ fees without calling a developer.</li>
              <li><strong className="text-white">Dedicated Compliance Routes:</strong> Clear /rates, /patients-rights, and /registration pages.</li>
            </ul>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Get Your Multilingual Clinic Website in 5–7 Days
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/clinic-website-maharashtra"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>See What&apos;s Included</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://healthcare.vidhyonix.com/compliance-checker"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>Free Compliance Checker</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </section>
        </div>
      </article>
      <Footer />
    </main>
  );
}
