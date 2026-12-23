import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Website Cost in Mohali 2026 | Honest Price Guide for Small Businesses — Vidhyonix',
  description:
    'How much does a website cost in Mohali in 2026? Honest price ranges for business websites and online stores, what affects the cost, and hidden charges to watch for.',
  alternates: {
    canonical: 'https://vidhyonix.com/blog/website-cost-in-mohali',
  },
  openGraph: {
    title: 'Website Cost in Mohali 2026 | Honest Price Guide for Small Businesses — Vidhyonix',
    description:
      'How much does a website cost in Mohali in 2026? Honest price ranges for business websites and online stores, what affects the cost, and hidden charges to watch for.',
    url: 'https://vidhyonix.com/blog/website-cost-in-mohali',
    type: 'article',
    publishedTime: '2026-12-23',
    modifiedTime: '2026-12-23',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20read%20your%20Mohali%20website%20cost%20guide%20and%20want%20a%20free%20quote.';

const faqs = [
  {
    q: 'What is the cheapest way to get a website in Mohali?',
    a: 'A basic 5-page business website with WhatsApp and Google Maps is our most affordable package. Request a free exact quote on /get-quote based on your pages and features.',
  },
  {
    q: 'Do I need to pay monthly for a website?',
    a: 'No. You pay once for building, plus domain/hosting yearly at actuals. Optional maintenance plans exist, but they should never be forced.',
  },
  {
    q: 'Can I sell products on my website?',
    a: 'Yes. We build online stores with UPI/card payments and zero commission on your sales. Share your product count on /get-quote for a free exact quote.',
  },
  {
    q: 'Will my website appear on Google?',
    a: 'With proper SEO basics and a Google Business Profile, yes — especially for local searches like "website development company in Mohali" or your service + area.',
  },
];

export default function WebsiteCostInMohaliBlogPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Website Cost in Mohali 2026 — Honest Price Guide',
        description:
          'How much does a website cost in Mohali in 2026? Honest price ranges for business websites and online stores, what affects the cost, and hidden charges to watch for.',
        image: 'https://vidhyonix.com/images/work/wickervibes.jpg',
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
          '@id': 'https://vidhyonix.com/blog/website-cost-in-mohali',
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
              Pricing Guide · Mohali &amp; Tricity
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
            Website Cost in Mohali 2026 — Honest Price Guide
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
            If you run a business in Mohali, Chandigarh or Panchkula and you have asked around for a website, you have probably heard everything from &ldquo;₹5,000 mein ban jayegi&rdquo; to quotes above ₹1 lakh. Both can be true — because &ldquo;a website&rdquo; can mean very different things.
          </p>
          <p>
            This guide breaks down what websites actually cost in Mohali in 2026, what you get at each level, and the hidden charges nobody mentions upfront.
          </p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Quick answer: website cost in Mohali
            </h2>
            <ul className="space-y-3 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <li>
                <strong className="text-white">Basic business website (5 pages):</strong> Custom quote based on content &amp; design
              </li>
              <li>
                <strong className="text-white">Growth business website (up to 10 pages, booking/enquiry forms, Google setup):</strong> Custom quote based on service pages
              </li>
              <li>
                <strong className="text-white">Online store (up to 30 products, payments):</strong> Custom quote based on product count
              </li>
              <li>
                <strong className="text-white">Growth online store (up to 100 products, coupons, reminders):</strong> Custom quote with growth automations
              </li>
              <li>
                <strong className="text-white">Custom web application / SaaS:</strong> Scoped &amp; quoted after a free discovery call
              </li>
            </ul>
            <p>
              Domain and hosting are extra at actuals (usually ₹1,500–₹4,000/year combined). Any quote far below these ranges usually means a template with no support — or charges that appear later.
            </p>
          </section>

          <section className="space-y-5">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              What affects the cost?
            </h2>

            <div className="space-y-2">
              <h3 className="text-xl font-heading font-bold text-white">1. Number of pages and products</h3>
              <p>
                A 5-page website (Home, About, Services, Gallery, Contact) costs less than a 10-page site with a separate page for every service. Same for stores: 30 products vs 100 products is real extra work.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-heading font-bold text-white">2. Features</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>WhatsApp button + click-to-call: standard, should be included</li>
                <li>Enquiry/booking forms with WhatsApp alerts: small extra, worth it</li>
                <li>Online payments (UPI/cards): needed for stores</li>
                <li>Coupons, abandoned-cart reminders, Instagram selling: growth features</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-heading font-bold text-white">3. Design quality</h3>
              <p>
                A copied template is cheap and looks it. A design matched to your brand — like the premium storefront we built for{' '}
                <a
                  href="https://wickervibes.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-cyan underline hover:text-white"
                >
                  Wicker Vibes
                </a>{' '}
                — takes more effort and converts better.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-heading font-bold text-white">4. Content</h3>
              <p>
                If you provide logo, photos and text, cost stays low. Content writing and photo shoots are separate services.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Hidden charges to watch for
            </h2>
            <ol className="list-decimal pl-5 space-y-2.5">
              <li>
                <strong className="text-white">&ldquo;Free domain/hosting&rdquo;</strong> that renews at 3x price in year two.
              </li>
              <li>
                <strong className="text-white">Per-change charges</strong> — ₹500 every time you want a photo changed. Ask for training so you can update it yourself.
              </li>
              <li>
                <strong className="text-white">No ownership</strong> — some agencies keep your domain and website in their account. Always keep domain and hosting in your name.
              </li>
              <li>
                <strong className="text-white">Payment gateway charges</strong> — gateways like Razorpay charge ~2% per transaction. Normal, but know it upfront.
              </li>
              <li>
                <strong className="text-white">Maintenance lock-in</strong> — annual maintenance is fine if optional; avoid contracts that block you from moving your site.
              </li>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              Website vs Instagram-only: is it worth it?
            </h2>
            <p>
              Instagram is free and great for discovery. But when a customer in Mohali searches Google for &ldquo;boutique near me&rdquo; or &ldquo;salon in Phase 7&rdquo;, Instagram pages rarely show up — websites and Google listings do. A website also takes enquiries and orders 24x7, shows your prices clearly, and makes your business look established.
            </p>
            <p>
              Most local businesses we work with keep both: Instagram for daily content, website for Google customers and serious buyers. See how a real online store looks:{' '}
              <a
                href="https://nirakt.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan underline hover:text-white"
              >
                Nirakt
              </a>
              , an eCommerce and rental platform we built.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">
              How long does it take?
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Business website: 5–10 days after content is ready</li>
              <li>Online store: 7–14 days depending on product count</li>
            </ul>
            <p>Anyone promising a quality website in 24 hours is selling you a template.</p>
          </section>

          {/* CTA Box */}
          <section className="p-7 rounded-3xl bg-white/[0.04] border border-brand-cyan/30 space-y-5">
            <h2 className="text-2xl font-heading font-bold text-white">How to get an exact quote</h2>
            <p className="text-sm sm:text-base text-slate-300">
              Prices above are honest ranges, but your exact cost depends on your business. At Vidhyonix, we are based in Mohali and build websites and online stores for Tricity businesses. Tell us what you need and we will send a free, exact quote with clear inclusions — no obligation.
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
              <Link href="/website-development-chandigarh" className="text-brand-cyan hover:underline">
                Website Development Company in Chandigarh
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
