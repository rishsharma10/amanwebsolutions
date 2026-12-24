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
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clinic & Hospital Website Design in Pune | Live Healthcare Demo — Vidhyonix',
  description:
    'Launch a compliant, patient-ready clinic, doctor, or hospital website in Pune & PCMC in 5–7 days. Test our live Healthcare Demo (healthcare.vidhyonix.com) and get a free quote.',
  keywords: [
    'clinic website design pune',
    'hospital website development pune',
    'doctor website design pimpri chinchwad',
    'healthcare website development pune',
    'healthcare.vidhyonix.com',
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/clinic-website-design-pune',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20we%20need%20a%20clinic%2Fhospital%20website%20in%20Pune%20like%20healthcare.vidhyonix.com.%20Please%20send%20a%20free%20quote.';

const puneAreas = [
  'Kothrud',
  'Baner & Balewadi',
  'Hinjewadi',
  'Wakad',
  'Viman Nagar',
  'Koregaon Park',
  'Hadapsar',
  'Shivajinagar',
  'Aundh',
  'Pimpri-Chinchwad (PCMC)',
];

const faqs = [
  {
    q: 'How quickly can a clinic or hospital in Pune launch a website?',
    a: 'Our ready-to-launch healthcare platform (healthcare.vidhyonix.com) allows Pune clinics, dental practices, and hospitals to go live in 5–7 days once your logo, doctor details, and timings are ready.',
  },
  {
    q: 'Does it support Maharashtra clinic transparency & patient trust sections?',
    a: 'Yes. Every site includes dedicated sections for clinic/hospital registration details, doctor degrees, specializations, OPD timings, emergency contact, and Google Maps.',
  },
  {
    q: 'Can patients book appointments on WhatsApp?',
    a: 'Yes. Every page includes a 1-tap WhatsApp appointment button, click-to-call, and an online appointment enquiry form.',
  },
  {
    q: 'How do we get pricing for our Pune clinic?',
    a: 'Request a free written quote via /get-quote or WhatsApp us on +91 87702 83188 — pricing is shared within 24 hours based on your doctor count and required pages.',
  },
];

export default function PuneClinicWebsitePage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': 'https://vidhyonix.com/clinic-website-design-pune/#service',
        name: 'Vidhyonix Clinic & Hospital Website Design — Pune',
        description:
          'Ready-to-launch clinic, doctor, and hospital websites for Pune and PCMC healthcare providers.',
        url: 'https://vidhyonix.com/clinic-website-design-pune',
        telephone: '+91 8770283188',
        email: 'vidhyonixitsolutions@gmail.com',
        areaServed: puneAreas.map((area) => ({ '@type': 'Place', name: area })),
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

      <section className="relative pt-36 pb-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <Stethoscope size={14} /> Pune · Pimpri-Chinchwad (PCMC)
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Clinic &amp; Hospital Website Design in Pune
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Whether you run a specialty clinic in Baner or Kothrud, a dental practice in Viman Nagar, or a hospital in PCMC, patients search Google before booking. Launch a fast, compliant healthcare website in 5–7 days from our live demo at{' '}
            <a
              href="https://healthcare.vidhyonix.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cyan font-semibold hover:underline"
            >
              healthcare.vidhyonix.com
            </a>
            .
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/get-quote"
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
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

      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            Built for Pune Clinics, Doctors &amp; Hospitals
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              'Doctor qualifications, medical registration & OPD schedule displayed clearly',
              'Treatment & specialty pages optimised for Pune Google searches',
              '1-tap WhatsApp appointment booking & click-to-call',
              'Google Maps & Google Business Profile integration',
              'Mobile-first Next.js speed for patients searching on the go',
              'Full ownership of your domain, website, and patient enquiries',
            ].map((item) => (
              <div
                key={item}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-start gap-2.5 text-sm text-slate-200"
              >
                <CheckCircle2 size={17} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-5">
          <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
            <MapPin size={20} className="text-brand-cyan" />
            <span>Pune &amp; PCMC Areas We Serve</span>
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {puneAreas.map((area) => (
              <span
                key={area}
                className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
              >
                {area}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400 pt-2">
            Explore more:{' '}
            <Link href="/healthcare-website-maharashtra" className="text-brand-cyan hover:underline">
              Maharashtra Healthcare Websites
            </Link>{' '}
            ·{' '}
            <Link href="/clinic-website-design-mumbai" className="text-brand-cyan hover:underline">
              Clinic Website Design Mumbai
            </Link>{' '}
            ·{' '}
            <Link href="/demos/healthcare" className="text-brand-cyan hover:underline">
              Healthcare Live Demo
            </Link>{' '}
            ·{' '}
            <Link href="/get-quote" className="text-brand-cyan hover:underline">
              Get Free Quote
            </Link>
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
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
