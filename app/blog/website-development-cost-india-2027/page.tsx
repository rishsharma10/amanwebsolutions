import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Website Development Cost in India 2027 — Honest Guide',
  description: 'What does website development cost in India in 2027? Cost by website type, what drives the price, yearly running costs, and how to get an exact written quote.',
  alternates: { canonical: 'https://vidhyonix.com/blog/website-development-cost-india-2027' },
  openGraph: {
    title: 'Website Development Cost in India 2027 — Honest Guide | Vidhyonix',
    description: 'What does website development cost in India in 2027? Cost by website type, what drives the price, yearly running costs, and how to get an exact written quote.',
    url: 'https://vidhyonix.com/blog/website-development-cost-india-2027',
    type: 'article',
    publishedTime: '2027-01-01',
    modifiedTime: '2027-01-01',
    images: [{ url: '/images/work/wickervibes.jpg', width: 1200, height: 630, alt: 'Website Development Cost in India 2027 — Honest Guide' }],
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20read%20your%202027%20guide%20and%20want%20a%20free%20quote%20for%20my%20business.';

const faqs = [
  { q: 'What is the cheapest way to get a business website in India?', a: 'A basic 5-page mobile-first website with WhatsApp, Google Maps and a contact form. Share your requirements on our get-quote page for a free exact price.' },
  { q: 'Do I pay monthly for a website?', a: 'No. You pay once for building, plus domain and hosting yearly at actuals. Optional care plans exist but should never be forced.' },
  { q: 'How long does a website take in 2027?', a: 'Starter websites typically take 5–7 days and online stores 7–14 days once your logo, photos and product details are ready.' },
  { q: 'Will my website show on Google?', a: 'With proper SEO basics, service pages and a Google Business Profile, local businesses can rank for service + city searches. No honest agency guarantees a #1 rank.' }
];

export default function WebsiteDevelopmentCostIndia2027Page() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Website Development Cost in India in 2027 — What You Actually Pay For',
        description: 'What does website development cost in India in 2027? Cost by website type, what drives the price, yearly running costs, and how to get an exact written quote.',
        image: 'https://vidhyonix.com/images/work/wickervibes.jpg',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        author: { '@type': 'Person', name: 'Rishabh Sharma', jobTitle: 'Founder & Lead Architect, Vidhyonix' },
        publisher: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          logo: { '@type': 'ImageObject', url: 'https://vidhyonix.com/favicon.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://vidhyonix.com/blog/website-development-cost-india-2027' },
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
            <span className="flex items-center gap-1"><Clock size={13} /> 7 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">Website Development Cost in India in 2027 — What You Actually Pay For</h1>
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
          <p>Ask five agencies in India for a website quote and you will hear five very different numbers. That does not always mean someone is cheating — a 5-page business website, an online store with payments, and a custom web application are three different products with three different price tags.</p>
          <p>This guide explains what website development actually costs in India in 2027, what you get at each level, and the questions that separate an honest quote from a cheap template with charges hidden for later.</p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Quick answer: cost by website type</h2>
            <p>Basic business website (around 5 pages, WhatsApp button, Google Maps, contact form): the most affordable level, suited to local services, clinics, salons and consultants.</p>
            <p>Growth business website (a page per service, enquiry/booking forms, Google Business Profile and local SEO setup): costs more because each service page is written and optimised to rank on Google.</p>
            <p>Online store (product catalogue, cart, UPI/card payments): priced by product count and features like coupons, shipping rules and abandoned-cart reminders.</p>
            <p>Custom web application or SaaS: scoped after a discovery call, because cost depends on user roles, integrations and data complexity, not page count.</p>
            <p>At Vidhyonix every project gets a free, exact written quote within 24 hours based on your pages, products and features — see our Mohali-specific breakdown in the website cost in Mohali guide if you are in Tricity.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">What actually drives the price</h2>
            <p>Pages and products: more pages means more design, writing and testing. The same is true for 30 products versus 300.</p>
            <p>Features: WhatsApp and click-to-call should be standard. Booking systems, online payments, multi-language pages and AI chat assistants add real work and real value.</p>
            <p>Design quality: a copied template is cheap and looks it. A design matched to your brand, photos and customers converts better and takes more effort.</p>
            <p>Content readiness: if your logo, photos and text are ready, cost and timeline both stay low. Content writing and photography are separate services — ask whether they are included.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Yearly running costs nobody mentions</h2>
            <p>Domain and hosting are extra at actuals, usually around ₹1,500–₹4,000 per year combined for a small business site. Always keep both in your own name.</p>
            <p>Payment gateways charge roughly 2% per transaction on online stores. That is normal across India, but it should be in your quote conversation, not a surprise later.</p>
            <p>Maintenance should be optional. Training so you can edit text, photos and products yourself is worth more than a forced annual contract.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">How to compare quotes fairly</h2>
            <p>Ask every agency the same five questions: Who owns the domain and code? What exactly is included, page by page? Is Google Business Profile setup included? What do changes cost after launch? Can I see live client websites, not mockups?</p>
            <p>A quote far below everyone else usually means a template with no support, or charges that appear after you have paid the advance. The cheapest website is rarely the one that brings customers.</p>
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
            <p className="text-xs text-slate-400">Also read: <Link href="/get-quote" className="text-brand-cyan hover:underline">Get a free exact quote</Link> · <Link href="/website-development-mohali" className="text-brand-cyan hover:underline">Website development in Mohali</Link> · <Link href="/blog/website-cost-in-mohali" className="text-brand-cyan hover:underline">Website cost in Mohali guide</Link> · <Link href="/demos" className="text-brand-cyan hover:underline">See live demos</Link></p>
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
