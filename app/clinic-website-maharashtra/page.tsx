import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MaharashtraClinicForm from '@/components/clinic/MaharashtraClinicForm';
import {
  ShieldCheck,
  ExternalLink,
  MessageCircle,
  Globe,
  FileText,
  UserCheck,
  CalendarCheck,
  Sliders,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Maharashtra Clinical Establishments Bill 2026 Clinic Website',
  description:
    'Get a compliance-ready website for your clinic or hospital in Maharashtra in 5–7 days. Published ₹ rate list, English/Hindi/Marathi toggle, MMC doctor profiles, Patient Rights & WhatsApp booking.',
  keywords: [
    'maharashtra clinical establishments bill 2026 website',
    'clinic website maharashtra',
    'hospital compliance website pune mumbai nashik',
    'clinic rate list website maharashtra',
    'healthcare.vidhyonix.com',
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/clinic-website-maharashtra',
  },
};

const DEMO_URL =
  'https://healthcare.vidhyonix.com/?utm_source=vidhyonix_site&utm_medium=hero&utm_campaign=maharashtra_clinic';
const CHECKER_URL =
  'https://healthcare.vidhyonix.com/compliance-checker?utm_source=vidhyonix_site&utm_medium=hero&utm_campaign=maharashtra_clinic';
const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20compliance-ready%20website%20for%20my%20clinic.';

const includedItems = [
  {
    icon: FileText,
    title: 'Published Rate List (/rates) in ₹',
    desc: 'Searchable ₹ tariff list with print view, CSV export, and clear "No charge above displayed rates" transparency.',
  },
  {
    icon: Globe,
    title: 'Multilingual Sitewide Toggle',
    desc: 'Instant switch between English + हिन्दी + मराठी so patients across Maharashtra can read services and rights comfortably.',
  },
  {
    icon: ShieldCheck,
    title: 'Patient Rights & Registration Display',
    desc: 'Dedicated Patient Rights Charter (/patients-rights) and Registration / Grievance Officer Display (/registration).',
  },
  {
    icon: UserCheck,
    title: 'Doctor Profiles with MMC Numbers',
    desc: 'Showcase doctor degrees, MMC registration numbers, OPD timings, and languages spoken.',
  },
  {
    icon: CalendarCheck,
    title: 'WhatsApp & Online Appointment Booking',
    desc: 'Same-day OPD slot requests via online form, 1-tap WhatsApp, and click-to-call.',
  },
  {
    icon: Sliders,
    title: 'Admin Rate Editor (/admin)',
    desc: 'Clinic staff can log in and update ₹ consultation or test fees anytime without needing a developer.',
  },
];

const steps = [
  {
    day: 'Day 1',
    title: 'Share details on WhatsApp',
    desc: 'Send your clinic name, registration info, doctor MMC details, timings, and ₹ rate list on WhatsApp.',
  },
  {
    day: 'Day 2–5',
    title: 'Custom build',
    desc: 'We customize our compliance-ready healthcare platform with your branding, EN/HI/MR content, and booking flow.',
  },
  {
    day: 'Day 6–7',
    title: 'Review & launch',
    desc: 'Test everything on mobile, train your staff on /admin rate updates, and launch on your domain.',
  },
];

export default function ClinicWebsiteMaharashtraPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': 'https://vidhyonix.com/clinic-website-maharashtra/#service',
        name: 'Vidhyonix Maharashtra Clinic & Hospital Compliance Websites',
        description:
          'Compliance-ready clinic and hospital websites for Maharashtra built in 5–7 days with published ₹ rate lists, EN/HI/MR toggle, and WhatsApp booking.',
        url: 'https://vidhyonix.com/clinic-website-maharashtra',
        telephone: '+91 8770283188',
        email: 'vidhyonixitsolutions@gmail.com',
        areaServed: ['Pune', 'Mumbai', 'Nashik', 'Nagpur', 'Thane', 'Maharashtra'],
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono uppercase tracking-wider font-bold">
            <ShieldCheck size={14} /> MAHARASHTRA CLINICAL ESTABLISHMENTS BILL 2026 READY
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Get a Compliance-Ready Website for Your Clinic or Hospital in 5–7 Days
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
            Built for clinics, polyclinics, dental/skin centres, and diagnostic labs in Pune, Mumbai, Nashik &amp; across Maharashtra. Update ₹ rates yourself without a developer.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-cyan/20"
            >
              <span>View Live Clinic Demo →</span>
              <ExternalLink size={16} />
            </a>

            <a
              href={CHECKER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Free Compliance Checker</span>
              <ExternalLink size={15} />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
            >
              <MessageCircle size={17} />
              <span>WhatsApp +91 87702 83188</span>
            </a>
          </div>
        </div>
      </section>

      {/* LIVE SCREENSHOT PREVIEW */}
      <section className="py-14 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-2xl">
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-white/10 text-xs font-mono text-slate-300">
              <span>https://healthcare.vidhyonix.com/</span>
              <a
                href={DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan hover:underline inline-flex items-center gap-1"
              >
                <span>Open Live Demo</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <img
              src="/images/work/healthcare.jpg"
              alt="Vidhyonix Health — Maharashtra Clinical Establishments Bill 2026 Ready Demo"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED (6 ITEMS) */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
              What&apos;s Included
            </h2>
            <p className="text-sm text-slate-400">
              Everything your Maharashtra clinic, polyclinic, or hospital needs for compliance and daily patient bookings.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {includedItems.map((item) => {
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
        </div>
      </section>

      {/* HOW IT WORKS (3-STEP TIMELINE) */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div
                key={s.day}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-brand-cyan/15 text-brand-cyan text-xs font-mono font-bold">
                  {s.day}
                </span>
                <h3 className="text-lg font-heading font-bold text-white">{s.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMBEDDED LEAD CAPTURE FORM */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-5xl grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
              Ready to Launch in 5–7 Days?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Share your clinic details and we will send an exact written quote and walkthrough on WhatsApp within 24 hours.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>You own your domain, website &amp; data</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Staff training included for /admin rate updates</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                <span>Free Compliance Checker included</span>
              </li>
            </ul>
            <p className="text-xs text-slate-400 pt-2">
              Related guides:{' '}
              <Link
                href="/blog/maharashtra-clinical-establishments-bill-2026-website-requirements"
                className="text-brand-cyan hover:underline"
              >
                Bill 2026 Website Checklist
              </Link>{' '}
              ·{' '}
              <Link
                href="/blog/clinic-website-cost-in-maharashtra"
                className="text-brand-cyan hover:underline"
              >
                Clinic Website Cost in Maharashtra
              </Link>{' '}
              ·{' '}
              <Link
                href="/blog/display-patient-rights-tariff-marathi-hindi-english-online"
                className="text-brand-cyan hover:underline inline-flex items-center gap-1"
              >
                <span>Marathi/Hindi/English Guide</span>
                <ArrowRight size={11} />
              </Link>
            </p>
          </div>

          <div className="lg:col-span-7">
            <MaharashtraClinicForm />
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="container mx-auto px-4 max-w-5xl flex flex-wrap items-center justify-center gap-5 text-xs font-mono">
          <Link href="/blog/clinic-website-seo-google-maps-2027" className="text-slate-300 hover:text-brand-cyan">→ Clinic SEO &amp; Google Maps Guide 2027</Link>
          <Link href="/demos/healthcare" className="text-slate-300 hover:text-brand-cyan">→ Healthcare Demo</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
