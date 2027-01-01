import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Calendar, ArrowLeft, Clock, ArrowRight, MessageCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Clinic Website SEO & Google Maps Guide 2027',
  description: 'A 2027 guide for clinics and doctors: Google Business Profile, treatment pages, reviews, rates and WhatsApp booking that turn searches into appointments.',
  alternates: { canonical: 'https://vidhyonix.com/blog/clinic-website-seo-google-maps-2027' },
  openGraph: {
    title: 'Clinic Website SEO & Google Maps Guide 2027 | Vidhyonix',
    description: 'A 2027 guide for clinics and doctors: Google Business Profile, treatment pages, reviews, rates and WhatsApp booking that turn searches into appointments.',
    url: 'https://vidhyonix.com/blog/clinic-website-seo-google-maps-2027',
    type: 'article',
    publishedTime: '2027-01-01',
    modifiedTime: '2027-01-01',
    images: [{ url: '/images/work/healthcare.jpg', width: 1200, height: 630, alt: 'Clinic Website SEO & Google Maps Guide 2027' }],
  },
};

const WHATSAPP_URL =
  'https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20read%20your%202027%20guide%20and%20want%20a%20free%20quote%20for%20my%20business.';

const faqs = [
  { q: 'Do clinics really need a website if Google Maps exists?', a: 'Maps gets you discovered; your website answers treatment, rate and doctor questions and takes bookings. Clinics with both consistently get more calls.' },
  { q: 'How do we get more Google reviews?', a: 'Ask satisfied patients right after treatment with a direct review link, and reply to every review. Steady, genuine reviews beat any shortcut.' },
  { q: 'Should we show treatment rates online?', a: 'Indicative rates build trust and reduce price-only calls. In Maharashtra, displaying rates is also part of upcoming compliance preparation.' },
  { q: 'Can patients book on WhatsApp?', a: 'Yes. A WhatsApp booking flow with confirmation and reminders is simple for patients and reduces no-shows.' }
];

export default function ClinicWebsiteSeoGoogleMaps2027Page() {
  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'How Clinics Get Patients from Google in 2027 — Website SEO + Google Maps',
        description: 'A 2027 guide for clinics and doctors: Google Business Profile, treatment pages, reviews, rates and WhatsApp booking that turn searches into appointments.',
        image: 'https://vidhyonix.com/images/work/healthcare.jpg',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        author: { '@type': 'Person', name: 'Rishabh Sharma', jobTitle: 'Founder & Lead Architect, Vidhyonix' },
        publisher: {
          '@type': 'Organization',
          name: 'Vidhyonix IT Solutions',
          logo: { '@type': 'ImageObject', url: 'https://vidhyonix.com/favicon.png' },
        },
        mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://vidhyonix.com/blog/clinic-website-seo-google-maps-2027' },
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">How Clinics Get Patients from Google in 2027 — Website SEO + Google Maps</h1>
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
          <p>When a patient searches &#x27;dentist near me&#x27; or &#x27;skin clinic in Pune&#x27;, Google shows a map pack first and websites second. Clinics that appear in both get the calls; clinics that appear in neither depend entirely on walk-ins and word of mouth.</p>
          <p>This guide covers the practical 2027 setup: Google Business Profile, treatment-wise website pages, reviews, transparent rates, and WhatsApp appointment booking.</p>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Google Business Profile: your digital signboard</h2>
            <p>Claim and complete your profile with correct category, timings, services, photos of the actual clinic, and the doctor&#x27;s name and qualifications.</p>
            <p>Keep timings updated on holidays. A profile that says &#x27;open&#x27; when the clinic is closed creates the worst kind of review.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Treatment pages, not one services page</h2>
            <p>Patients search for treatments — &#x27;root canal cost&#x27;, &#x27;laser hair removal near me&#x27;, &#x27;child vaccination&#x27; — not for &#x27;our services&#x27;. A separate, honest page per treatment is how your website answers those searches.</p>
            <p>Each page should cover what the treatment involves, who it suits, indicative process, and how to book. Avoid guaranteed-result claims; patients and regulators both dislike them.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Rates, rights and trust</h2>
            <p>Transparent indicative rates and clear patient information build trust before the first visit. In Maharashtra, clinics should also prepare for the Clinical Establishments Bill requirements on displaying rates and patient rights — our Maharashtra clinic guide explains the current status accurately.</p>
            <p>Show doctor registration details, clinic photos and real patient reviews. Trust is the conversion rate in healthcare.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">Reviews: ask at the right moment</h2>
            <p>Most happy patients will leave a review if asked politely right after treatment, with a direct link. Reply to every review, including critical ones, calmly and briefly.</p>
            <p>Never buy reviews. Google removes them, and patients can tell.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white pt-4">WhatsApp booking that reduces no-shows</h2>
            <p>A WhatsApp appointment button on every page, instant confirmation, and a reminder before the visit convert searches into kept appointments.</p>
            <p>Keep patient data minimal and private: name, phone, treatment interest. Detailed medical history belongs in the clinic, not a chat thread.</p>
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
            <p className="text-xs text-slate-400">Also read: <Link href="/clinic-website-maharashtra" className="text-brand-cyan hover:underline">Clinic website Maharashtra</Link> · <Link href="/demos/healthcare" className="text-brand-cyan hover:underline">See healthcare demo</Link> · <Link href="/blog/clinic-website-design-cost-features-india" className="text-brand-cyan hover:underline">Clinic website guide</Link> · <Link href="/get-quote" className="text-brand-cyan hover:underline">Get a free quote</Link></p>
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
