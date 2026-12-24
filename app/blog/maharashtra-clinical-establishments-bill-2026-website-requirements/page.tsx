import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Maharashtra Clinical Establishments Bill 2026: Website Checklist | Vidhyonix',
  description:
    'What clinics, polyclinics, and hospitals in Maharashtra must display online: published ₹ rate list, Patient Rights Charter, MMC doctor profiles, registration & grievance officer.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/maharashtra-clinical-establishments-bill-2026-website-requirements',
  },
};

export default function Bill2026RequirementsBlogPage() {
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
              Maharashtra Healthcare Compliance
            </span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> 25 Dec 2026</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 5 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            Maharashtra Clinical Establishments Bill 2026: What Clinics Must Display on Their Website
          </h1>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            Clinics, polyclinics, dental/skin centres, diagnostic labs, and hospitals across Pune, Mumbai, Nashik, and Maharashtra are expected to keep transparent clinical and tariff information accessible to patients. Check how ready your clinic is with our{' '}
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
              Core Pages Every Maharashtra Clinic Website Should Include
            </h2>
            <ul className="space-y-2.5 p-6 rounded-2xl bg-white/[0.03] border border-white/10 list-disc pl-8">
              <li><strong className="text-white">Published ₹ Rate List (/rates):</strong> Searchable OPD, lab, and procedure fees with print/CSV export and clear rate transparency.</li>
              <li><strong className="text-white">Patient Rights Charter (/patients-rights):</strong> Accessible to patients before consultation.</li>
              <li><strong className="text-white">Registration &amp; Grievance Officer (/registration):</strong> Clinic registration details and patient grievance contact.</li>
              <li><strong className="text-white">Doctor Profiles with MMC Numbers:</strong> Degrees, Maharashtra Medical Council registration numbers, timings, and languages spoken.</li>
              <li><strong className="text-white">Multilingual Toggle (English + हिन्दी + मराठी):</strong> Ensuring local patients can read tariffs and rights easily.</li>
            </ul>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Launch a Compliance-Ready Clinic Website in 5–7 Days
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/clinic-website-maharashtra"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Explore Maharashtra Clinic Package</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://healthcare.vidhyonix.com/compliance-checker"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>Run Free Compliance Checker</span>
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
