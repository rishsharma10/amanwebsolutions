import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import {
  ExternalLink, Sparkles, Coffee, ShoppingCart, Bot, ArrowRight,
  CheckCircle2, Zap, Shield, Cpu, Play, BarChart3, HelpCircle, Layers
} from 'lucide-react';
import { demoPlatforms } from '@/lib/demosData';

export const metadata: Metadata = {
  title: 'Live Product Demos & Interactive Platforms | Vidhyonix',
  description: 'Test live production demos built by Vidhyonix: Vidhyonix Cafe (QR dine-in ordering), Vidhyonix Ecommerce (sub-second Next.js storefront), SkillyTalk AI (voice interviews), and Vidhyonix Healthcare (clinic & hospital platform).',
  keywords: [
    'Vidhyonix live demos',
    'cafe ordering demo',
    'restaurant qr ordering demo',
    'ecommerce website demo',
    'headless nextjs store demo',
    'skillytalk ai demo',
    'voice ai interview demo',
    'software engineering demos'
  ],
  alternates: {
    canonical: 'https://vidhyonix.com/demos',
  },
  openGraph: {
    title: 'Live Product Demos & Interactive Platforms | Vidhyonix',
    description: 'Explore and interact with live demo applications built and engineered by Vidhyonix IT Solutions.',
    url: 'https://vidhyonix.com/demos',
    type: 'website'
  }
};

export default function DemosPage() {
  const demosSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        '@id': 'https://vidhyonix.com/demos#itemlist',
        'name': 'Vidhyonix Live Production Demos',
        'description': 'A collection of live interactive web and AI platform demos engineered by Vidhyonix IT Solutions.',
        'numberOfItems': 4,
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'item': {
              '@type': 'SoftwareApplication',
              'name': 'Vidhyonix Cafe',
              'applicationCategory': 'FoodAndDrinkApplication',
              'operatingSystem': 'Web Browser, iOS, Android',
              'url': 'https://cafe.vidhyonix.com',
              'description': 'Contactless table QR code ordering & real-time restaurant management web app.'
            }
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'item': {
              '@type': 'SoftwareApplication',
              'name': 'Vidhyonix Ecommerce Storefront',
              'applicationCategory': 'ShoppingApplication',
              'operatingSystem': 'Web Browser, iOS, Android',
              'url': 'https://ecommerce.vidhyonix.com',
              'description': 'Sub-second headless Next.js ecommerce storefront demo with instant drawer cart.'
            }
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'item': {
              '@type': 'SoftwareApplication',
              'name': 'SkillyTalk AI',
              'applicationCategory': 'BusinessApplication, AIApplication',
              'operatingSystem': 'Web Browser, Cloud',
              'url': 'https://skillytalk.com',
              'description': 'Autonomous conversational voice AI interview and talent evaluation engine.'
            }
          },
          {
            '@type': 'ListItem',
            'position': 4,
            'item': {
              '@type': 'SoftwareApplication',
              'name': 'Vidhyonix Healthcare',
              'applicationCategory': 'MedicalApplication',
              'operatingSystem': 'Web Browser, iOS, Android',
              'url': 'https://healthcare.vidhyonix.com',
              'description': 'Ready-to-launch clinic, doctor, and hospital website platform with appointment booking and Maharashtra compliance structure.'
            }
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://vidhyonix.com/demos#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Where can I test Vidhyonix’s live demo products?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'You can test Vidhyonix Cafe at https://cafe.vidhyonix.com, Vidhyonix Ecommerce at https://ecommerce.vidhyonix.com, and SkillyTalk AI at https://skillytalk.com directly in your browser without downloading any software.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Can Vidhyonix customize these demo platforms for my business?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. Every platform showcased can be whitelabeled, customized with your branding, integrated into your payment gateways and ERP, and deployed under your own domain within 2 to 4 weeks.'
            }
          },
          {
            '@type': 'Question',
            'name': 'What tech stack powers these demo applications?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Vidhyonix engineers systems using Next.js App Router, Tailwind CSS, Node.js/NestJS, WebRTC, OpenAI Realtime APIs, PostgreSQL, Redis, and cloud infrastructure on AWS and Vercel.'
            }
          }
        ]
      }
    ]
  };

  return (
    <main className="relative min-h-screen bg-brand-dark overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(demosSchema) }}
      />
      <Header />

      {/* Hero Header */}
      <section className="relative pt-36 md:pt-44 pb-20 border-b border-white/10">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-cyan/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs md:text-sm font-mono uppercase tracking-wider mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Interactive Demo Sandbox · No Sign-Up Required</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white tracking-tight leading-tight mb-6">
            Live Product Demos &amp;{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-fuchsia bg-clip-text text-transparent">
              Platform Sandbox
            </span>
          </h1>

          <p className="text-base md:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto mb-10">
            Experience our production-grade architectures in real-time. Test live user flows, examine responsiveness, and inspect the exact speed and fidelity your business will get.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-400" /> Fully Functional Backends</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-400" /> Sub-Second Latency</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-400" /> Production-Ready Codebases</span>
          </div>
        </div>
      </section>

      {/* 3 Platforms Grid */}
      <section className="py-20 md:py-28 relative z-10">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {demoPlatforms.map((demo, index) => {
              const Icon = demo.icon;
              return (
                <div
                  key={demo.id}
                  id={demo.id}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-md relative overflow-hidden group hover:border-brand-cyan/40 transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left Details */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="flex flex-wrap items-center gap-4">
                        {demo.logoUrl ? (
                          <div className="relative w-20 h-14 md:w-28 md:h-18 flex-shrink-0 drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">
                            <Image
                              src={demo.logoUrl}
                              alt={`${demo.name} Logo`}
                              fill
                              className="object-contain"
                            />
                          </div>
                        ) : (
                          <div className={`p-3 rounded-2xl ${demo.badgeBg}`}>
                            <Icon size={24} />
                          </div>
                        )}
                        <div>
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-cyan">
                            Demo 0{index + 1} · {demo.category}
                          </span>
                          <h2 className="text-2xl md:text-4xl font-heading font-extrabold text-white">
                            {demo.name}
                          </h2>
                        </div>
                      </div>

                      <p className="text-lg text-slate-200 font-medium leading-relaxed">
                        {demo.headline}
                      </p>

                      <p className="text-sm md:text-base text-slate-400 leading-relaxed">
                        {demo.description}
                      </p>

                      {/* Metrics */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {demo.metrics.map((m, i) => (
                          <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-center">
                            <div className="text-xl md:text-2xl font-black text-white">{m.value}</div>
                            <div className="text-[10px] font-mono text-slate-400 uppercase mt-1">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      {/* Capabilities */}
                      <div className="space-y-2">
                        <div className="text-xs font-mono uppercase text-slate-400 font-bold">
                          Core Architectural Highlights
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {demo.keyFeatures.map((feat, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-slate-300">
                              <CheckCircle2 size={14} className={demo.accentColor} />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech stack */}
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <span className="text-xs text-slate-400 font-mono">Tech Stack:</span>
                        {demo.techStack.map((tech, i) => (
                          <span key={i} className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="flex flex-wrap items-center gap-4 pt-4">
                        <a
                          href={demo.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 py-3.5 bg-white text-brand-dark rounded-xl font-heading font-bold text-sm hover:bg-brand-cyan transition-all flex items-center gap-2 shadow-lg shadow-white/10"
                        >
                          <span>Launch Live Demo ({demo.demoUrl.replace('https://', '')})</span>
                          <ExternalLink size={16} />
                        </a>
                        <Link
                          href={demo.internalPath}
                          className="px-5 py-3.5 rounded-xl border border-white/20 bg-white/5 text-white font-heading font-semibold text-sm hover:bg-white/10 transition-all flex items-center gap-2"
                        >
                          <span>Dedicated Specs &amp; Ad Landing</span>
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>

                    {/* Right Card Window */}
                    <div className="lg:col-span-5">
                      <div className="p-6 rounded-2xl bg-black/50 border border-white/15 space-y-4">
                        <div className="flex items-center justify-between text-xs text-slate-400 font-mono pb-3 border-b border-white/10">
                          <span className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            Live Test Endpoint
                          </span>
                          <span className="text-brand-cyan">{demo.demoUrl}</span>
                        </div>

                        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-slate-300 space-y-2">
                          <div className="font-bold text-white uppercase tracking-wider text-[11px]">
                            Why We Built This Live Platform
                          </div>
                          <p className="leading-relaxed">
                            Rather than asking potential clients to trust slideshows or static mockups, we deploy fully usable products so you can verify touch response, checkout friction, voice latency, and real-time backend updates with zero guesswork.
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-gradient-to-br from-brand-cyan/10 to-transparent border border-brand-cyan/20">
                          <div className="text-xs font-bold text-white mb-1">
                            Interested in this exact platform architecture?
                          </div>
                          <p className="text-xs text-slate-400 mb-3">
                            We deliver bespoke white-label deployments customized for your specific business logic, payment processors, and branding.
                          </p>
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-brand-cyan hover:text-white transition-colors"
                          >
                            <span>Request Custom Quote &amp; Delivery Timeline</span>
                            <ArrowRight size={13} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison & Benchmarks */}
      <section className="py-20 border-t border-white/10 bg-white/[0.02] relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <h3 className="text-3xl font-heading font-extrabold text-white mb-3">
              Performance &amp; Architectural Benchmarks
            </h3>
            <p className="text-slate-400 text-sm md:text-base">
              How Vidhyonix custom-engineered platforms outperform standard off-the-shelf SaaS templates.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300 border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-4">Feature / Metric</th>
                  <th className="py-4 px-4 text-brand-cyan">Vidhyonix Custom Demos</th>
                  <th className="py-4 px-4 text-slate-400">Off-the-shelf Monoliths</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">First Contentful Paint (FCP)</td>
                  <td className="py-4 px-4 text-emerald-400 font-bold">&lt; 0.6 seconds (Edge-cached)</td>
                  <td className="py-4 px-4 text-slate-500">2.4 – 4.5 seconds (App bloat)</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Recurring Commission on Orders</td>
                  <td className="py-4 px-4 text-emerald-400 font-bold">0% (Your own payment gateway)</td>
                  <td className="py-4 px-4 text-slate-500">15% – 30% aggregator cuts</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Voice AI Latency</td>
                  <td className="py-4 px-4 text-emerald-400 font-bold">&lt; 650ms (True conversational flow)</td>
                  <td className="py-4 px-4 text-slate-500">2.0 – 5.0 seconds (Awkward pauses)</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-semibold text-white">Data Ownership &amp; IP</td>
                  <td className="py-4 px-4 text-emerald-400 font-bold">100% Owned by Client</td>
                  <td className="py-4 px-4 text-slate-500">Locked in proprietary walled gardens</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="p-10 md:p-14 rounded-3xl bg-gradient-to-r from-brand-cyan/20 via-brand-violet/20 to-brand-fuchsia/20 border border-white/20 backdrop-blur-xl">
            <h3 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-4">
              Ready to Launch Your Own Custom Platform?
            </h3>
            <p className="text-slate-300 text-base md:text-lg mb-8 max-w-xl mx-auto">
              Tell us your business requirements. We will give you a live code walkthrough, fixed timeline estimate, and competitive milestone-based quote.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-brand-dark rounded-full font-heading font-bold text-base hover:bg-brand-cyan transition-all shadow-xl shadow-white/20"
              >
                Schedule Architecture Consultation
              </Link>
              <a
                href="tel:+918770283188"
                className="px-8 py-4 rounded-full border border-white/20 bg-white/5 text-white font-heading font-bold text-base hover:bg-white/10 transition-all"
              >
                Call Engineers: +91 8770283188
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
