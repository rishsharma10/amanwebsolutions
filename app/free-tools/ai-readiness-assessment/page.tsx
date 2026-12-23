import { Metadata } from 'next';
import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AIReadiness from '@/components/shared/AIReadiness';
import Link from 'next/link';
import { ArrowRight, Brain, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Readiness Assessment — Free Tool | Vidhyonix',
  },
  description:
    'Take our free 5-step AI Readiness Assessment to evaluate your data, processes, systems, team, and risk posture before launching an AI pilot.',
  alternates: {
    canonical: 'https://vidhyonix.com/free-tools/ai-readiness-assessment',
  },
};

const faqs = [
  {
    q: 'What is an AI readiness assessment?',
    a: 'It is a structured evaluation of five areas—data accessibility, process repeatability, API/system integration, team ownership, and budget/risk guardrails—before writing AI code.',
  },
  {
    q: 'How long does the assessment take?',
    a: 'The interactive self-assessment takes under 3 minutes, and a guided scoping review takes one 20-minute call.',
  },
  {
    q: 'What readiness score do we need to start a pilot?',
    a: 'A score of 13+ out of 25 is enough to start fixing your lowest bottleneck and scoping a narrow pilot; 20–25 means you can launch a 2–4 week pilot immediately.',
  },
  {
    q: 'What if our company data is messy?',
    a: 'Start with one narrow workflow (such as FAQ support or first-round candidate screening) and document only the knowledge base that specific workflow requires.',
  },
];

export default function AIReadinessAssessmentPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="relative min-h-screen bg-brand-dark overflow-hidden text-white">
        <Header />

        {/* Hero Section */}
        <section className="relative pt-40 pb-16 border-b border-white/5 overflow-hidden">
          <div className="container mx-auto px-4 max-w-4xl text-center space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-brand-cyan uppercase tracking-wider">
              <Brain size={13} /> Free Diagnostic Tool
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
              AI Readiness Assessment Tool
            </h1>
            <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
              Answer 5 foundational questions about your data cleanliness, technical infrastructure, and operational bottlenecks to receive a tailored readiness score and next steps.
            </p>
            <div className="pt-2">
              <Link
                href="/blog/ai-readiness-assessment-checklist"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-cyan hover:underline"
              >
                <BookOpen size={13} />
                <span>Read the full checklist guide</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Assessment Tool Container */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <AIReadiness />
          </div>
        </section>

        {/* Supporting Context & 5 Readiness Areas */}
        <section className="py-20 bg-white/5 border-t border-white/5">
          <div className="container mx-auto px-4 max-w-4xl space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl font-heading font-bold text-white">
                The 5 Pillars of AI Readiness Evaluation
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Most business AI initiatives fail before the model even matters—not because of LLM accuracy, but because of scattered data, missing API access, or lack of an internal pilot owner. Scoring each pillar from 1 to 5 shows whether you are ready for a 2–4 week pilot (20–25), need one targeted fix first (13–19), or should document workflows before building (under 13).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs md:text-sm">
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2">
                <span className="font-mono text-brand-cyan font-bold block">01. Data Readiness</span>
                <p className="text-slate-400 leading-relaxed">
                  Are your SOPs, help articles, product details, and CRM notes documented and searchable, or locked in people&apos;s heads? Clean, accessible knowledge powers reliable RAG responses.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2">
                <span className="font-mono text-brand-cyan font-bold block">02. Process Repeatability</span>
                <p className="text-slate-400 leading-relaxed">
                  High-volume, rule-based workflows—support triage, lead qualification, voice screening, and invoice checks—deliver fast ROI compared to open-ended creative tasks.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2">
                <span className="font-mono text-brand-cyan font-bold block">03. Systems &amp; API Access</span>
                <p className="text-slate-400 leading-relaxed">
                  Can your CRM, helpdesk, ATS, or billing tools connect via API or webhooks? Clean API access keeps pilot build costs low ($1,500–$5,000) and avoids brittle workarounds.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2">
                <span className="font-mono text-brand-cyan font-bold block">04. Team Ownership &amp; Review</span>
                <p className="text-slate-400 leading-relaxed">
                  A designated internal owner should review AI transcripts weekly and track one clear metric (tickets deflected, speed-to-lead, or recruiter hours saved).
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2 md:col-span-2">
                <span className="font-mono text-brand-cyan font-bold block">05. Budget, Security &amp; Human Escalation</span>
                <p className="text-slate-400 leading-relaxed">
                  Defined pilot scope, least-privilege API permissions, audit logs, zero model training on your private data, and seamless human escalation when confidence is low.
                </p>
              </div>
            </div>

            {/* FAQs */}
            <div className="space-y-4 pt-4">
              <h2 className="text-2xl font-heading font-bold text-white">Frequently Asked Questions</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {faqs.map((f) => (
                  <div
                    key={f.q}
                    className="p-5 rounded-2xl bg-brand-dark/90 border border-white/10 space-y-2"
                  >
                    <h3 className="text-sm font-heading font-bold text-white">{f.q}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-2xl bg-brand-dark/90 border border-brand-cyan/30">
              <div>
                <h3 className="text-base font-heading font-bold text-white">
                  Ready to pick your highest-ROI pilot?
                </h3>
                <p className="text-xs text-slate-400">
                  Read the full checklist guide or book a free 20-minute readiness call.
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/blog/ai-readiness-assessment-checklist"
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white whitespace-nowrap"
                >
                  Read Full Checklist
                </Link>
                <Link
                  href="/book-a-call"
                  className="px-4 py-2.5 rounded-xl bg-brand-cyan text-brand-dark text-xs font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>Book a Call</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
