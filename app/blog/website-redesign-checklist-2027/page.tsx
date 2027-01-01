import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Website Redesign Checklist 2027 — Before You Rebuild',
  description: 'A practical 2027 website redesign checklist: speed, mobile experience, Google rankings to protect, content, trust signals and conversion fixes before you rebuild.',
  alternates: { canonical: 'https://vidhyonix.com/blog/website-redesign-checklist-2027' },
  openGraph: {
    title: 'Website Redesign Checklist 2027 — Before You Rebuild | Vidhyonix',
    description: 'A practical 2027 website redesign checklist: speed, mobile experience, Google rankings to protect, content, trust signals and conversion fixes before you rebuild.',
    url: 'https://vidhyonix.com/blog/website-redesign-checklist-2027',
    type: 'article',
    publishedTime: '2027-01-01',
    modifiedTime: '2027-01-01',
    images: [{ url: '/images/work/madamjan.jpg', width: 1200, height: 630, alt: 'Website Redesign Checklist 2027 — Before You Rebuild' }],
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20read%20your%202027%20guide%20and%20want%20a%20free%20quote%20for%20my%20business.';

const faqs = [
  { q: 'How often should a business redesign its website?', a: 'Every 3–4 years, or sooner if it is slow, not mobile-friendly, or enquiries have dropped. Small yearly updates keep it fresh in between.' },
  { q: 'Will a redesign hurt my Google ranking?', a: 'It can if URLs change without redirects. A careful redesign keeps ranked pages and usually improves visibility with better speed and structure.' },
  { q: 'Redesign or build new?', a: 'If the platform is outdated or you do not own your domain/code, a fresh build in your name is usually cleaner and safer.' },
  { q: 'What does a redesign cost?', a: 'It depends on pages and features, like a new website. A free audit and exact quote will tell you before you commit.' }
];

export default function WebsiteRedesignChecklist2027Page() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Website Redesign Checklist for 2027 — Fix What Loses Customers',
        description: 'A practical 2027 website redesign checklist: speed, mobile experience, Google rankings to protect, content, trust signals and conversion fixes before you rebuild.',
        image: 'https://vidhyonix.com/images/work/madamjan.jpg',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        author: { '@type': 'Person', name: 'Rishabh Sharma', jobTitle: 'Founder & Lead Architect, Vidhyonix' },
        publisher: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          logo: { '@type': 'ImageObject', url: 'https://vidhyonix.com/favicon.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://vidhyonix.com/blog/website-redesign-checklist-2027' },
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
            <span className="text-brand-cyan uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-md border border-brand-cyan/20">Software Engineering · 2027 Guide</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> 1 Jan 2027</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 6 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">Website Redesign Checklist for 2027 — Fix What Loses Customers</h1>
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
          <p>A redesign is not about looking modern. It is about fixing the specific reasons visitors leave without calling, messaging or buying. Businesses that redesign for looks alone often end up with a prettier website and the same enquiry count.</p>
          <p>Run through this checklist before you rebuild. Half of these fixes are quick; the rest tell you exactly what your new website must include.</p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">1. Mobile first, honestly</h2>
            <p>Open your website on a mid-range Android phone on mobile data — that is how most Indian customers see it. If text is tiny, buttons are hard to tap, or the WhatsApp button is buried, that is your redesign brief.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">2. Speed is a feature</h2>
            <p>Slow pages lose impatient visitors and Google visibility. Heavy images, old plugins and cheap shared hosting are the usual culprits. A modern rebuild should load in a couple of seconds on mobile data.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">3. Protect your Google rankings</h2>
            <p>List your current pages that get traffic before redesigning. Keep those URLs, or redirect them properly. Losing ranked pages in a redesign is the most expensive mistake businesses make.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">4. One clear action per page</h2>
            <p>Every page should make one next step obvious: call, WhatsApp, book, or buy. If a visitor has to hunt for how to contact you, they will contact the next business instead.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">5. Trust and freshness</h2>
            <p>Real photos, current prices or price guidance, recent reviews, and updated timings. A website that still shows last year&#x27;s offers quietly tells customers the business may be closed.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">6. Measure before and after</h2>
            <p>Note your current enquiries per month before the redesign, then compare after 60–90 days. Without a baseline, nobody can honestly say whether the redesign worked.</p>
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
            <p className="text-xs text-slate-400">Also read: <Link href="/get-quote" className="text-brand-cyan hover:underline">Get a free audit & quote</Link> · <Link href="/website-development-mohali" className="text-brand-cyan hover:underline">Website development in Mohali</Link> · <Link href="/blog/best-website-development-company-in-mohali" className="text-brand-cyan hover:underline">How to choose a website company</Link> · <Link href="/portfolio" className="text-brand-cyan hover:underline">See our work</Link></p>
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
