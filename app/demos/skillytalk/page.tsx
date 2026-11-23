import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ExternalLink, Bot, Mic, ShieldCheck, CheckCircle2,
  ArrowRight, Cpu, BarChart3, Users, Clock, Terminal
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'SkillyTalk AI Demo | Autonomous Voice Interview & Talent Screening Platform',
  description: 'Test the live demo of SkillyTalk AI (skillytalk.com). Sub-second voice latency (<650ms), conversational talent evaluation, proctoring, and instant merit scorecards for enterprise hiring.',
  keywords: [
    'skillytalk demo',
    'ai interview platform demo',
    'voice ai screening demo',
    'automated candidate evaluation',
    'skillytalk.com',
    'ai hiring demo'
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/demos/skillytalk',
  },
  openGraph: {
    title: 'SkillyTalk AI Live Demo | Voice Interview Intelligence',
    description: 'Autonomous voice interviews for bias-free hiring. Test live at skillytalk.com.',
    url: 'https://vidhyonix.com/demos/skillytalk',
    type: 'website'
  }
};

export default function SkillyTalkDemoPage() {
  const skillySchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    'name': 'SkillyTalk AI Interview Platform',
    'applicationCategory': 'BusinessApplication, AIApplication',
    'operatingSystem': 'Web Browser, Cloud',
    'url': 'https://skillytalk.com',
    'description': 'Autonomous conversational voice AI interview and talent evaluation engine.',
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': '4.9',
      'reviewCount': '42'
    },
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
      'availability': 'https://schema.org/OnlineOnly'
    }
  };

  return (
    <main className="relative min-h-screen bg-brand-dark overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(skillySchema) }}
      />
      <Header />

      {/* Hero */}
      <section className="relative pt-36 md:pt-44 pb-20 border-b border-white/10">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-fuchsia/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          {/* Official SkillyTalk Logo */}
          <div className="flex justify-center mb-6">
            <div className="relative w-28 h-28 md:w-36 md:h-36 drop-shadow-[0_0_35px_rgba(217,70,239,0.7)]">
              <Image
                src="/assets/skillytalk-logo.png"
                alt="SkillyTalk Official Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-fuchsia/10 border border-brand-fuchsia/30 text-brand-fuchsia text-xs md:text-sm font-mono uppercase tracking-wider mb-5">
            <Bot size={14} />
            <span>Interactive Demo · skillytalk.com</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            Autonomous Voice AI That Evaluates Talent with{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-fuchsia bg-clip-text text-transparent">
              Zero Bias.
            </span>
          </h1>

          <p className="text-base md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
            Stop spending 500+ hours on initial candidate screening phone screens. SkillyTalk conducts high-fidelity voice interviews, tests live problem-solving, and delivers an objective merit scorecard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://skillytalk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark rounded-xl font-heading font-bold text-base hover:bg-brand-cyan transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-fuchsia/20"
            >
              <span>Launch Live SkillyTalk Demo ↗</span>
              <ExternalLink size={18} />
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/20 bg-white/5 text-white font-heading font-bold text-base hover:bg-white/10 transition-all text-center"
            >
              Book Enterprise Architecture Walkthrough
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-cyan/10 text-brand-cyan flex items-center justify-center">
                <Mic size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">&lt; 650ms Voice Latency</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Powered by cutting-edge neural speech models and WebRTC pipelines. Candidates experience smooth, interruption-friendly voice conversation without frustrating delay.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-fuchsia/10 text-brand-fuchsia flex items-center justify-center">
                <Terminal size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Live Code &amp; Logic Testing</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                In addition to voice discussions, the candidate can write and execute code in an integrated sandbox while the AI asks contextual follow-up questions.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-violet/10 text-brand-violet flex items-center justify-center">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Instant Talent Scorecard</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Recruiters receive a multi-dimensional PDF report with transcript analysis, verified competency ratings, problem-solving depth, and proctoring logs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recruiter Benefits */}
      <section className="py-20 border-t border-white/10 bg-white/[0.02] relative z-10">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
              Why Talent Teams Love SkillyTalk
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              Transforming hours of repetitive interviews into instant high-conviction shortlists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-brand-cyan font-bold">
                <Clock size={18} />
                <span>80% Screening Time Saved</span>
              </div>
              <p className="text-xs text-slate-400">
                Screen 500 applicants in parallel across global timezones within 24 hours instead of waiting weeks for calendar availability.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-brand-fuchsia font-bold">
                <ShieldCheck size={18} />
                <span>Zero Unconscious Bias</span>
              </div>
              <p className="text-xs text-slate-400">
                Every applicant receives identical objective rubrics based purely on technical merit and capability, avoiding pedigree bias.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Users size={18} />
                <span>Superior Candidate Experience</span>
              </div>
              <p className="text-xs text-slate-400">
                Candidates interview on their own schedule without pressure, receiving prompt professional interaction and transparent updates.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-black/40 border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Cpu size={18} />
                <span>Enterprise ATS Integrations</span>
              </div>
              <p className="text-xs text-slate-400">
                Bi-directional sync with Greenhouse, Lever, Workday, and custom HR tech stacks via secure REST and webhook APIs.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <a
              href="https://skillytalk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-fuchsia hover:bg-fuchsia-600 text-white rounded-xl font-heading font-bold text-base transition-all shadow-lg shadow-brand-fuchsia/20"
            >
              <span>Test Candidate Voice Session on skillytalk.com</span>
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-brand-fuchsia/30 backdrop-blur-xl space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-fuchsia font-bold">
              Custom Voice AI Architecture
            </span>
            <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white">
              Deploy Custom Conversational AI Agents For Your Firm
            </h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              We architect custom voice AI agents for hiring, sales SDR telephony, customer onboarding, and technical qualification trained on your proprietary evaluation criteria.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark rounded-full font-heading font-bold text-base hover:bg-brand-cyan transition-all shadow-lg"
              >
                Request Custom Voice Agent Demo
              </Link>
              <Link
                href="/product"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-heading font-semibold text-base hover:bg-white/10 transition-all"
              >
                View SkillyTalk Product Overview
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
