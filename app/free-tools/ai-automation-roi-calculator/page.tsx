import { Metadata } from 'next';
import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ROICalculator from '@/components/shared/ROICalculator';
import { Calculator, ArrowRight, BookOpen } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: {
    absolute: 'AI Automation ROI Calculator — Free Tool | Vidhyonix',
  },
  description:
    'Calculate your projected operational cost savings, ticket deflection rates, and recovered manual hours with our free interactive AI automation ROI calculator.',
  alternates: {
    canonical: 'https://vidhyonix.com/free-tools/ai-automation-roi-calculator',
  },
};

const faqs = [
  {
    q: 'How accurate is an AI automation ROI calculator?',
    a: 'It provides a directional estimate based on your current hours, loaded hourly cost, and a conservative 30–50% automation rate. Validate the exact numbers with a 2–4 week single-workflow pilot.',
  },
  {
    q: 'What automation percentage should I assume?',
    a: 'Start conservatively at 30–50% for repetitive, document-based workflows like tier-1 support, lead qualification, or invoice checks. Treat anything above 60% as upside.',
  },
  {
    q: 'What does an AI automation pilot cost to build?',
    a: 'Focused single-workflow pilots typically cost $1,500–$5,000 to build, while production agents integrated with your CRM, helpdesk, or ATS run $5,000–$15,000.',
  },
  {
    q: 'How quickly does AI automation pay back?',
    a: 'High-volume repetitive workflows in customer support, recruiting screening, and sales follow-up often pay back within 1–3 months.',
  },
];

export default function AIAutomationROIPage() {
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
              <Calculator size={13} /> Interactive Financial Model
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
              AI Automation ROI Calculator
            </h1>
            <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
              Model real-world cost recoveries across customer support ticket deflection, internal administrative hours, and operational headcount avoidance.
            </p>
            <div className="pt-2">
              <Link
                href="/blog/ai-automation-roi-calculator"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-brand-cyan hover:underline"
              >
                <BookOpen size={13} />
                <span>Read the full guide (Formula + Examples)</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Calculator Container */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <ROICalculator />
          </div>
        </section>

        {/* Supporting Explanation (Formula, Inputs, Worked Example) */}
        <section className="py-20 bg-white/5 border-t border-white/5">
          <div className="container mx-auto px-4 max-w-4xl space-y-10">
            <div className="space-y-4">
              <h2 className="text-2xl font-heading font-bold text-white">
                How to Calculate AI Automation ROI (Formula &amp; Example)
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Before investing in AI workflows, estimate savings using three inputs: monthly hours spent on a repetitive task, your loaded hourly cost, and the percentage AI can reliably automate. The standard formula is:
              </p>
              <div className="p-5 rounded-2xl bg-brand-dark/90 border border-brand-cyan/30 space-y-1.5 text-sm">
                <p className="font-semibold text-white">
                  Monthly savings = (Hours per month × Loaded hourly cost × Automation %) − AI running cost
                </p>
                <p className="font-semibold text-brand-cyan">
                  Payback period = Pilot build cost ÷ Monthly savings
                </p>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong>Worked example:</strong> If a support team spends 120 hours per month on repetitive tickets at $25/hour loaded cost and AI handles 50% reliably, gross monthly savings equal $1,500. With a $3,000 pilot build and $150/month API cost ($1,350 net monthly savings), the automation pays back in roughly 2.2 months. Always start with a conservative 30–50% automation assumption and account for human review and monitoring.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300">
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2">
                <h3 className="font-bold text-white text-sm">1. Customer Support Deflection</h3>
                <p className="leading-relaxed text-slate-400">
                  Calculates tier-1 support ticket resolution using a benchmark autonomous deflection rate, multiplied by your average cost per resolution.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2">
                <h3 className="font-bold text-white text-sm">2. Workflow Hours Recovered</h3>
                <p className="leading-relaxed text-slate-400">
                  Measures repetitive manual processes (invoice entry, CRM updates, email triage) to estimate recovered team capacity every month.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-brand-dark/90 border border-white/5 space-y-2">
                <h3 className="font-bold text-white text-sm">3. Headcount Avoidance</h3>
                <p className="leading-relaxed text-slate-400">
                  Projects savings from scaling order, support, or recruiting volume without linearly adding operational headcount.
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
                  Want a fixed pilot quote for your top workflow?
                </h3>
                <p className="text-xs text-slate-400">
                  Read our full ROI guide or book a 20-minute scoping call.
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  href="/blog/ai-automation-roi-calculator"
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-white whitespace-nowrap"
                >
                  Read Full Guide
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
