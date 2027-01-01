import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Online Store Launch Checklist India 2027',
  description: 'A practical 2027 checklist for launching an online store in India: products, payments, shipping, WhatsApp ordering, Google visibility and trust signals.',
  alternates: { canonical: 'https://vidhyonix.com/blog/online-store-launch-checklist-india-2027' },
  openGraph: {
    title: 'Online Store Launch Checklist India 2027 | Vidhyonix',
    description: 'A practical 2027 checklist for launching an online store in India: products, payments, shipping, WhatsApp ordering, Google visibility and trust signals.',
    url: 'https://vidhyonix.com/blog/online-store-launch-checklist-india-2027',
    type: 'article',
    publishedTime: '2027-01-01',
    modifiedTime: '2027-01-01',
    images: [{ url: '/images/work/nirakt.jpg', width: 1200, height: 630, alt: 'Online Store Launch Checklist India 2027' }],
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20read%20your%202027%20guide%20and%20want%20a%20free%20quote%20for%20my%20business.';

const faqs = [
  { q: 'How many products do I need to launch?', a: 'Start with your 20–30 best sellers, presented well. You can add the full catalogue after the first orders come in.' },
  { q: 'Should I offer Cash on Delivery?', a: 'If your category and city expect it, yes — COD still converts many first-time buyers in India. Price delivery clearly either way.' },
  { q: 'Marketplace or my own store?', a: 'Marketplaces bring traffic but take commission and own the customer. Your own store keeps margin and customer data; many brands run both.' },
  { q: 'What does an online store cost?', a: 'It depends on product count and features. Our ecommerce website cost guide explains the ranges, and a free exact quote takes 24 hours.' }
];

export default function OnlineStoreLaunchChecklistIndia2027Page() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Launching an Online Store in India in 2027 — The Complete Checklist',
        description: 'A practical 2027 checklist for launching an online store in India: products, payments, shipping, WhatsApp ordering, Google visibility and trust signals.',
        image: 'https://vidhyonix.com/images/work/nirakt.jpg',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        author: { '@type': 'Person', name: 'Rishabh Sharma', jobTitle: 'Founder & Lead Architect, Vidhyonix' },
        publisher: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          logo: { '@type': 'ImageObject', url: 'https://vidhyonix.com/favicon.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://vidhyonix.com/blog/online-store-launch-checklist-india-2027' },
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
            <span className="text-brand-cyan uppercase bg-brand-cyan/10 px-2.5 py-1 rounded-md border border-brand-cyan/20">Ecommerce Technology · 2027 Guide</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> 1 Jan 2027</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock size={13} /> 6 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">Launching an Online Store in India in 2027 — The Complete Checklist</h1>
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
          <p>Most online stores do not fail because of technology. They fail because the launch was rushed: blurry product photos, no clear delivery policy, payment options customers do not trust, and no way for Google to find the store.</p>
          <p>Use this checklist before you spend on ads. It is the same order we follow when building stores for Indian brands, from furniture and fashion to skincare.</p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">1. Products that are ready to sell</h2>
            <p>Every product needs clear photos on a clean background, price, sizes/variants, and a short description that answers the questions customers ask on WhatsApp today.</p>
            <p>Start with your best sellers. A store with 30 well-presented products outsells a store with 300 half-finished listings.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">2. Payments customers trust</h2>
            <p>Offer UPI and cards through a known gateway, and keep Cash on Delivery if your category expects it. Show the final total — including delivery — before checkout, not after.</p>
            <p>Test a real order end to end on your own phone before launch: add to cart, pay, receive the confirmation, and check the order alert reaches you.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">3. Delivery, returns and WhatsApp</h2>
            <p>Write delivery timelines and return rules in plain language on the product page itself. Surprises at checkout are the fastest way to lose a ready buyer.</p>
            <p>Keep a WhatsApp button on every page. Many Indian customers browse the store, then ask one question on WhatsApp before paying — make that easy instead of fighting it.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">4. Google and Instagram visibility</h2>
            <p>Connect the store to your Google Business Profile and Instagram shop so products appear where customers already search and scroll.</p>
            <p>Each product page should have its own title and description. That is how a search for your product + city finds your store instead of a marketplace listing.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">5. Trust signals</h2>
            <p>Show real reviews, your business address, and a working phone/WhatsApp number. New stores live or die on whether a first-time visitor believes the order will actually arrive.</p>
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
            <p className="text-xs text-slate-400">Also read: <Link href="/ecommerce-website-development-mohali" className="text-brand-cyan hover:underline">eCommerce website development</Link> · <Link href="/blog/ecommerce-website-cost-india-2026" className="text-brand-cyan hover:underline">eCommerce website cost in India</Link> · <Link href="/demos/ecommerce" className="text-brand-cyan hover:underline">See a live store demo</Link> · <Link href="/get-quote" className="text-brand-cyan hover:underline">Get a free quote</Link></p>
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
