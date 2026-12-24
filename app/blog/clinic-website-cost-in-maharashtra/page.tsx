import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clinic Website Cost in Maharashtra (With Rate Card & WhatsApp Booking) | Vidhyonix',
  description:
    'What determines clinic and hospital website cost in Maharashtra when you include a ₹ rate card editor, Marathi/Hindi/English toggle, MMC doctor profiles, and WhatsApp booking.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/clinic-website-cost-in-maharashtra',
  },
};

export default function ClinicWebsiteCostMaharashtraBlogPage() {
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
              Maharashtra Clinics · Guide
            </span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> 25 Dec 2026</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 4 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            Clinic Website Cost in Maharashtra (With Rate Card &amp; WhatsApp Booking)
          </h1>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            If you run a clinic, polyclinic, diagnostic lab, or hospital in Pune, Mumbai, or Nashik, the cost of a compliant website depends on the features you need—not generic templates. First, check your current readiness with our{' '}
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
              What Drives the Scope of a Clinic Website
            </h2>
            <ul className="space-y-2.5 p-6 rounded-2xl bg-white/[0.03] border border-white/10 list-disc pl-8">
              <li><strong className="text-white">Number of Doctors &amp; Branches:</strong> Single clinic vs multi-branch polyclinic with MMC registration profiles.</li>
              <li><strong className="text-white">Interactive ₹ Rate Card &amp; Admin Editor:</strong> Allowing clinic staff to update consultation and lab fees without a developer.</li>
              <li><strong className="text-white">Multilingual Toggle (EN / हिन्दी / मराठी):</strong> Translating key compliance pages and tariffs.</li>
              <li><strong className="text-white">WhatsApp &amp; OPD Slot Booking:</strong> Direct patient enquiries routed to your front desk.</li>
            </ul>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Request an Exact Written Quote for Your Clinic
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/clinic-website-maharashtra#clinic-quote-form"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Get Free Clinic Quote</span>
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
