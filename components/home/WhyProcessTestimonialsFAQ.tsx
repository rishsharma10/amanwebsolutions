'use client';

import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, Star } from 'lucide-react';
import QuoteForm from '@/components/shared/QuoteForm';

const whyPoints = [
  {
    title: 'You talk to the builder',
    desc: 'No sales handover. The person who quotes your project builds it.',
  },
  {
    title: 'Real work, live links',
    desc: 'We show live client websites, not mockups. Check them before you pay.',
  },
  {
    title: 'You own everything',
    desc: 'Domain, website, code and data stay in your name. No lock-in.',
  },
  {
    title: 'Made to get enquiries',
    desc: 'WhatsApp buttons, call buttons, Google setup and fast mobile pages in every package.',
  },
  {
    title: 'Clear price, clear timeline',
    desc: 'Written quote before work starts. Delivery dates in days, not months.',
  },
  {
    title: 'Support after launch',
    desc: '30 days free support on Growth packages, then affordable care plans.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Free quote (Day 0–1)',
    desc: 'WhatsApp or form — we understand your business and send an exact written quote.',
  },
  {
    num: '02',
    title: 'Design preview',
    desc: 'You see your homepage design before full development.',
  },
  {
    num: '03',
    title: 'Build & content',
    desc: 'We build pages/store, upload products and connect payments/WhatsApp.',
  },
  {
    num: '04',
    title: 'Launch & training',
    desc: 'Website goes live, we train you to manage it, support continues for 30 days (Growth).',
  },
];

const faqs = [
  {
    q: 'How much does a website cost in Mohali/Chandigarh?',
    a: 'Our business websites start at ₹9,999 and online stores at ₹14,999. Final price depends on pages/products and features — you get an exact written quote before paying anything beyond the 50% advance.',
  },
  {
    q: 'How long will my website take?',
    a: 'Starter websites: 5–7 days. Growth websites: 7–10 days. Stores: 7–14 days, counted from when we receive your logo, photos and product details.',
  },
  {
    q: 'Will I be able to update the website myself?',
    a: 'Yes. We train you to edit text, photos and products. If you prefer, we offer affordable monthly care plans.',
  },
  {
    q: 'Do you help with Google and getting customers?',
    a: 'Growth packages include Google Business Profile setup and basic SEO. We can also help with ads and social media setup separately.',
  },
  {
    q: 'What do I need to provide?',
    a: "Your logo, business details, photos and product list (for stores). Don't have content? We can write it for you as an add-on.",
  },
  {
    q: 'How do payments work?',
    a: '50% advance to start, 50% on launch. Domain/hosting extra at actuals, purchased in your name.',
  },
];

const clientTestimonials = [
  {
    quote:
      'Vidhyonix built our outdoor furniture catalogue website exactly how we envisioned it. Customers browse collections easily on mobile and send direct WhatsApp enquiries every day.',
    name: 'Wicker Vibes Team',
    business: 'Wicker Vibes',
    city: 'New Delhi',
  },
  {
    quote:
      'Our online store loads fast and checkout with UPI and cards is super smooth. The team uploaded our initial products and trained us to manage everything ourselves.',
    name: 'Nirakt Team',
    business: 'Nirakt',
    city: 'India',
  },
  {
    quote:
      'They delivered a custom Shopify storefront with interactive 3D product views that truly matches our brand quality—on time and with zero headaches.',
    name: 'Madam Jan Team',
    business: 'Madam Jan',
    city: 'India',
  },
];

export default function WhyProcessTestimonialsFAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* WHY VIDHYONIX */}
      <section className="py-20 bg-brand-dark border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
              Why businesses choose Vidhyonix
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {whyPoints.map((pt, idx) => (
              <div
                key={pt.title}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
              >
                <div className="flex items-center gap-2 text-brand-cyan font-mono text-xs font-bold">
                  <ShieldCheck size={16} />
                  <span>0{idx + 1}</span>
                </div>
                <h3 className="text-lg font-heading font-bold text-white">{pt.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20 bg-white/[0.02] border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
              From idea to live in 4 simple steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {steps.map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-2xl bg-brand-dark border border-white/10 space-y-3"
              >
                <span className="text-2xl font-mono font-extrabold text-brand-cyan">{step.num}</span>
                <h3 className="text-lg font-heading font-bold text-white">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-brand-dark border-t border-white/10">
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-10">
          <div className="space-y-3">
            <span className="text-brand-cyan text-xs font-mono uppercase tracking-widest font-bold block">
              Client Feedback
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
              What our clients say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {clientTestimonials.map((item) => (
              <div
                key={item.business}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-cyan/30 transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={15} className="fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10">
                  <div className="text-sm font-heading font-bold text-white">{item.name}</div>
                  <div className="text-xs text-slate-400 font-mono">
                    {item.business} · {item.city}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <a
              href="https://www.google.com/search?q=Vidhyonix+IT+Solutions+Mohali+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-heading font-bold text-white transition-colors"
            >
              <span>Read Google Reviews</span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white/[0.02] border-t border-white/10">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-brand-dark border border-white/10 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-white text-sm sm:text-base"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-brand-cyan shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA + QUOTE FORM */}
      <section id="quote-form" className="py-20 bg-brand-dark border-t border-white/10 scroll-mt-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10 space-y-3">
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
              Get your free quote within 24 hours
            </h2>
            <p className="text-base text-slate-300">
              Tell us what you want to build. No spam, no obligation — just an exact price and timeline on WhatsApp.
            </p>
          </div>

          <QuoteForm source="homepage" />
        </div>
      </section>
    </>
  );
}
