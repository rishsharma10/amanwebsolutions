'use client';

import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Cpu, Sparkles, Globe, Rocket, Zap, Target, History, ExternalLink } from 'lucide-react';
// @ts-ignore
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import { cn } from '@/lib/utils';
import BeforeAfterSlider from '@/components/shared/BeforeAfterSlider';

// Import assets (assuming they exist as per previous context)
import madamJan from '@/app/assets/projects/madamjan.png';
import evitavonni from '@/app/assets/projects/evitavoni.png';
import paliYoga from '@/app/assets/projects/paliyoga.png';
import sascoStudentLiving from '@/app/assets/projects/sasco.png';
import designLiving from '@/app/assets/projects/designliving.png';
import watchHouse from '@/app/assets/projects/watchhouse.png';
import cryptoMLM from '@/app/assets/projects/phase2crypto.png';
import marketReach from '@/app/assets/projects/aitools.png';
import abundish from '@/app/assets/projects/abundish.png';
import cyphr from '@/app/assets/3d/cyphr.png';
import trionn from '@/app/assets/3d/trionn.png';
import compsych from '@/app/assets/3d/compsych.png';
import aether from '@/app/assets/3d/aether.png';

const projects = [
  {
    id: 104,
    title: 'Wicker Vibes (Live Client Site)',
    description: 'Premium outdoor furniture catalogue website (New Delhi) with mobile-first category browsing, video reels, and instant WhatsApp enquiry.',
    tech: ['Next.js', 'Tailwind CSS', 'WhatsApp CTA', 'Mobile-First'],
    category: 'web',
    image: '/images/work/wickervibes.jpg',
    link: 'https://wickervibes.com',
    isLiveDemo: true,
  },
  {
    id: 105,
    title: 'Nirakt (Live Client Store)',
    description: 'Mobile-friendly eCommerce store for studio, AV & IT gear with category filters, fast cart, and smooth UPI/card checkout.',
    tech: ['Next.js', 'Node.js', 'Razorpay', 'Tailwind CSS'],
    category: 'web',
    image: '/images/work/nirakt.jpg',
    link: 'https://nirakt.com',
    isLiveDemo: true,
  },
  {
    id: 101,
    title: 'Vidhyonix Cafe (Live Demo)',
    description: 'Zero-commission contactless QR dining and online ordering platform with real-time kitchen display synchronization.',
    tech: ['Next.js', 'Tailwind CSS', 'WebSockets', 'Node.js', 'Razorpay'],
    category: 'web',
    image: '/assets/cafe/hero.png',
    link: 'https://cafe.vidhyonix.com',
    isLiveDemo: true,
  },
  {
    id: 102,
    title: 'Vidhyonix Ecommerce (Live Demo)',
    description: 'Sub-second headless Next.js ecommerce storefront demo with instant drawer cart, fast filters, and Razorpay checkout.',
    tech: ['Next.js App Router', 'Turbopack', 'Tailwind CSS', 'Razorpay'],
    category: 'web',
    image: '/assets/ecommerce/vidhyonix-ecommerce-logo-darkmode.png',
    link: 'https://ecommerce.vidhyonix.com',
    isLiveDemo: true,
  },
  {
    id: 103,
    title: 'SkillyTalk AI (Live Platform)',
    description: 'Autonomous conversational voice AI interview and talent evaluation engine with sub-650ms voice latency and merit scoring.',
    tech: ['WebRTC', 'OpenAI Realtime', 'Next.js', 'NestJS'],
    category: 'web',
    image: '/assets/skillytalk-logo.png',
    link: 'https://skillytalk.com',
    isLiveDemo: true,
  },
  {
    id: 1,
    title: 'Madam Jan',
    description: 'A design-forward homeware brand focused on beauty and function.',
    tech: ['Shopify', 'Three.js'],
    category: 'web',
    image: madamJan.src,
    link: 'https://madamjanindia.com/',
  },
  {
    id: 2,
    title: 'Evitavonni',
    description: 'Timeless luxury couture and artisanal craftsmanship showcase.',
    tech: ['WordPress', 'GSAP'],
    category: 'web',
    image: evitavonni.src,
    link: 'https://www.evitavonni.com/',
  },
  {
    id: 3,
    title: 'Pali Yoga',
    description: 'Transformative digital space for mindfulness and stretch.',
    tech: ['WordPress'],
    category: 'web',
    image: paliYoga.src,
    link: 'https://www.pali.yoga/',
  },
  {
    id: 9,
    title: 'Abundish',
    description: 'Next-gen delivery ecosystem with real-time logistics tracking.',
    tech: ['Next.js', 'Nest.js', 'Redis'],
    category: 'web',
    image: abundish.src,
    link: 'https://staging.abundish.com/',
  },
  {
    id: 11,
    title: 'Sasco Student Living',
    description: 'Modern student accommodation portal with intuitive room explorers and digital lease application workflows.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    category: 'web',
    image: sascoStudentLiving.src,
    link: '/case-studies/sasco-student-living',
  },
  {
    id: 10,
    title: 'Aether 1',
    description: 'High-fidelity audio systems with neural core integration.',
    tech: ['Three.js', 'Blender', 'Framer'],
    category: '3d',
    image: aether.src,
    link: 'https://www.aether1.ai/',
  },
  {
    id: 13,
    title: 'Cyphr Studio',
    description: 'Strategic creative hub for fan engagement and data-driven growth.',
    tech: ['Three.js', 'React'],
    category: '3d',
    image: cyphr.src,
    link: 'https://www.cyphr.studio/',
  },
];

const milestones = [
  {
    year: '2024',
    title: 'Company Founded',
    description: 'Began our journey as a dedicated web development agency.',
    icon: Rocket,
    color: 'text-brand-cyan',
  },
  {
    year: '2025',
    title: 'First Major Launch',
    description: 'Delivered our first large-scale enterprise web application.',
    icon: Globe,
    color: 'text-brand-fuchsia',
  },
  {
    year: '2025',
    title: 'AI Integration',
    description: 'Started offering custom AI and automation tools.',
    icon: Zap,
    color: 'text-brand-violet',
  },
  {
    year: '2026',
    title: 'Global Growth',
    description: 'Partnering with top-tier businesses worldwide.',
    icon: Target,
    color: 'text-brand-cyan',
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  const [sliderRef, slider] = useKeenSlider({
    loop: true,
    slides: { perView: 1, spacing: 32 },
    breakpoints: {
      '(min-width: 1024px)': { slides: { perView: 3, spacing: 32 } },
    },
  });

  const portfolioSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'name': 'Vidhyonix Case Studies & Portfolio',
    'description': 'A showcase of software systems, custom websites, SaaS architectures, and AI integrations built by Vidhyonix.',
    'url': 'https://vidhyonix.com/portfolio',
    'numberOfItems': 7,
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'item': {
          '@type': 'CreativeWork',
          'name': 'Madam Jan',
          'url': 'https://madamjanindia.com/',
          'description': 'Design-forward homeware brand built on Shopify with dynamic Three.js interactions.'
        }
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'item': {
          '@type': 'CreativeWork',
          'name': 'Evitavonni',
          'url': 'https://www.evitavonni.com/',
          'description': 'Luxury fashion e-commerce portfolio and couture showpiece utilizing GSAP.'
        }
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'item': {
          '@type': 'CreativeWork',
          'name': 'Pali Yoga',
          'url': 'https://www.pali.yoga/',
          'description': 'Digital booking space and wellness platform optimized on WordPress.'
        }
      },
      {
        '@type': 'ListItem',
        'position': 4,
        'item': {
          '@type': 'CreativeWork',
          'name': 'Abundish',
          'url': 'https://staging.abundish.com/',
          'description': 'Real-time logistics platform and delivery dashboard built on Next.js, Nest.js, and Redis.'
        }
      },
      {
        '@type': 'ListItem',
        'position': 5,
        'item': {
          '@type': 'CreativeWork',
          'name': 'Sasco Student Living',
          'url': 'https://vidhyonix.com/case-studies/sasco-student-living',
          'description': 'Student housing portal with interactive room category visualizer and digital lease onboarding workflows.'
        }
      },
      {
        '@type': 'ListItem',
        'position': 6,
        'item': {
          '@type': 'CreativeWork',
          'name': 'Aether 1',
          'url': 'https://www.aether1.ai/',
          'description': 'High-fidelity audio platform showing 3D interactive renders built with Three.js.'
        }
      },
      {
        '@type': 'ListItem',
        'position': 7,
        'item': {
          '@type': 'CreativeWork',
          'name': 'Cyphr Studio',
          'url': 'https://www.cyphr.studio/',
          'description': 'Creative production hub for fan engagement, custom metrics, and web experiences.'
        }
      }
    ]
  };

  return (
    <main className="relative min-h-screen bg-brand-dark overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      {/* Background Visual System */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03] bg-ai-grid bg-repeat" />
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-brand-cyan/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-brand-fuchsia/5 rounded-full blur-[150px]" />
      </div>

      <Header />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 z-10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-sm font-medium mb-8"
          >
            <Sparkles size={14} />
            <span>Our Work</span>
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-heading font-extrabold text-white mb-8">
            Featured <span className="ai-gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Take a look at some of the best websites, applications, and digital experiences we have built for our clients.
          </p>
        </div>
      </section>

      {/* Interactive Process Slider */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-white mb-4">The Vidhyonix <span className="ai-gradient-text">Transformation</span></h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Drag the slider to see how we upgrade legacy systems into high-performance digital ecosystems.</p>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      {/* Featured Slider */}
      <section className="py-20 z-10 relative">
        <div className="container mx-auto px-4 mb-12 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white uppercase tracking-tighter flex items-center gap-3">
            <Zap size={20} className="text-brand-fuchsia" />
            CASE STUDIES
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => slider.current?.prev()}
              aria-label="Previous slide"
              className="p-2 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all"
            >
              <ArrowRight className="rotate-180" size={20} />
            </button>
            <button
              onClick={() => slider.current?.next()}
              aria-label="Next slide"
              className="p-2 rounded-full border border-white/10 hover:bg-white/5 text-white transition-all"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div ref={sliderRef} className="keen-slider px-4">
          {projects.map((p) => (
            <div key={p.id} className="keen-slider__slide">
              <motion.div
                className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/5 group"
                whileHover={{ scale: 0.98 }}
                transition={{ duration: 0.5 }}
              >
                <Image src={p.image} alt={p.title} fill className="object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="text-brand-cyan font-bold text-xs tracking-widest uppercase mb-2">CASE STUDY #{p.id}</div>
                  <h3 className="text-3xl font-heading font-bold text-white mb-2">{p.title}</h3>
                  <p className="text-slate-300 text-sm line-clamp-1">{p.description}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Grid with Filter */}
      <section className="py-32 z-10 relative bg-brand-dark/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <h2 className="text-4xl font-heading font-bold text-white">All <span className="text-brand-cyan">Projects</span></h2>

            <div className="flex gap-2 p-1 rounded-2xl bg-white/5 border border-white/5">
              {['all', 'web', '3d', 'marketing'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    "px-6 py-2 rounded-xl text-sm font-bold transition-all uppercase tracking-widest",
                    filter === cat ? "bg-white text-black" : "text-white/40 hover:text-white"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p, i) => (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative glass-morphism p-8 rounded-[2.5rem] border border-white/5 hover:border-white/20 transition-all duration-500"
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 border border-white/5">
                    <Image src={p.image} alt={p.title} fill className="object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
                    {'isLiveDemo' in p && p.isLiveDemo && (
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        <span>Live Demo</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-heading font-bold text-white group-hover:text-brand-cyan transition-colors">{p.title}</h3>
                      <Link href={p.link} target="_blank" aria-label={`Visit external website for ${p.title}`}>
                        <ExternalLink size={20} className="text-white/20 hover:text-brand-cyan transition-colors" />
                      </Link>
                    </div>

                    <p className="text-slate-400 text-sm leading-relaxed">{p.description}</p>

                    <div className="flex flex-wrap gap-2 pt-4">
                      {p.tech.map(t => (
                        <span key={t} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold text-white/50 tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* History/Milestones Section */}
      <section className="py-32 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-fuchsia/10 border border-brand-fuchsia/20 text-brand-fuchsia text-sm font-medium mb-6">
              <History size={14} />
              <span>Our Story</span>
            </div>
            <h2 className="text-4xl font-heading font-bold text-white">The <span className="ai-gradient-text">Vidhyonix</span> Journey</h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />

            <div className="space-y-24">
              {milestones.map((m, i) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={m.title}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={cn(
                      "relative flex flex-col md:flex-row gap-8 items-center",
                      i % 2 === 1 && "md:flex-row-reverse"
                    )}
                  >
                    <div className="flex-1 text-center md:text-left">
                      <div className={cn("text-5xl font-heading font-bold mb-4 opacity-20", m.color.replace('text', 'text-shadow'))}>
                        {m.year}
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-white mb-2">{m.title}</h3>
                      <p className="text-slate-500 max-w-sm mx-auto md:mx-0">{m.description}</p>
                    </div>

                    <div className="relative">
                      <div className="absolute inset-0 bg-brand-cyan/20 blur-xl scale-150 rotate-45" />
                      <div className={cn("relative w-24 h-24 rounded-3xl glass-morphism border border-white/10 flex items-center justify-center", m.color)}>
                        <Icon size={40} />
                      </div>
                    </div>

                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Partnership CTA Banner */}
      <section className="py-24 bg-brand-dark/30 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-heading font-bold text-white mb-4">Have a Product Idea?</h3>
          <p className="text-slate-400 max-w-xl mx-auto mb-8">
            We partner with entrepreneurs, startups, and product leaders to design, build, and deploy premium software and AI digital products.
          </p>
          <Link
            href="/partner-with-us"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-brand-cyan to-brand-violet text-brand-dark hover:text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_30px_rgba(124,58,237,0.4)]"
          >
            Let's Build Together <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}