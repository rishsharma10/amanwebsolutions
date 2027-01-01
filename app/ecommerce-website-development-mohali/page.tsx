import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopBanner from '@/components/home/TopBanner';
import QuoteForm from '@/components/shared/QuoteForm';
import {
  ArrowRight, MessageCircle, CheckCircle2, ShoppingCart, CreditCard,
  Package, Smartphone, ExternalLink
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'eCommerce Website Development in Mohali | Online Store for Your Business',
  description:
    'Start selling online with your own eCommerce website in Mohali. Product catalogue, UPI/card payments, WhatsApp order alerts, zero commission. Free quote from Vidhyonix.',
  alternates: {
    canonical: 'https://vidhyonix.com/ecommerce-website-development-mohali',
  },
  openGraph: {
    title: 'eCommerce Website Development in Mohali | Online Store for Your Business',
    description:
      'Start selling online with your own eCommerce website in Mohali. Product catalogue, UPI/card payments, WhatsApp order alerts, zero commission.',
    url: 'https://vidhyonix.com/ecommerce-website-development-mohali',
    type: 'website',
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20an%20online%20store%20for%20my%20business.';

const faqs = [
  {
    q: 'How much does an online store cost in Mohali?',
    a: 'It depends on product count and features like coupons or abandoned-cart reminders. Share your product range and we will send a free exact quote.',
  },
  {
    q: 'How do I receive payments?',
    a: 'Through UPI, cards and netbanking using a payment gateway like Razorpay. Money settles directly to your bank account.',
  },
  {
    q: 'I sell on Instagram/WhatsApp. Why do I need a store?',
    a: 'DMs don’t scale and “price please” comments lose buyers. A store shows prices, takes payment instantly, and works while you sleep — while WhatsApp stays available for questions.',
  },
  {
    q: 'Can I add products myself later?',
    a: 'Yes. We train you to add products, change prices and run offers from your phone or laptop.',
  },
  {
    q: 'How long does it take to launch?',
    a: 'Most stores launch in 7–14 days once product photos and details are ready.',
  },
];

export default function EcommerceMohaliPage() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://vidhyonix.com/#localbusiness-ecommerce-mohali',
        name: 'Vidhyonix IT Solutions',
        url: 'https://vidhyonix.com/ecommerce-website-development-mohali',
        telephone: '+91 87702 83188',
        email: 'hello@vidhyonix.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sector 119, Balongi',
          addressLocality: 'Mohali',
          addressRegion: 'Punjab',
          postalCode: '160055',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'City', name: 'Mohali' },
          { '@type': 'City', name: 'Chandigarh' },
          { '@type': 'City', name: 'Panchkula' },
        ],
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
      <TopBanner />
      <Header bannerPresent={true} />

      {/* HERO */}
      <section className="pt-12 pb-20 md:pt-16 md:pb-24 border-b border-white/10 relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="container mx-auto px-4 max-w-5xl text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold">
            <ShoppingCart size={13} />
            <span>eCommerce Website Development in Mohali</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight">
            Start Selling Online — Your Own Online Store
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Still taking orders only through Instagram DMs and WhatsApp chats? We build online stores for Mohali, Chandigarh and Panchkula businesses — with payments, order alerts and zero commission on your sales.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/get-quote?variant=ecommerce"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-all"
            >
              <span>Get a Free Quote</span>
              <ArrowRight size={18} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/45 text-white font-heading font-bold text-base flex items-center justify-center gap-2 transition-all"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <p className="text-xs sm:text-sm text-slate-400 pt-1">
            Real client stores · UPI + card payments · Training included
          </p>
        </div>
      </section>

      {/* SECTION: WHY YOUR OWN STORE BEATS MARKETPLACES AND DMS */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center">
            Why your own store beats marketplaces and DMs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                t: 'Zero commission',
                d: 'Marketplaces take a cut of every order. Your store, your margin.',
              },
              {
                t: 'Orders while you sleep',
                d: 'Customers browse, pay and order at 2 AM without messaging you.',
              },
              {
                t: 'Professional trust',
                d: 'A proper store with prices and policies converts better than “DM for price”.',
              },
              {
                t: 'Your customer list',
                d: 'Every buyer is your customer, not the platform’s.',
              },
            ].map((item) => (
              <div key={item.t} className="p-6 rounded-2xl bg-brand-dark border border-white/10 space-y-2">
                <h3 className="font-heading font-bold text-white text-base">{item.t}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: WHAT YOUR STORE INCLUDES */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center mb-10">
            What your store includes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShoppingCart,
                title: '1. Product catalogue',
                desc: 'Categories, search, photos, sizes/variants, offers and coupons.',
              },
              {
                icon: CreditCard,
                title: '2. Payments',
                desc: 'UPI, cards and netbanking via Razorpay or similar; COD option if you want it.',
              },
              {
                icon: Package,
                title: '3. Order management',
                desc: 'Instant WhatsApp/email alerts, invoices, delivery status updates.',
              },
              {
                icon: MessageCircle,
                title: '4. WhatsApp button',
                desc: 'Customers who prefer chatting can still ask before buying.',
              },
              {
                icon: Smartphone,
                title: '5. Mobile-first design',
                desc: 'Most of your customers will shop on their phones.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: REAL STORES WE BUILT */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl space-y-8">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center">
            Real stores we built
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href="https://nirakt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-brand-dark border border-white/15 hover:border-brand-cyan/50 overflow-hidden group transition-all"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/work/nirakt.jpg"
                  alt="Nirakt — eCommerce + rental platform for studio equipment and IT products"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-white">Nirakt (nirakt.com)</h3>
                  <p className="text-xs text-slate-400">
                    eCommerce + rental platform for studio equipment and IT products, with catalogue and checkout.
                  </p>
                </div>
                <ExternalLink size={16} className="text-brand-cyan shrink-0" />
              </div>
            </a>

            <a
              href="https://wickervibes.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-brand-dark border border-white/15 hover:border-brand-cyan/50 overflow-hidden group transition-all"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/work/wickervibes.jpg"
                  alt="Wicker Vibes — premium outdoor furniture storefront"
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-white">Wicker Vibes (wickervibes.com)</h3>
                  <p className="text-xs text-slate-400">
                    Premium outdoor furniture storefront.
                  </p>
                </div>
                <ExternalLink size={16} className="text-brand-cyan shrink-0" />
              </div>
            </a>
          </div>
          <p className="text-center text-sm text-slate-300 font-mono">
            Real client stores by Vidhyonix. Your products deserve the same.
          </p>
        </div>
      </section>

      {/* SECTION: WHO THIS IS FOR */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white">
            Who this is for
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Boutiques and clothing stores · Jewellery and accessories · Furniture and home decor · Electronics and gadgets · Grocery and specialty food · Any local business ready to sell beyond walk-ins.
          </p>
        </div>
      </section>

      {/* SECTION: HOW IT WORKS */}
      <section className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center mb-10">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { n: '01', t: 'Tell us what you sell (WhatsApp or 2-minute form).' },
              { n: '02', t: 'Free quote based on product count and features.' },
              { n: '03', t: 'We build your store and upload your first products with you.' },
              { n: '04', t: 'Launch + training: add products, run offers, track orders yourself.' },
            ].map((s) => (
              <div key={s.n} className="p-6 rounded-2xl bg-brand-dark border border-white/10 space-y-2">
                <span className="text-xl font-mono font-extrabold text-brand-cyan">{s.n}</span>
                <p className="text-sm text-slate-200 leading-relaxed">{s.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: FAQ */}
      <section className="py-16 border-b border-white/10">
        <div className="container mx-auto px-4 max-w-3xl space-y-4">
          <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-white text-center mb-8">
            Frequently Asked Questions
          </h2>
          {faqs.map((f) => (
            <div key={f.q} className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2">
              <h3 className="text-base font-heading font-bold text-white">{f.q}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA + QUOTE FORM */}
      <section id="quote-form" className="py-16 bg-white/[0.02] border-b border-white/10">
        <div className="container mx-auto px-4 max-w-3xl space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white">
              Ready to take your business online properly?
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/get-quote?variant=ecommerce"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-brand-cyan text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2"
              >
                <span>Get a Free Quote</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                <span>WhatsApp Us</span>
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Free quote · No obligation · Zero commission on your sales
            </p>
          </div>

          <QuoteForm defaultInterest="Online Store" source="ecommerce_mohali_page" />
        </div>
      </section>

      {/* INTERNAL LINKS */}
      <section className="py-10">
        <div className="container mx-auto px-4 max-w-5xl flex flex-wrap items-center justify-center gap-5 text-xs font-mono">
          <Link href="/get-quote?variant=ecommerce" className="text-brand-cyan hover:underline">→ Get a Free Quote</Link>
          <Link href="/website-development-mohali" className="text-slate-300 hover:text-brand-cyan">→ Website Development Mohali</Link>
          <Link href="/website-development-chandigarh" className="text-slate-300 hover:text-brand-cyan">→ Website Development Chandigarh</Link>
          <Link href="/portfolio" className="text-slate-300 hover:text-brand-cyan">→ Portfolio</Link>
          <Link href="/blog/online-store-launch-checklist-india-2027" className="text-slate-300 hover:text-brand-cyan">→ Online Store Launch Checklist 2027</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
