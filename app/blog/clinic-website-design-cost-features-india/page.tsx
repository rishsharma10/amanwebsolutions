import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'What Should a Clinic or Hospital Website Include in 2027?',
  description:
    'Complete guide for doctors, clinics, and hospitals in India: essential pages, patient trust elements, compliance details, WhatsApp booking, and how to get a custom website quote.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/clinic-website-design-cost-features-india',
  },
};

const faqs = [
  {
    q: 'What affects the cost of a clinic or hospital website?',
    a: 'Cost depends on the number of doctors, department/treatment pages, online appointment forms, and whether you need multi-branch support. Request a free exact quote on /get-quote after sharing your requirements.',
  },
  {
    q: 'How long does it take to build a clinic website?',
    a: 'Using our pre-built healthcare platform (healthcare.vidhyonix.com), most clinics launch in 5–7 days once logo, doctor details, and timings are shared.',
  },
  {
    q: 'Can patients book appointments directly on WhatsApp?',
    a: 'Yes. Every clinic website includes 1-tap WhatsApp booking, click-to-call, and an online appointment enquiry form.',
  },
];

export default function ClinicWebsiteFeaturesBlogPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'What Should a Clinic or Hospital Website Include in 2027? (Patient-First Guide)',
        description:
          'Essential pages, compliance elements, doctor profiles, and WhatsApp booking flows for clinics and hospitals in India.',
        datePublished: '2026-12-25',
        dateModified: '2027-01-01',
        author: { '@type': 'Person', name: 'Rishabh Sharma' },
        publisher: { '@type': 'Organization', name: 'Vidhyonix IT Solutions' },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://vidhyonix.com/blog/clinic-website-design-cost-features-india',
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
              Healthcare · Website Guide
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar size={13} /> 25 Dec 2026 · Updated Jan 2027
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} /> 5 min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            What Should a Clinic or Hospital Website Include in 2027? (Patient-First Guide)
          </h1>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            When a patient searches Google for a doctor or clinic near them, they decide within 10 seconds whether to call, book, or bounce to a competitor. A modern clinic website must build immediate medical trust, meet regional transparency standards (such as in Maharashtra), and make booking effortless on mobile.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              7 Must-Have Features on Every Clinic Website
            </h2>
            <ol className="list-decimal pl-6 space-y-3 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <li><strong className="text-white">Doctor Profiles &amp; Credentials:</strong> Degrees, medical registration, experience, and languages spoken.</li>
              <li><strong className="text-white">Department &amp; Treatment Pages:</strong> Dedicated pages for each specialty so Google ranks you for exact treatments.</li>
              <li><strong className="text-white">OPD Timings &amp; Emergency Contact:</strong> Visible at the top on mobile without scrolling.</li>
              <li><strong className="text-white">1-Tap WhatsApp &amp; Click-to-Call:</strong> Most patients prefer messaging or calling directly from their phone.</li>
              <li><strong className="text-white">Google Maps &amp; Directions:</strong> Embedded map + matching Google Business Profile details.</li>
              <li><strong className="text-white">Compliance &amp; Transparency Info:</strong> Clinic registration details, policies, and clear patient contact channels.</li>
              <li><strong className="text-white">Fast Mobile Loading:</strong> Patients on mobile data will leave slow, bloated templates.</li>
            </ol>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              See It Live &amp; Request Your Custom Quote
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
                <span>Try Healthcare Demo</span>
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
