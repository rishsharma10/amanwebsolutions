import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How Doctors & Clinics in Maharashtra Get More Patients Online | Vidhyonix',
  description:
    'A practical 2026 playbook for clinics and hospitals in Mumbai, Pune, Nagpur, and Nashik to turn Google Search, Google Maps, and WhatsApp into daily patient appointments.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/how-doctors-in-maharashtra-get-more-patients-online',
  },
};

const faqs = [
  {
    q: 'Why is Google Business Profile alone not enough for doctors?',
    a: 'Google Business Profile gets you on Maps, but linking it to a fast, treatment-specific website boosts your rankings, builds patient trust with doctor credentials, and captures appointment enquiries 24/7.',
  },
  {
    q: 'Do patients prefer WhatsApp or phone calls for clinic bookings?',
    a: 'Both. Having a sticky WhatsApp button and click-to-call alongside a short appointment form significantly increases patient enquiries on mobile.',
  },
  {
    q: 'How can we launch a clinic website quickly?',
    a: 'Test our ready-to-launch healthcare demo at healthcare.vidhyonix.com and request a free quote on /get-quote to go live in 5–7 days.',
  },
];

export default function DoctorsMaharashtraPatientsBlogPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'How Doctors & Clinics in Maharashtra Get More Patients From Google & WhatsApp',
        description:
          'How clinics and hospitals across Mumbai, Pune, Nagpur, and Nashik turn local searches into booked patient consultations.',
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: { '@type': 'Person', name: 'Rishabh Sharma' },
        publisher: { '@type': 'Organization', name: 'Vidhyonix IT Solutions' },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://vidhyonix.com/blog/how-doctors-in-maharashtra-get-more-patients-online',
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
              Healthcare Growth · Maharashtra
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar size={13} /> 25 Dec 2026
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} /> 5 min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            How Doctors &amp; Clinics in Maharashtra Get More Patients From Google &amp; WhatsApp
          </h1>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            Word-of-mouth referrals remain powerful, but most new patients in Mumbai, Pune, Nagpur, Nashik, and Thane start by searching Google for symptoms, treatments, or &ldquo;best clinic near me.&rdquo; If your clinic only relies on third-party aggregator listings, you pay high commissions and lose direct brand trust.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              The 4-Step Patient Acquisition System
            </h2>
            <ol className="list-decimal pl-6 space-y-3 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <li><strong className="text-white">Dedicated Official Website:</strong> Showcase doctor credentials, Maharashtra compliance details, treatments, and OPD hours.</li>
              <li><strong className="text-white">Treatment + City Pages:</strong> Separate pages for each specialty and locality help you rank on Page 1.</li>
              <li><strong className="text-white">Google Business Profile + Reviews:</strong> Link your verified Google Maps profile directly to your appointment page.</li>
              <li><strong className="text-white">Instant WhatsApp Appointment Flow:</strong> Let patients message your front desk in one tap instead of waiting on hold.</li>
            </ol>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Preview Our Healthcare Platform &amp; Get a Free Quote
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
                <span>Test Live Healthcare Demo</span>
                <ExternalLink size={15} />
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Explore:{' '}
              <Link href="/healthcare-website-maharashtra" className="text-brand-cyan hover:underline">
                Maharashtra Healthcare Websites
              </Link>{' '}
              ·{' '}
              <Link href="/demos/healthcare" className="text-brand-cyan hover:underline">
                Healthcare Demo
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
