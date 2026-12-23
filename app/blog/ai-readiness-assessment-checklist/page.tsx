import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Readiness Assessment Checklist: How to Score Your Business | Vidhyonix',
  },
  description:
    'Step-by-step AI readiness checklist covering data, processes, systems, team, and budget. Score your business in 10 minutes and pick your first AI pilot.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/ai-readiness-assessment-checklist',
  },
  openGraph: {
    title: 'AI Readiness Assessment: Is Your Business Ready for AI? Free Checklist | Vidhyonix',
    description:
      'Take this AI readiness check: data, processes, team, budget, and risk. Score your business in 10 minutes and see which AI pilot to run first.',
    url: 'https://vidhyonix.com/blog/ai-readiness-assessment-checklist',
    type: 'article',
    publishedTime: '2026-12-23',
    modifiedTime: '2026-12-23',
  },
};

const faqs = [
  {
    q: 'What is an AI readiness assessment?',
    a: 'A structured check of data, processes, systems, team, and budget before building AI.',
  },
  {
    q: 'How long does it take?',
    a: 'Self-check in 10 minutes; guided assessment in one call.',
  },
  {
    q: 'What score do we need to start?',
    a: '13+ with a clear pilot workflow; 20+ to move fast.',
  },
  {
    q: 'What if our data is messy?',
    a: 'Start with a narrow workflow and document only what it needs.',
  },
];

export default function AiReadinessAssessmentBlogPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'AI Readiness Assessment: Is Your Business Ready for AI?',
        description:
          'Take this AI readiness check: data, processes, team, budget, and risk. Score your business in 10 minutes and see which AI pilot to run first.',
        image: 'https://vidhyonix.com/images/work/skillytalk.jpg',
        datePublished: '2026-12-23',
        dateModified: '2026-12-23',
        author: {
          '@type': 'Person',
          name: 'Rishabh Sharma',
          jobTitle: 'Founder & Lead Architect, Vidhyonix',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          logo: {
            '@type': 'ImageObject',
            url: 'https://vidhyonix.com/favicon.png',
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': 'https://vidhyonix.com/blog/ai-readiness-assessment-checklist',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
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

      {/* Header */}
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
              AI &amp; Automation · Readiness Checklist
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar size={13} /> 23 Dec 2026
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} /> 5 min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            AI Readiness Assessment Checklist: How to Score Your Business
          </h1>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-brand-cyan/20 text-brand-cyan flex items-center justify-center font-bold">
              R
            </div>
            <div>
              <span className="block text-sm font-bold text-white">Rishabh Sharma</span>
              <span className="text-xs text-slate-400">Founder &amp; Lead Architect, Vidhyonix</span>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            Most AI projects fail before the model matters. They fail on data access, unclear ownership, or picking a workflow nobody measures. This checklist guide scores five areas in 10 minutes.{' '}
            <Link
              href="/free-tools/ai-readiness-assessment"
              className="text-brand-cyan font-semibold hover:underline"
            >
              Take the free assessment →
            </Link>
          </p>

          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              The 5 readiness areas
            </h2>
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <h3 className="text-lg font-heading font-bold text-white">1. Data readiness</h3>
                <p className="text-sm text-slate-300">
                  Is the knowledge AI needs documented and accessible? Help centre, SOPs, CRM notes, product data. Score low if answers live only in people&apos;s heads.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <h3 className="text-lg font-heading font-bold text-white">2. Process readiness</h3>
                <p className="text-sm text-slate-300">
                  Is the workflow repetitive, high-volume, and rule-based? Support tickets, screening calls, invoice checks score high. Creative judgement work scores low.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <h3 className="text-lg font-heading font-bold text-white">3. Systems readiness</h3>
                <p className="text-sm text-slate-300">
                  Can tools connect via API? CRM, helpdesk, ATS, billing. No API access means manual workarounds and higher build cost.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <h3 className="text-lg font-heading font-bold text-white">4. Team readiness</h3>
                <p className="text-sm text-slate-300">
                  Is there an owner for the pilot, and will the team review AI output weekly? No owner = no adoption.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                <h3 className="text-lg font-heading font-bold text-white">5. Budget and risk readiness</h3>
                <p className="text-sm text-slate-300">
                  Pilot budget ($1,500-$5,000), success metric defined, human escalation planned, privacy/compliance reviewed.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Score yourself (1-5 each)
            </h2>
            <ul className="space-y-3 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <li>
                <strong className="text-brand-cyan">20-25:</strong> Ready. Pick one workflow and pilot in 2-4 weeks.
              </li>
              <li>
                <strong className="text-white">13-19:</strong> Nearly ready. Fix the lowest area first (usually data or ownership).
              </li>
              <li>
                <strong className="text-slate-200">Under 13:</strong> Prepare first. Document processes and connect systems before building.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Which pilot to run first
            </h2>
            <p>
              Choose the workflow with highest volume × clearest metric: support deflection, lead response time, screening hours, or invoice processing time. One workflow, one number, 30 days.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Common readiness mistakes
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Starting with a company-wide AI platform instead of one workflow</li>
              <li>No baseline metric, so ROI can never be proven</li>
              <li>Giving AI broad system access without guardrails or audit logs</li>
              <li>Skipping human escalation design</li>
            </ul>
          </section>

          {/* CTA Box */}
          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Get your readiness check done free
            </h2>
            <p className="text-sm text-slate-300">
              Book a call and we will score your five areas, pick the first pilot, and give a fixed estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/book-a-call"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Book Free Readiness Call</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/free-tools"
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>Explore Free Tools</span>
              </Link>
            </div>
            <p className="text-xs text-slate-400">
              Explore:{' '}
              <Link href="/services/ai-development" className="text-brand-cyan hover:underline">
                AI Development Services
              </Link>{' '}
              ·{' '}
              <Link href="/ai-software-development-company" className="text-brand-cyan hover:underline">
                AI &amp; Software Development Partner
              </Link>{' '}
              ·{' '}
              <Link href="/blog/ai-agents-for-business-cost-use-cases-roi" className="text-brand-cyan hover:underline">
                AI Agents for Business: Costs, Use Cases &amp; ROI
              </Link>
            </p>
          </section>

          {/* FAQ */}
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
