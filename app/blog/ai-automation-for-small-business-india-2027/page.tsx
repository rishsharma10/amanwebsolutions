import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Automation for Small Businesses in India 2027',
  description: 'Practical AI automation for Indian small businesses in 2027: WhatsApp replies, enquiry follow-ups, appointment reminders and review requests that save owner time.',
  alternates: { canonical: 'https://vidhyonix.com/blog/ai-automation-for-small-business-india-2027' },
  openGraph: {
    title: 'AI Automation for Small Businesses in India 2027 | Vidhyonix',
    description: 'Practical AI automation for Indian small businesses in 2027: WhatsApp replies, enquiry follow-ups, appointment reminders and review requests that save owner time.',
    url: 'https://vidhyonix.com/blog/ai-automation-for-small-business-india-2027',
    type: 'article',
    publishedTime: '2027-01-01',
    modifiedTime: '2027-01-01',
    images: [{ url: '/images/work/skillytalk.jpg', width: 1200, height: 630, alt: 'AI Automation for Small Businesses in India 2027' }],
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20read%20your%202027%20guide%20and%20want%20a%20free%20quote%20for%20my%20business.';

const faqs = [
  { q: 'Is AI automation expensive for a small business?', a: 'A single workflow like WhatsApp enquiry handling is a small project, not a platform purchase. We scope one use case first and quote it exactly.' },
  { q: 'Will customers dislike talking to AI?', a: 'Customers dislike waiting and repeating themselves. A fast, accurate assistant that hands over to you when needed is usually welcomed.' },
  { q: 'Do I need a website first?', a: 'A website helps because it captures Google enquiries 24x7, but WhatsApp automation can start on its own.' },
  { q: 'What should I automate first?', a: 'The task you repeat most: usually first replies, follow-ups or appointment reminders.' }
];

export default function AiAutomationForSmallBusinessIndia2027Page() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'AI Automation for Small Businesses in India in 2027 — Where to Start',
        description: 'Practical AI automation for Indian small businesses in 2027: WhatsApp replies, enquiry follow-ups, appointment reminders and review requests that save owner time.',
        image: 'https://vidhyonix.com/images/work/skillytalk.jpg',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        author: { '@type': 'Person', name: 'Rishabh Sharma', jobTitle: 'Founder & Lead Architect, Vidhyonix' },
        publisher: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          logo: { '@type': 'ImageObject', url: 'https://vidhyonix.com/favicon.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://vidhyonix.com/blog/ai-automation-for-small-business-india-2027' },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }} />
      <Header />
      <section className="relative pt-36 pb-12 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-brand-cyan mb-6 transition-colors">
            <ArrowLeft size={13} /> Back to Blog
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-4 text-xs font-mono text-slate-400">
            <span className="text-brand-cyan uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-md border border-brand-cyan/20">AI & Automation · 2027 Guide</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> 1 Jan 2027</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 6 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">AI Automation for Small Businesses in India in 2027 — Where to Start</h1>
          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-full bg-brand-cyan/20 text-brand-cyan flex items-center justify-center font-bold">R</div>
            <div>
              <span className="block text-sm font-bold text-white">Rishabh Sharma</span>
              <span className="text-xs text-slate-400">Founder &amp; Lead Architect, Vidhyonix</span>
            </div>
          </div>
        </div>
      </section>

      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>For a small business owner, the scarcest resource is not money — it is attention. Enquiries arrive on WhatsApp at 10 pm, follow-ups get forgotten during a busy day, and appointment no-shows quietly eat the week.</p>
          <p>AI automation in 2027 is useful exactly there: small, reliable systems that reply fast, follow up on time, and hand over to you the moment a human is needed. This guide shows where to start without overbuying.</p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Start with the enquiry you already get</h2>
            <p>The highest-return automation for most local businesses is instant first response: an AI assistant on your website and WhatsApp that answers price, timing and location questions, collects name and requirement, and alerts you with a summary.</p>
            <p>Customers who get a useful reply in one minute rarely message your competitor. Customers who wait till morning often do.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Follow-ups that never forget</h2>
            <p>Automatic follow-up messages for unanswered quotes, abandoned carts and pending appointments recover sales you already earned but did not close.</p>
            <p>Keep the tone helpful and human, with a clear opt-out. Automation that feels like spam damages the brand it was meant to grow.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Appointments and reminders</h2>
            <p>Clinics, salons and coaching institutes lose real money to no-shows. Booking confirmations and gentle WhatsApp reminders, plus easy rescheduling, fix most of it without extra staff.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Reviews and repeat business</h2>
            <p>A polite automatic review request after a completed order or visit steadily builds the Google rating that brings the next customer.</p>
            <p>The same system can send festival offers and restock reminders to past customers — your cheapest source of repeat revenue.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">What to avoid</h2>
            <p>Do not automate complaints, refunds or anything emotional. AI should handle repetition; you should handle relationships.</p>
            <p>Start with one workflow, measure the time saved for two weeks, then expand. Buying a big AI platform before proving one use case is how budgets die.</p>
          </section>

          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">Want this done for your business?</h2>
            <p className="text-sm sm:text-base text-slate-300">
              Vidhyonix builds websites, online stores and AI automation for businesses in Mohali,
              Chandigarh and across India. Tell us what you need and we will send a free, exact
              written quote within 24 hours — no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/get-quote" className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2">
                <span>Get a Free Quote</span>
                <ArrowRight size={16} />
              </Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-heading font-bold text-sm flex items-center justify-center gap-2">
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <p className="text-xs text-slate-400">Also read: <Link href="/ai-software-development-company" className="text-brand-cyan hover:underline">AI software development</Link> · <Link href="/blog/ai-agents-for-business-cost-use-cases-roi" className="text-brand-cyan hover:underline">AI agents cost & ROI guide</Link> · <Link href="/get-quote" className="text-brand-cyan hover:underline">Get a free quote</Link> · <Link href="/demos" className="text-brand-cyan hover:underline">See live demos</Link></p>
          </section>

          <section className="space-y-4 pt-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">FAQs</h2>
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
