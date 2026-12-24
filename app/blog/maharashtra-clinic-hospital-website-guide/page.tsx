import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Maharashtra Clinic & Hospital Website Guide (2026 Live Demo) | Vidhyonix',
  description:
    'Why clinics, nursing homes, and hospitals in Maharashtra need an official website in 2026, what information to include for patient trust and compliance, and how to launch fast using our live Healthcare Demo.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/maharashtra-clinic-hospital-website-guide',
  },
  openGraph: {
    title: 'Maharashtra Clinic & Hospital Website Guide (2026 Live Demo) | Vidhyonix',
    description:
      'Checklist for Maharashtra clinics, doctors, and hospitals launching a compliant website. Test healthcare.vidhyonix.com live.',
    url: 'https://vidhyonix.com/blog/maharashtra-clinic-hospital-website-guide',
    type: 'article',
    publishedTime: '2026-12-25',
    modifiedTime: '2026-12-25',
  },
};

const faqs = [
  {
    q: 'What should a clinic or hospital website in Maharashtra display?',
    a: 'Include your clinic/hospital registration details, doctor qualifications and specialties, department/service list, OPD timings, emergency contact number, Google Maps location, and an appointment enquiry or WhatsApp booking option.',
  },
  {
    q: 'Can I preview a working healthcare website before building mine?',
    a: 'Yes. Visit healthcare.vidhyonix.com or /demos/healthcare to test our live healthcare website demo.',
  },
  {
    q: 'How long does it take to launch?',
    a: 'Using our pre-built healthcare platform, your clinic or hospital website can go live in 5–7 days once your logo, doctor profiles, and timings are shared.',
  },
];

export default function MaharashtraHealthcareBlogPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Maharashtra Clinic & Hospital Website Checklist (2026 Live Demo)',
        description:
          'What clinics, doctors, and hospitals in Maharashtra need on their website for compliance, patient trust, and Google Maps leads.',
        datePublished: '2026-12-25',
        dateModified: '2026-12-25',
        author: {
          '@type': 'Person',
          name: 'Rishabh Sharma',
          jobTitle: 'Founder & Lead Architect, Vidhyonix',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          logo: { '@type': 'ImageObject', url: 'https://vidhyonix.com/favicon.png' },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://vidhyonix.com/blog/maharashtra-clinic-hospital-website-guide',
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
              Healthcare · Maharashtra Guide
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
            Maharashtra Clinic &amp; Hospital Website Checklist (2026 Live Demo)
          </h1>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            Across Maharashtra—from Mumbai and Pune to Nagpur, Nashik, and Thane—patients and regulators increasingly expect clinics, nursing homes, and hospitals to maintain a clear, accessible official website. Relying only on a directory listing or social page is no longer enough.{' '}
            <a
              href="https://healthcare.vidhyonix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cyan font-semibold hover:underline"
            >
              Try our live Healthcare Demo →
            </a>
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Essential Checklist for Clinic &amp; Hospital Websites
            </h2>
            <ul className="space-y-2.5 p-6 rounded-2xl bg-white/[0.03] border border-white/10 list-disc pl-8">
              <li>Official clinic/hospital name, registration details &amp; full street address</li>
              <li>Doctor profiles with degrees, medical registration &amp; consultation hours</li>
              <li>Department &amp; treatment pages structured for Google local search</li>
              <li>Emergency contact, click-to-call &amp; Google Maps directions</li>
              <li>Online appointment enquiry form + WhatsApp booking button</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              How to Launch in 5–7 Days
            </h2>
            <p>
              Instead of waiting months for custom development, Vidhyonix has a production-ready healthcare platform live at{' '}
              <a
                href="https://healthcare.vidhyonix.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan hover:underline"
              >
                healthcare.vidhyonix.com
              </a>
              . We customize it with your clinic branding, doctor roster, and WhatsApp booking, then connect your Google Business Profile so local patients find you immediately.
            </p>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Ready to launch your Maharashtra clinic website?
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
                Maharashtra Healthcare Website Development
              </Link>{' '}
              ·{' '}
              <Link href="/demos/healthcare" className="text-brand-cyan hover:underline">
                Healthcare Demo Specs
              </Link>{' '}
              ·{' '}
              <Link href="/get-quote" className="text-brand-cyan hover:underline">
                Get Free Quote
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
