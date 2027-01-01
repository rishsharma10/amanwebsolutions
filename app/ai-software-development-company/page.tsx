import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import QuoteForm from '@/components/shared/QuoteForm';
import BookCallStickyButton from '@/components/shared/BookCallStickyButton';
import {
  ArrowRight, Bot, Cpu, ShoppingCart, CheckCircle2, Globe, ExternalLink
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI & Software Development Company for US Businesses',
  description:
    'Vidhyonix builds AI products, SaaS platforms and eCommerce stores for US and international clients. React, Next.js, Node.js, LLM integrations. Book a free intro call.',
  alternates: {
    canonical: 'https://vidhyonix.com/ai-software-development-company',
  },
  openGraph: {
    title: 'AI & Software Development Company for US Businesses',
    description:
      'Vidhyonix builds AI products, SaaS platforms and eCommerce stores for US and international clients. React, Next.js, Node.js, LLM integrations. Book a free intro call.',
    url: 'https://vidhyonix.com/ai-software-development-company',
    type: 'website',
  },
};

const usFaqs = [
  {
    q: 'What does a project cost?',
    a: 'Every project is scoped to your exact features and timeline. Book a free 20-minute intro call and we will send a written scope and fixed quote within 2 business days.',
  },
  {
    q: 'Which time zones do you cover?',
    a: 'We are based in India (IST) with daily overlap for US East and West Coast calls, and async updates so progress never waits on meetings.',
  },
  {
    q: 'What stack do you use?',
    a: 'React, Next.js, TypeScript, Node.js/NestJS, PostgreSQL/MongoDB, AWS/Azure, and LLM APIs (OpenAI and others) for AI features.',
  },
  {
    q: 'Can you take over an existing codebase?',
    a: 'Yes. We start with a short audit, fix the riskiest issues first, then ship features on a weekly cadence.',
  },
  {
    q: 'How do we start?',
    a: 'Book a free 20-minute intro call. We discuss your goals, then send a written scope and fixed quote within 2 business days.',
  },
];

export default function InternationalLandingPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://vidhyonix.com/#organization-us',
        name: 'Vidhyonix IT Solutions',
        url: 'https://vidhyonix.com/ai-software-development-company',
        logo: 'https://vidhyonix.com/favicon.png',
        email: 'hello@vidhyonix.com',
        telephone: '+91 87702 83188',
      },
      {
        '@type': 'FAQPage',
        mainEntity: usFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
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
      <section className="pt-32 pb-20 md:pt-40 md:pb-24 border-b border-white/10 relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-mono font-semibold">
            <Globe size={14} />
            <span>AI &amp; Software Development Partner for Growing Businesses</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            We Build AI Products, SaaS Platforms and Online Stores
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Vidhyonix is a product engineering team helping US and international businesses ship faster — AI automation, web platforms and eCommerce, built with React, Next.js and Node.js.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="#book-call"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-all"
            >
              <span>Book a Free Intro Call</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/portfolio"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-bold text-base flex items-center justify-center gap-2 transition-all"
            >
              <span>See Our Work</span>
            </Link>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 pt-1">
            Overlap with US working hours · Clear weekly updates · Fixed-scope quote after intro call
          </p>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="py-20 border-b border-white/10 bg-white/[0.02]">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white text-center mb-12">
            What we build
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-brand-dark border border-white/10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-fuchsia/10 text-brand-fuchsia flex items-center justify-center">
                <Bot size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">1. AI applications</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                LLM-powered tools, AI voice interviews (SkillyTalk), proposal/document automation, chatbots with your data.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-dark border border-white/10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-cyan/10 text-brand-cyan flex items-center justify-center">
                <Cpu size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">2. SaaS &amp; web platforms</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Dashboards, admin panels, multi-user products, APIs and integrations (Stripe, PayPal, CRMs).
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-dark border border-white/10 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <ShoppingCart size={24} />
              </div>
              <h3 className="text-xl font-heading font-bold text-white">3. eCommerce</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Custom storefronts and headless commerce that load fast and convert.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF, NOT PROMISES */}
      <section className="py-20 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
              Proof, not promises
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl mx-auto">
              Engineering track record: Web3Auth onboarding flow that cut sign-up time by 25%; 10+ production websites shipped.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'SkillyTalk',
                desc: 'AI voice interview platform with anti-cheat proctoring, scorecards and transcripts, used by hiring teams.',
                img: '/images/work/skillytalk.jpg',
                url: 'https://skillytalk.com',
              },
              {
                name: 'Nirakt (nirakt.com)',
                desc: 'eCommerce + rental platform for studio equipment and IT products.',
                img: '/images/work/nirakt.jpg',
                url: 'https://nirakt.com',
              },
              {
                name: 'Wicker Vibes (wickervibes.com)',
                desc: 'Premium D2C storefront for outdoor furniture.',
                img: '/images/work/wickervibes.jpg',
                url: 'https://wickervibes.com',
              },
            ].map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-cyan/40 overflow-hidden group transition-all"
              >
                <div className="relative aspect-[16/10] w-full bg-slate-900">
                  <Image src={p.img} alt={p.name} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-white">{p.name}</h3>
                    <ExternalLink size={14} className="text-brand-cyan" />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TEAMS WORK WITH US + ENGAGEMENT MODELS */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
              Why teams work with us
            </h2>
            <div className="space-y-3">
              {[
                'Senior React/Next.js/TypeScript engineers — no hand-offs to juniors.',
                'US-hours overlap for calls and reviews; async updates every week.',
                'Fixed-scope quotes before we start. No surprise invoices.',
                'We think like product owners: scope cuts, launch plans, analytics from day one.',
              ].map((b) => (
                <div key={b} className="p-4 rounded-2xl bg-brand-dark border border-white/10 flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-200">{b}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
              Engagement models
            </h2>
            <div className="space-y-3">
              {[
                { t: 'Fixed-price project', d: 'Defined scope, milestone payments.' },
                { t: 'Dedicated developer', d: 'Monthly, full-time on your roadmap.' },
                { t: 'MVP sprint', d: 'Idea to launchable product in 4–6 weeks.' },
              ].map((m) => (
                <div key={m.t} className="p-5 rounded-2xl bg-brand-dark border border-white/10">
                  <h3 className="font-heading font-bold text-white text-base">{m.t}</h3>
                  <p className="text-sm text-slate-300 mt-1">{m.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-3xl space-y-4">
          <h2 className="text-2xl md:text-4xl font-heading font-extrabold text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          {usFaqs.map((f) => (
            <div key={f.q} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA + FORM */}
      <section id="book-call" className="py-20 bg-white/[0.02]">
        <div className="container mx-auto px-4 max-w-3xl space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-heading font-extrabold text-white">
              Have a product to build or a platform to fix?
            </h2>
            <p className="text-sm text-slate-300">
              Free 20-minute call · Written quote in 2 business days · No obligation
            </p>
          </div>
          <QuoteForm defaultInterest="Custom Software or AI" source="international_landing" />

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-mono pt-2">
            <Link href="/portfolio" className="text-brand-cyan hover:underline">→ Portfolio</Link>
            <Link href="/contact" className="text-slate-300 hover:text-brand-cyan">→ Contact Page</Link>
            <Link href="/case-studies/skillytalk-ai" className="text-slate-300 hover:text-brand-cyan">→ SkillyTalk Case Study</Link>
          <Link href="/blog/ai-automation-for-small-business-india-2027" className="text-slate-300 hover:text-brand-cyan">→ AI Automation for Small Business 2027</Link>
          </div>
        </div>
      </section>

      {/* Sticky Book-a-Call Pill */}
      <BookCallStickyButton />

      <Footer />
    </main>
  );
}
