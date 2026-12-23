import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Best Website Development Company in Mohali 2026 | How to Choose — Vidhyonix',
  description:
    'Searching for the best website development company in Mohali? Here is how to choose: real portfolio, clear pricing, ownership, support — and questions to ask before you pay.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/best-website-development-company-in-mohali',
  },
  openGraph: {
    title: 'Best Website Development Company in Mohali 2026 | How to Choose — Vidhyonix',
    description:
      'Searching for the best website development company in Mohali? Here is how to choose: real portfolio, clear pricing, ownership, support — and questions to ask before you pay.',
    url: 'https://vidhyonix.com/blog/best-website-development-company-in-mohali',
    type: 'article',
    publishedTime: '2026-12-23',
    modifiedTime: '2026-12-23',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20read%20your%20Mohali%20guide%20and%20want%20a%20free%20quote%20for%20my%20website.';

const faqs = [
  {
    q: 'How do I choose a website development company in Mohali?',
    a: 'Check live portfolio links on your phone, get a written quote with inclusions, confirm domain/hosting ownership in your name, and ask about training and support after launch.',
  },
  {
    q: 'How much does a good website cost in Mohali?',
    a: 'Every website is quoted based on pages, features, and product count. Tell us what you need and we will send a free, exact written quote within 24 hours.',
  },
  {
    q: 'Should I hire a freelancer or a company?',
    a: 'A freelancer can be cheaper but may disappear mid-project. A small local company gives you a team, support and accountability — important if your website takes orders and enquiries daily.',
  },
  {
    q: 'How long does it take to build a website?',
    a: '5–10 days for a business website, 7–14 days for an online store, once your content and photos are ready.',
  },
];

export default function BestWebsiteCompanyMohaliBlogPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Best Website Development Company in Mohali — How to Choose (2026)',
        description:
          'Searching for the best website development company in Mohali? Here is how to choose: real portfolio, clear pricing, ownership, support — and questions to ask before you pay.',
        image: 'https://vidhyonix.com/images/work/nirakt.jpg',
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
          '@id': 'https://vidhyonix.com/blog/best-website-development-company-in-mohali',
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
              Buyer Guide · Mohali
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
            Best Website Development Company in Mohali — How to Choose (2026)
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

      {/* Article Body */}
      <article className="py-14">
        <div className="container mx-auto px-4 max-w-3xl space-y-8 text-slate-300 leading-relaxed text-base">
          <p>
            Search &ldquo;best website development company in Mohali&rdquo; and every result claims to be number one. Awards nobody has heard of, &ldquo;500+ happy clients&rdquo;, stock photos of people in suits. How do you actually choose someone who will deliver a website that brings you customers?
          </p>
          <p>
            This guide gives you a practical checklist — the same one we would want you to use on us.
          </p>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              1. Look at real, live work — not screenshots of templates
            </h2>
            <p>Ask for live website links and open them on your phone. Check:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Does it load fast on mobile data?</li>
              <li>Can you find the WhatsApp/call button in 3 seconds?</li>
              <li>Does it look like a real business, with real products and prices?</li>
            </ul>
            <p>
              At Vidhyonix, our proof is public:{' '}
              <a
                href="https://wickervibes.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan underline hover:text-white"
              >
                Wicker Vibes
              </a>
              , a premium furniture storefront, and{' '}
              <a
                href="https://nirakt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan underline hover:text-white"
              >
                Nirakt
              </a>
              , an eCommerce and rental platform. Any company you shortlist should show you work like this — live, not promised.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              2. Check if they understand local businesses
            </h2>
            <p>
              A company that builds for startups in Bangalore may not understand a boutique in Phase 7, a clinic in Sector 34 Chandigarh, or a gym in Kharar. Local businesses need:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>WhatsApp enquiry buttons (your customers live on WhatsApp)</li>
              <li>Google Maps + Google Business Profile setup</li>
              <li>Click-to-call and clear timings/location</li>
              <li>Hindi/Punjabi-friendly communication</li>
            </ul>
            <p>Ask: &ldquo;Have you built websites for businesses like mine, in the Tricity?&rdquo;</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              3. Get the quote in writing, with inclusions
            </h2>
            <p>
              A professional quote lists exactly what is included: number of pages/products, forms, payments, revisions, training, support period. Vague quotes (&ldquo;complete website package&rdquo;) lead to disputes.
            </p>
            <p>
              Also ask what is NOT included: domain, hosting, content writing, product photography, payment gateway charges. Honest companies tell you upfront. Our own price guide is public:{' '}
              <Link href="/blog/website-cost-in-mohali" className="text-brand-cyan underline hover:text-white">
                Website Cost in Mohali 2026
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              4. Confirm ownership — domain, hosting, website
            </h2>
            <p>
              This is where many Mohali businesses get trapped. The agency registers the domain in their name, and when you want to move, they charge you or refuse.
            </p>
            <p>Before paying, confirm in writing:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Domain registered in YOUR name/email</li>
              <li>Hosting account in your name</li>
              <li>Full admin access to your website</li>
              <li>No lock-in if you change developers later</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              5. Ask about support after launch
            </h2>
            <p>Websites need small updates: new photos, offers, products, timings. Ask:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Will you train me to update it myself?</li>
              <li>What does support cost after the free period?</li>
              <li>How fast do you reply — and on WhatsApp or only email?</li>
            </ul>
            <p>
              A company that disappears after payment is the most common complaint we hear from businesses switching to us.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              6. Check Google presence and reviews
            </h2>
            <p>
              Search the company&apos;s name on Google. Do they have a Google Business Profile with real reviews? Does their own website rank for anything? A website company that cannot get itself found on Google will struggle to get you found.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              7. Red flags to walk away from
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>&ldquo;Website in 24 hours&rdquo; — template, no strategy</li>
              <li>Price far below market with no written inclusions</li>
              <li>No live portfolio links, only images</li>
              <li>Payment 100% upfront with no milestones</li>
              <li>Domain/hosting &ldquo;managed by us&rdquo; with no access for you</li>
              <li>No physical presence or team you can talk to</li>
            </ul>
          </section>

          {/* CTA Box */}
          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">
              So, who is the best website development company in Mohali?
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              The best company for you is the one that shows real work, quotes clearly, gives you full ownership, and supports you after launch — at a price that fits a small business.
            </p>
            <p className="text-sm sm:text-base text-slate-300">
              That is exactly how we work at Vidhyonix: Mohali-based team, affordable packages for local businesses, real client stores you can open right now, free quote before you commit, and training so you control your own website.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/get-quote"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Get a Free Quote</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Also read:{' '}
              <Link href="/website-development-mohali" className="text-brand-cyan hover:underline">
                Website Development Company in Mohali
              </Link>{' '}
              ·{' '}
              <Link href="/ecommerce-website-development-mohali" className="text-brand-cyan hover:underline">
                eCommerce Website Development in Mohali
              </Link>{' '}
              ·{' '}
              <Link href="/blog/website-cost-in-mohali" className="text-brand-cyan hover:underline">
                Website Cost in Mohali
              </Link>
            </p>
          </section>

          {/* FAQs */}
          <section className="space-y-4 pt-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">FAQs</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
                  <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {f.q === 'How much does a good website cost in Mohali?' ? (
                      <>
                        Every website is quoted based on your pages, features, and product count. Request your exact written estimate on{' '}
                        <Link href="/get-quote" className="text-brand-cyan hover:underline">
                          /get-quote
                        </Link>{' '}
                        or read our{' '}
                        <Link href="/blog/website-cost-in-mohali" className="text-brand-cyan underline">
                          price guide
                        </Link>
                        .
                      </>
                    ) : (
                      f.a
                    )}
                  </p>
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
