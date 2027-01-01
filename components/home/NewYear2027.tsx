import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20Happy%20New%20Year!%20I%20want%20to%20start%202027%20with%20a%20website%2Fonline%20store%20for%20my%20business.%20Please%20share%20a%20free%20quote.';

const goals = [
  {
    title: 'Get found on Google',
    text: 'A fast, mobile-first website with local SEO basics and a Google Business Profile setup, so nearby customers find you first.',
    href: '/website-development-mohali',
    label: 'Website development in Mohali',
  },
  {
    title: 'Sell online, 24x7',
    text: 'An online store with UPI/card payments and WhatsApp ordering, so enquiries and orders do not stop when your shop closes.',
    href: '/ecommerce-website-development-mohali',
    label: 'eCommerce website development',
  },
  {
    title: 'Reply faster with AI',
    text: 'WhatsApp-ready enquiry flows and AI assistants that answer common questions instantly, even at night.',
    href: '/ai-software-development-company',
    label: 'AI software development',
  },
];

export default function NewYear2027() {
  return (
    <section className="relative py-16 border-y border-white/10 bg-gradient-to-b from-brand-violet/10 via-transparent to-brand-cyan/5">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center gap-2 text-brand-cyan text-xs font-mono uppercase tracking-widest mb-4">
          <Sparkles size={14} />
          <span>Happy New Year 2027</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white tracking-tight leading-tight mb-4">
          New year, new customers. Is your business ready for 2027?
        </h2>
        <p className="text-slate-300 leading-relaxed max-w-3xl mb-10">
          Most customers now search Google, check reviews and message on WhatsApp before they ever
          visit a shop. Start 2027 with a website or online store that does that selling for you —
          see our live demos first, then get a free, exact written quote within 24 hours. No
          obligation, and no prices hidden behind a sales call.
        </p>

        <div className="grid gap-5 md:grid-cols-3 mb-10">
          {goals.map((g) => (
            <div
              key={g.title}
              className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
            >
              <h3 className="text-lg font-heading font-bold text-white">{g.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{g.text}</p>
              <Link
                href={g.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:underline"
              >
                {g.label} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/get-quote"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
          >
            <span>Start 2027 — Get a Free Quote</span>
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
          <Link
            href="/demos"
            className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white font-heading font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/10"
          >
            <span>See Live Demos First</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
