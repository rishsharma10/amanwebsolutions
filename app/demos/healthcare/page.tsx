import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  ExternalLink,
  Stethoscope,
  CalendarCheck,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Smartphone,
  MessageSquare,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Vidhyonix Healthcare Demo | Clinic & Hospital Website Platform',
  description:
    'Test our live Healthcare & Clinic Website Demo (healthcare.vidhyonix.com). Ready-to-launch for Maharashtra clinics, doctors, and hospitals with appointment booking, doctor profiles, and WhatsApp enquiry.',
  keywords: [
    'healthcare website demo',
    'clinic website demo maharashtra',
    'hospital website development maharashtra',
    'doctor website demo',
    'healthcare.vidhyonix.com',
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/demos/healthcare',
  },
  openGraph: {
    title: 'Vidhyonix Healthcare Live Demo | Clinic & Hospital Website',
    description:
      'Explore our ready-to-launch healthcare & clinic website platform at healthcare.vidhyonix.com.',
    url: 'https://vidhyonix.com/demos/healthcare',
    type: 'website',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20saw%20the%20Healthcare%20demo%20(healthcare.vidhyonix.com)%20and%20want%20a%20free%20quote%20for%20our%20clinic%2Fhospital%20website.';

const faqs = [
  {
    q: 'Can we launch a clinic or hospital website from this demo quickly?',
    a: 'Yes. Because the core healthcare architecture is already built and live at healthcare.vidhyonix.com, we customize it with your clinic logo, doctor credentials, departments, timings, and WhatsApp booking in 5–7 days.',
  },
  {
    q: 'Is this suitable for Maharashtra clinic and nursing home website requirements?',
    a: 'Yes. The layout includes dedicated sections for clinic/hospital registration details, doctor qualifications, treatment/service listings, transparent consultation/enquiry flows, OPD timings, emergency numbers, and Google Maps.',
  },
  {
    q: 'How do patients book appointments?',
    a: 'Patients can submit an online appointment enquiry form or tap the sticky WhatsApp / click-to-call buttons directly from their phone.',
  },
  {
    q: 'How much does a healthcare website cost?',
    a: 'Pricing depends on the number of doctors, departments, and features you need. Request a free written quote on /get-quote or WhatsApp us for an exact estimate within 24 hours.',
  },
];

export default function HealthcareDemoPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Vidhyonix Healthcare Website Platform',
        applicationCategory: 'MedicalApplication',
        operatingSystem: 'Web Browser, iOS, Android',
        url: 'https://healthcare.vidhyonix.com',
        description:
          'Ready-to-launch clinic, doctor, and hospital website platform with appointment booking, doctor profiles, and Maharashtra compliance structure.',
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

      {/* Hero */}
      <section className="relative pt-36 pb-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <Stethoscope size={14} /> Live Healthcare Demo · healthcare.vidhyonix.com
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Vidhyonix Healthcare — Ready Clinic &amp; Hospital Website Demo
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Need a compliant, trustworthy website for your clinic, hospital, or medical practice in Maharashtra or across India? Test our live platform at{' '}
            <a
              href="https://healthcare.vidhyonix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cyan font-semibold hover:underline"
            >
              healthcare.vidhyonix.com
            </a>{' '}
            — built with doctor profiles, treatment pages, OPD timings, and instant WhatsApp appointment booking.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="https://healthcare.vidhyonix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-cyan/20"
            >
              <span>Open Live Healthcare Demo</span>
              <ExternalLink size={16} />
            </a>
            <Link
              href="/get-quote"
              className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Get Free Quote</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageSquare size={16} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* Live Interactive Preview */}
      <section className="py-14 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-heading font-bold text-white">
              Interactive Live Preview — healthcare.vidhyonix.com
            </h2>
            <a
              href="https://healthcare.vidhyonix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-brand-cyan hover:underline inline-flex items-center gap-1"
            >
              <span>Open in full tab</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-white/10 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2">https://healthcare.vidhyonix.com/</span>
              </div>
              <span className="text-emerald-400 font-bold">● Live Demo</span>
            </div>
            <div className="relative group">
              <img
                src="/images/work/healthcare.jpg"
                alt="Vidhyonix Healthcare Demo Desktop View"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-slate-900/95 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-300">
                  Maharashtra Clinical Establishments Bill 2026 Ready Demo
                </span>
                <a
                  href="https://healthcare.vidhyonix.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-cyan text-brand-dark font-heading font-extrabold text-xs"
                >
                  <span>Launch Live Healthcare Demo</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            What’s Included in Our Healthcare Website Platform
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'Compliance & Trust Ready',
                desc: 'Dedicated space for clinic registration details, doctor degrees, specialties, and transparent patient info.',
              },
              {
                icon: CalendarCheck,
                title: 'Appointment & WhatsApp Flow',
                desc: 'Patients book consultations or ask OPD timing questions in one tap via WhatsApp or quick form.',
              },
              {
                icon: MapPin,
                title: 'Local Google Maps & SEO',
                desc: 'Structured for "clinic near me" and city-specific specialty searches across Maharashtra and India.',
              },
              {
                icon: Smartphone,
                title: 'Fast Mobile Experience',
                desc: 'Built with Next.js so patients on mobile data load doctor profiles and emergency numbers instantly.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-cyan/15 text-brand-cyan flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-base font-heading font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.03] border border-brand-cyan/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-heading font-bold text-white">
                Running a clinic or hospital in Maharashtra?
              </h3>
              <p className="text-sm text-slate-300">
                See our Maharashtra clinic &amp; hospital website compliance guide and city coverage.
              </p>
            </div>
            <Link
              href="/healthcare-website-maharashtra"
              className="px-5 py-3 rounded-xl bg-brand-cyan text-brand-dark font-heading font-extrabold text-xs whitespace-nowrap inline-flex items-center gap-1.5"
            >
              <span>Explore Maharashtra Healthcare Page</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
              >
                <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
