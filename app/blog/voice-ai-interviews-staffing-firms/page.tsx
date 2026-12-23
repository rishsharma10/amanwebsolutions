import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Voice AI Interviews for Staffing Firms: Faster Screening, Better Shortlists | SkillyTalk',
  description:
    'How staffing firms use voice AI interviews to screen candidates 24/7, get scorecards and transcripts, reduce no-shows, and shortlist faster without adding recruiters.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/voice-ai-interviews-staffing-firms',
  },
  openGraph: {
    title: 'Voice AI Interviews for Staffing Firms: Faster Screening, Better Shortlists | SkillyTalk',
    description:
      'How staffing firms use voice AI interviews to screen candidates 24/7, get scorecards and transcripts, reduce no-shows, and shortlist faster without adding recruiters.',
    url: 'https://vidhyonix.com/blog/voice-ai-interviews-staffing-firms',
    type: 'article',
    publishedTime: '2026-12-23',
    modifiedTime: '2026-12-23',
  },
};

const faqs = [
  {
    q: 'Do candidates need to install anything?',
    a: 'No, browser link only.',
  },
  {
    q: 'Can recruiters customise questions?',
    a: 'Yes, per role.',
  },
  {
    q: 'Does AI reject candidates?',
    a: 'No. Recruiters decide; AI screens and scores.',
  },
  {
    q: 'How fast are results?',
    a: 'Scorecard and transcript within minutes of completion.',
  },
  {
    q: 'Can we pilot free?',
    a: 'Yes, one live role pilot.',
  },
];

export default function VoiceAiInterviewsStaffingFirmsPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Voice AI Interviews for Staffing Firms: Cut First-Round Screening Without Cutting Quality',
        description:
          'How staffing firms use voice AI interviews to screen candidates 24/7, get scorecards and transcripts, reduce no-shows, and shortlist faster without adding recruiters.',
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
          '@id': 'https://vidhyonix.com/blog/voice-ai-interviews-staffing-firms',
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
              SkillyTalk · Voice AI &amp; Staffing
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
            Voice AI Interviews for Staffing Firms: Cut First-Round Screening Without Cutting Quality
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
            Every staffing firm knows the bottleneck: hundreds of applicants, a handful of recruiters, and first-round screening calls that eat the week. Most candidates are not a fit, but someone still has to call each one to find out.
          </p>
          <p>
            Voice AI interviews change that equation. Candidates complete a structured voice interview from a browser link, at any hour. Recruiters receive scorecards, transcripts, and recordings, then spend their time only on candidates worth a real conversation.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              How it works
            </h2>
            <ol className="list-decimal pl-5 space-y-2.5 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <li>Recruiter creates a role and interview questions (or uses a template).</li>
              <li>Candidates receive a link; no app download, works in the browser.</li>
              <li>AI asks questions and follow-ups in a natural voice conversation.</li>
              <li>Anti-cheat proctoring checks webcam, microphone, and tab-switching.</li>
              <li>Recruiter gets a merit scorecard, transcript, and red flags in minutes.</li>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Where staffing firms see ROI first
            </h2>
            <ul className="space-y-3 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <li>
                <strong className="text-white">Volume roles:</strong> warehouse, support, sales, frontline, and bulk hiring drives.
              </li>
              <li>
                <strong className="text-white">Speed to shortlist:</strong> same-day screening instead of multi-day phone tag.
              </li>
              <li>
                <strong className="text-white">No-show reduction:</strong> candidates interview when free, not when a recruiter calls.
              </li>
              <li>
                <strong className="text-white">Consistency:</strong> every candidate gets the same structured questions; scoring is comparable.
              </li>
              <li>
                <strong className="text-white">Recruiter leverage:</strong> one recruiter reviews 5x more screened candidates per day.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Quality and fairness guardrails
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Structured questions tied to the role, not open-ended AI judgement.</li>
              <li>Human makes every shortlist and hiring decision; AI only screens and summarises.</li>
              <li>Transcripts and recordings available for audit.</li>
              <li>Consent and recording notices shown to candidates before starting.</li>
              <li>Bias checks: review score distributions by role and adjust questions.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              What to pilot first
            </h2>
            <p>
              Pick one live high-volume role. Run AI screening for two weeks alongside your current process. Compare: time-to-shortlist, recruiter hours per shortlist, candidate completion rate, and client acceptance rate. If the numbers do not improve, do not roll out further.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Cost logic
            </h2>
            <p>
              Compare cost per screened candidate, not software price. If a recruiter spends 15 minutes per screening call and only 1 in 5 candidates is shortlist-worthy, most screening spend is waste. Voice AI turns that fixed cost into a per-interview cost.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              SkillyTalk
            </h2>
            <p>
              SkillyTalk is an AI voice interview platform built for hiring teams and staffing firms: sub-second voice latency, anti-cheat proctoring, merit scorecards, and transcripts, all browser-based. Start with a free pilot for one live role and a 10-minute demo.
            </p>
          </section>

          {/* CTA Box */}
          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              Book a 10-minute demo and start a free pilot for one live role
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://skillytalk.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Start Free Pilot on SkillyTalk</span>
                <ExternalLink size={16} />
              </a>
              <Link
                href="/demos/skillytalk"
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>Try SkillyTalk Demo</span>
                <ArrowRight size={16} />
              </Link>
            </div>
            <p className="text-xs text-slate-400">
              Explore:{' '}
              <a
                href="https://skillytalk.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan hover:underline"
              >
                skillytalk.com
              </a>{' '}
              ·{' '}
              <Link href="/demos/skillytalk" className="text-brand-cyan hover:underline">
                SkillyTalk Interactive Demo
              </Link>{' '}
              ·{' '}
              <Link href="/industries/recruitment" className="text-brand-cyan hover:underline">
                Recruitment &amp; Staffing Solutions
              </Link>{' '}
              ·{' '}
              <Link href="/book-a-call" className="text-brand-cyan hover:underline">
                Book a Call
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
