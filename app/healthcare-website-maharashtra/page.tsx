import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import {
  Stethoscope,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  MessageSquare,
  MapPin,
  ShieldCheck,
  CalendarCheck,
  FileText,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clinic & Hospital Website Development in Maharashtra | Healthcare Demo — Vidhyonix',
  description:
    'Launch a compliant, patient-ready clinic or hospital website in Maharashtra in 5–7 days. Test our live Healthcare Demo (healthcare.vidhyonix.com) with doctor profiles, OPD timings, WhatsApp booking & Google Maps. Get a free quote.',
  keywords: [
    'clinic website development maharashtra',
    'hospital website development maharashtra',
    'doctor website design mumbai pune',
    'maharashtra clinic mandatory website',
    'healthcare website demo',
    'healthcare.vidhyonix.com',
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/healthcare-website-maharashtra',
  },
  openGraph: {
    title: 'Clinic & Hospital Website Development in Maharashtra | Vidhyonix',
    description:
      'Ready-to-launch healthcare website demo (healthcare.vidhyonix.com) for clinics, nursing homes & hospitals across Mumbai, Pune, Nagpur, Nashik & Maharashtra.',
    url: 'https://vidhyonix.com/healthcare-website-maharashtra',
    type: 'website',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20need%20a%20clinic%2Fhospital%20website%20in%20Maharashtra%20like%20healthcare.vidhyonix.com.%20Please%20send%20a%20free%20quote.';

const maharashtraCities = [
  'Mumbai',
  'Pune',
  'Nagpur',
  'Nashik',
  'Thane',
  'Navi Mumbai',
  'Chhatrapati Sambhajinagar (Aurangabad)',
  'Kolhapur',
  'Solapur',
  'Across India',
];

const complianceChecklist = [
  'Official clinic / hospital name, address & registration details clearly displayed',
  'Doctor profiles with qualifications, medical registration & specializations',
  'Department, treatment & diagnostic service listings',
  'OPD timings, emergency contact & click-to-call buttons',
  'Online appointment enquiry form + instant WhatsApp booking',
  'Google Maps integration & local SEO for "clinic near me" searches',
];

const faqs = [
  {
    q: 'Why do clinics and hospitals in Maharashtra need a dedicated website now?',
    a: 'With updated Maharashtra healthcare transparency and digital presence expectations, clinics, nursing homes, and hospitals are expected to provide clear online information—registration details, doctor qualifications, services, timings, and patient contact channels. A proper website also captures patients searching Google in Mumbai, Pune, Nagpur, and nearby cities.',
  },
  {
    q: 'Can we see a live demo before ordering?',
    a: 'Yes! Visit healthcare.vidhyonix.com or /demos/healthcare to test our ready-to-launch healthcare website platform live on mobile and desktop.',
  },
  {
    q: 'How fast can our clinic or hospital website go live?',
    a: 'Because our healthcare demo platform is already built and tested, we customize it with your logo, doctor profiles, services, and WhatsApp booking in 5–7 days once your details are shared.',
  },
  {
    q: 'How much does a clinic or hospital website cost?',
    a: 'Pricing depends on the number of doctors, departments, and features (such as appointment portals or multi-branch pages). Request a free written quote via /get-quote or WhatsApp +91 87702 83188.',
  },
];

export default function MaharashtraHealthcarePage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': 'https://vidhyonix.com/healthcare-website-maharashtra/#service',
        name: 'Vidhyonix Healthcare Website Development — Maharashtra',
        description:
          'Ready-to-launch clinic, doctor, and hospital website development for Maharashtra healthcare providers.',
        url: 'https://vidhyonix.com/healthcare-website-maharashtra',
        telephone: '+91 8770283188',
        email: 'vidhyonixitsolutions@gmail.com',
        areaServed: maharashtraCities.map((city) => ({
          '@type': 'City',
          name: city,
        })),
        provider: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          url: 'https://vidhyonix.com',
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

      {/* HERO */}
      <section className="relative pt-36 pb-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <Stethoscope size={14} /> Maharashtra Healthcare · Demo Ready
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Clinic &amp; Hospital Website Development in Maharashtra
          </h1>

          {/* AEO Direct Answer (40-60 words) */}
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Clinics, nursing homes, and hospitals in Maharashtra need an official, transparent website showing doctor credentials, registration info, services, OPD timings, and patient enquiry channels. Vidhyonix has a <strong className="text-white">ready-to-launch Healthcare Demo</strong> at{' '}
            <a
              href="https://healthcare.vidhyonix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cyan font-semibold hover:underline"
            >
              healthcare.vidhyonix.com
            </a>{' '}
            so your practice can go live in 5–7 days.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/get-quote"
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-cyan/20"
            >
              <span>Get Free Quote</span>
              <ArrowRight size={17} />
            </Link>
            <a
              href="https://healthcare.vidhyonix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Try Live Healthcare Demo</span>
              <ExternalLink size={16} />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageSquare size={17} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* LIVE DEMO EMBED */}
      <section className="py-14 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-heading font-bold text-white">
              Test Our Ready-to-Launch Healthcare Platform Live
            </h2>
            <Link
              href="/demos/healthcare"
              className="text-xs font-mono text-brand-cyan hover:underline inline-flex items-center gap-1"
            >
              <span>View full demo specs</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-white/10 text-xs font-mono text-slate-300">
              <span>https://healthcare.vidhyonix.com/</span>
              <a
                href="https://healthcare.vidhyonix.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan hover:underline inline-flex items-center gap-1"
              >
                <span>Open Live Site</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <div className="relative">
              <img
                src="/images/work/healthcare.jpg"
                alt="Maharashtra Healthcare Website Demo Preview"
                className="w-full h-auto object-cover"
              />
              <div className="p-4 bg-slate-900/95 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-300">
                  Interactive Demo — Click to test live appointments, rate list &amp; WhatsApp booking
                </span>
                <a
                  href="https://healthcare.vidhyonix.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-cyan text-brand-dark font-heading font-extrabold text-xs"
                >
                  <span>Open Live Healthcare Demo</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLIANCE & PATIENT TRUST CHECKLIST */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-brand-cyan">
              <ShieldCheck size={14} /> Built for Compliance &amp; Patient Trust
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
              Everything Your Clinic or Hospital Website Needs
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Whether you run a single-doctor clinic, dental practice, diagnostic centre, nursing home, or multi-specialty hospital in Maharashtra, our template covers mandatory transparency details and daily patient enquiries out of the box.
            </p>
            <ul className="space-y-3 pt-2">
              {complianceChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 size={17} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-3xl bg-white/[0.03] border border-white/10 space-y-5">
            <div className="flex items-center gap-2 text-brand-cyan font-mono text-xs uppercase">
              <CalendarCheck size={15} /> Fast 5–7 Day Rollout
            </div>
            <h3 className="text-xl font-heading font-bold text-white">
              How We Launch Your Healthcare Site
            </h3>
            <ol className="space-y-3 text-sm text-slate-300 list-decimal pl-5">
              <li>Request a free quote with your clinic/hospital name and doctor count.</li>
              <li>Share your logo, doctor credentials, services, and timings on WhatsApp.</li>
              <li>We customize our live healthcare platform for your brand and domain.</li>
              <li>Go live with Google Maps, local SEO schema, and WhatsApp booking.</li>
            </ol>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/get-quote"
                className="flex-1 py-3 px-4 rounded-xl bg-brand-cyan text-brand-dark font-heading font-extrabold text-xs text-center"
              >
                Get Free Quote
              </Link>
              <Link
                href="/blog/maharashtra-clinic-hospital-website-guide"
                className="flex-1 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-heading font-bold text-xs text-center inline-flex items-center justify-center gap-1"
              >
                <FileText size={13} />
                <span>Read Compliance Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CITIES SERVED */}
      <section className="py-14 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-5">
          <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
            <MapPin size={20} className="text-brand-cyan" />
            <span>Serving Clinics &amp; Hospitals Across Maharashtra</span>
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {maharashtraCities.map((city) => (
              <span
                key={city}
                className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
              >
                {city}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400 pt-2">
            City pages &amp; guides:{' '}
            <Link href="/clinic-website-design-mumbai" className="text-brand-cyan hover:underline">
              Clinic Website Design Mumbai
            </Link>{' '}
            ·{' '}
            <Link href="/clinic-website-design-pune" className="text-brand-cyan hover:underline">
              Clinic Website Design Pune
            </Link>{' '}
            ·{' '}
            <Link href="/blog/maharashtra-clinic-hospital-website-guide" className="text-brand-cyan hover:underline">
              Maharashtra Compliance Guide
            </Link>{' '}
            ·{' '}
            <Link href="/blog/how-doctors-in-maharashtra-get-more-patients-online" className="text-brand-cyan hover:underline">
              Get More Patients Online
            </Link>{' '}
            ·{' '}
            <Link href="/get-quote" className="text-brand-cyan hover:underline">
              Get Free Quote
            </Link>
          </p>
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
