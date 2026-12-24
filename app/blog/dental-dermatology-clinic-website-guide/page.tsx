import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dental, Dermatology & Eye Clinic Website Guide (2026) | Vidhyonix',
  description:
    'How dental, skin/dermatology, eye, and physiotherapy clinics in Maharashtra and across India turn local Google searches into high-value consultation bookings.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/dental-dermatology-clinic-website-guide',
  },
};

const faqs = [
  {
    q: 'Why do specialty clinics like dental and dermatology need treatment-specific pages?',
    a: 'Patients rarely search only for "doctor"—they search for "root canal near me", "laser skin clinic Pune", or "cataract surgery Mumbai". Dedicated treatment pages help your clinic rank for those exact high-intent searches.',
  },
  {
    q: 'Can we customize healthcare.vidhyonix.com for dental or skin clinics?',
    a: 'Yes. We tailor the layout, specialty treatments, doctor profiles, before/after galleries (with consent), and WhatsApp consultation booking in 5–7 days.',
  },
];

export default function SpecialtyClinicWebsiteBlogPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Dental, Dermatology & Eye Clinic Website Guide: Turn Searches Into Bookings',
        description:
          'How specialty clinics in Maharashtra and across India build high-converting websites with treatment pages and WhatsApp booking.',
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: { '@type': 'Person', name: 'Rishabh Sharma' },
        publisher: { '@type': 'Organization', name: 'Vidhyonix IT Solutions' },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://vidhyonix.com/blog/dental-dermatology-clinic-website-guide',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <main className="relative min-h-screen bg-brand-dark text-white overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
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
              Specialty Clinics · SEO &amp; Leads
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar size={13} /> 25 Dec 2026
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} /> 4 min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            Dental, Dermatology &amp; Eye Clinic Website Guide: Turn Searches Into Bookings
          </h1>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            Specialty practices—dental clinics, dermatology &amp; cosmetology centres, eye hospitals, and physiotherapy clinics—have high patient lifetime value. Yet many lose patients because their website is slow, lacks clear treatment details, or hides the booking button.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              What Converts Specialty Clinic Visitors Into Appointments
            </h2>
            <ul className="space-y-2.5 p-6 rounded-2xl bg-white/[0.03] border border-white/10 list-disc pl-8">
              <li>Procedure-wise pages (e.g. implants, laser dermatology, LASIK, ortho rehab)</li>
              <li>Doctor credentials, clinical equipment highlights &amp; hygiene standards</li>
              <li>Clear clinic timings, branch addresses &amp; Google Maps integration</li>
              <li>Instant WhatsApp &amp; quick callback form on every treatment page</li>
            </ul>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Launch Your Specialty Clinic Website in 5–7 Days
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/get-quote"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Get Free Quote</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://healthcare.vidhyonix.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>Open Healthcare Demo</span>
                <ExternalLink size={15} />
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Explore:{' '}
              <Link href="/healthcare-website-maharashtra" className="text-brand-cyan hover:underline">
                Maharashtra Healthcare Websites
              </Link>{' '}
              ·{' '}
              <Link href="/clinic-website-design-mumbai" className="text-brand-cyan hover:underline">
                Mumbai Clinics
              </Link>{' '}
              ·{' '}
              <Link href="/clinic-website-design-pune" className="text-brand-cyan hover:underline">
                Pune Clinics
              </Link>
            </p>
          </section>

          <section className="space-y-4 pt-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">FAQ</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  );
}
