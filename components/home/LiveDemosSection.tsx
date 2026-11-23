'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink, Sparkles, Coffee, ShoppingCart, Bot, ArrowRight,
  CheckCircle2, Zap, Smartphone, ShieldCheck, Cpu, Play, Eye, Flame, Layers
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import { demoPlatforms, DemoPlatform } from '@/lib/demosData';

export default function LiveDemosSection() {
  const [selectedDemo, setSelectedDemo] = useState<string>('cafe');
  const activeDemo = demoPlatforms.find((d) => d.id === selectedDemo) || demoPlatforms[0];

  return (
    <section className="relative py-24 md:py-32 bg-brand-dark overflow-hidden border-t border-b border-white/10" id="live-demos">
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-ai-grid bg-repeat" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-cyan/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-20 right-10 w-[500px] h-[500px] bg-brand-violet/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-14 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs md:text-sm font-mono uppercase tracking-wider mb-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Live Interactive Product Demos · Test Live in Browser</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white tracking-tight leading-tight mb-5"
          >
            Don&apos;t Just Take Our Word for It.{' '}
            <span className="bg-gradient-to-r from-brand-cyan via-brand-violet to-brand-fuchsia bg-clip-text text-transparent">
              Test Our Live Platforms.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto"
          >
            We don&apos;t just design mockups — we build, host, and scale production systems. Explore our 3 fully operational demo platforms spanning Hospitality Tech, Next-Gen E-Commerce, and Autonomous Voice AI.
          </motion.p>
        </div>

        {/* 3-Platform Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-12">
          {demoPlatforms.map((demo) => {
            const Icon = demo.icon;
            const isSelected = demo.id === selectedDemo;
            return (
              <button
                key={demo.id}
                onClick={() => {
                  setSelectedDemo(demo.id);
                  trackEvent('demo_tab_click', { demo_id: demo.id, demo_name: demo.name });
                }}
                className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl font-heading font-semibold text-sm transition-all duration-300 border ${isSelected
                  ? 'bg-white/10 border-white/30 text-white shadow-[0_0_25px_rgba(255,255,255,0.1)] scale-105'
                  : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                  }`}
              >
                <div className={`p-2 rounded-xl ${isSelected ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'}`}>
                  <Icon size={18} />
                </div>
                <div className="text-left">
                  <div className="font-bold">{demo.name}</div>
                  <div className="text-[11px] text-slate-400 font-normal">{demo.category}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Demo Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDemo.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className={`rounded-3xl border ${activeDemo.borderColor} bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-6 md:p-10 lg:p-12 backdrop-blur-xl relative overflow-hidden shadow-2xl`}
          >
            {/* Top Bar inside Card */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
              <div className="flex items-center gap-4">
                {activeDemo.logoUrl ? (
                  <div className="relative w-16 h-12 md:w-20 md:h-14 flex-shrink-0">
                    <Image
                      src={activeDemo.logoUrl}
                      alt={`${activeDemo.name} Logo`}
                      fill
                      className="object-contain drop-shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                    />
                  </div>
                ) : (
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${activeDemo.badgeBg}`}>
                    <activeDemo.icon size={24} />
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
                      {activeDemo.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Live Demo Online
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 font-medium">
                    {activeDemo.tagline} · <span className="font-mono text-xs text-brand-cyan">{activeDemo.demoUrl.replace('https://', '')}</span>
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeDemo.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('launch_live_demo_click', { platform: activeDemo.name, url: activeDemo.demoUrl, location: 'home_showcase' })}
                  className="px-6 py-3.5 bg-white text-brand-dark rounded-xl font-heading font-bold text-sm hover:bg-brand-cyan hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink size={16} />
                </a>
                <Link
                  href={activeDemo.internalPath}
                  onClick={() => trackEvent('view_demo_specs_click', { platform: activeDemo.name, path: activeDemo.internalPath })}
                  className="px-5 py-3.5 rounded-xl border border-white/20 bg-white/5 text-white font-heading font-semibold text-sm hover:bg-white/10 hover:border-white/40 transition-all flex items-center gap-2"
                >
                  <span>View Architecture &amp; Specs</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Main Content Grid: Left Details & Right Interactive Sandbox Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column (Details, Metrics, Features) */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h4 className="text-xl md:text-2xl font-heading font-bold text-white mb-3">
                    {activeDemo.headline}
                  </h4>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {activeDemo.description}
                  </p>
                </div>

                {/* 4 Performance Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2">
                  {activeDemo.metrics.map((m, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-center">
                      <div className="text-xl md:text-2xl font-black font-heading text-white">
                        {m.value}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 mt-1 uppercase tracking-wider">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Feature Checklist */}
                <div className="space-y-2.5 pt-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
                    Key Platform Capabilities
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeDemo.keyFeatures.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-200">
                        <CheckCircle2 size={16} className={`flex-shrink-0 mt-0.5 ${activeDemo.accentColor}`} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono mr-1">Stack:</span>
                  {activeDemo.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Visual Sandbox / Mockup Window */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-white/15 bg-slate-950/80 p-4 md:p-6 shadow-2xl relative overflow-hidden group">
                  {/* Browser Bar */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 text-xs text-slate-400 font-mono">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300 truncate max-w-[220px] md:max-w-[320px]">
                      {activeDemo.demoUrl}
                    </div>
                    <a
                      href={activeDemo.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                      title="Open in new tab"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  {/* Interactive Visual Preview by Type */}
                  {activeDemo.id === 'cafe' && (
                    <div className="space-y-4">
                      <div className="relative h-64 md:h-72 rounded-xl overflow-hidden bg-slate-900 border border-white/10 flex flex-col justify-between p-6 bg-cover bg-center" style={{ backgroundImage: "url('/assets/cafe/hero.png')" }}>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30" />

                        {/* Top corner: Official Logo */}
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="relative w-28 h-16 md:w-36 md:h-20 drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]">
                            <Image
                              src="/assets/cafe/vidhyonix-cafe-logo.png"
                              alt="Vidhyonix Café Official Logo"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-mono">
                            <span>cafe.vidhyonix.com</span>
                          </div>
                        </div>

                        <div className="relative z-10 space-y-2">
                          <h5 className="text-xl font-bold text-white">
                            Sub-Second Table Menu &amp; Instant Kitchen Relay
                          </h5>
                          <p className="text-xs text-slate-300 line-clamp-2">
                            Simulate customer ordering, live cart calculation, table numbering, and instant kitchen ticket generation without downloading an app.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-amber-400 font-bold">Step 1</div>
                          <div className="text-slate-400 text-[10px]">Scan QR Code</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-amber-400 font-bold">Step 2</div>
                          <div className="text-slate-400 text-[10px]">Add to Cart &amp; Pay</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-amber-400 font-bold">Step 3</div>
                          <div className="text-slate-400 text-[10px]">Live Kitchen Status</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeDemo.id === 'ecommerce' && (
                    <div className="space-y-4">
                      <div className="relative h-64 md:h-72 rounded-xl overflow-hidden bg-slate-900 border border-white/10 flex flex-col justify-between p-6 bg-gradient-to-br from-slate-900 via-emerald-950/40 to-slate-900">
                        <div className="absolute inset-0 opacity-20 bg-ai-grid" />

                        {/* Top row: Official Logo and status */}
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="relative w-36 h-12 md:w-44 md:h-14 drop-shadow-[0_0_20px_rgba(52,211,153,0.5)]">
                            <Image
                              src="/assets/ecommerce/vidhyonix-ecommerce-logo-darkmode.png"
                              alt="Vidhyonix Ecommerce Official Logo"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono">
                            <span>ecommerce.vidhyonix.com</span>
                          </div>
                        </div>

                        
                        {/* Top row: Official Logo and status */}
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="relative w-36 h-12 md:w-44 md:h-14 drop-shadow-[0_0_20px_rgba(52,211,153,0.5)]">
                            <Image
                              src="/assets/ecommerce/vidhyonix-ecommerce-logo-darkmode.png"
                              alt="Vidhyonix Ecommerce Official Logo"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono">
                            <span>ecommerce.vidhyonix.com</span>
                          </div>
                        </div>

                        <div className="relative z-10 space-y-2">
                          <h5 className="text-xl font-bold text-white">
                            Multi-Category Dynamic Catalog &amp; Drawer Cart
                          </h5>
                          <p className="text-xs text-slate-300 line-clamp-2">
                            Browse tech suites, studio hardware, IT devices, test real-time quantity increments, dynamic cart sliders, and frictionless checkout flows.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-emerald-400 font-bold">Sub-100ms</div>
                          <div className="text-slate-400 text-[10px]">Product Routing</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-emerald-400 font-bold">Instant Cart</div>
                          <div className="text-slate-400 text-[10px]">Zero Reload Drops</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-emerald-400 font-bold">Razorpay API</div>
                          <div className="text-slate-400 text-[10px]">Secure Payments</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeDemo.id === 'skillytalk' && (
                    <div className="space-y-4">
                      <div className="relative h-64 md:h-72 rounded-xl overflow-hidden bg-slate-900 border border-white/10 flex flex-col justify-between p-6 bg-gradient-to-br from-slate-900 via-brand-fuchsia/20 to-slate-900 font-mono">
                        <div className="absolute inset-0 opacity-30 bg-ai-grid" />

                        {/* Top row: Official Logo and status */}
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="relative w-12 h-12 md:w-14 md:h-14 drop-shadow-[0_0_20px_rgba(217,70,239,0.7)]">
                            <Image
                              src="/assets/skillytalk-logo.png"
                              alt="SkillyTalk Official Logo"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-fuchsia/20 border border-brand-fuchsia/40 text-brand-fuchsia text-[11px] font-mono">
                            <span>skillytalk.com</span>
                          </div>
                        </div>


                        {/* Top row: Official Logo and status */}
                        <div className="relative z-10 flex items-center justify-between">
                          <div className="relative w-12 h-12 md:w-14 md:h-14 drop-shadow-[0_0_20px_rgba(217,70,239,0.7)]">
                            <Image
                              src="/assets/skillytalk-logo.png"
                              alt="SkillyTalk Official Logo"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-fuchsia/20 border border-brand-fuchsia/40 text-brand-fuchsia text-[11px] font-mono">
                            <span>skillytalk.com</span>
                          </div>
                        </div>

                        <div className="relative z-10 space-y-2">
                          <div className="text-white text-xs space-y-1">
                            <div className="text-brand-cyan">&gt; INITIALIZING_NEURAL_VOICE_AGENT...</div>
                            <div className="text-slate-300">&gt; CANDIDATE_CONNECTED: Real-time Audio Stream</div>
                            <div className="text-emerald-400">&gt; LATENCY_MEASUREMENT: 580ms [ULTRA_FAST]</div>
                          </div>
                          <div className="pt-2">
                            <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                              <span>Skill Proficiency Scoring</span>
                              <span className="text-brand-cyan font-bold">96.8%</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-brand-cyan to-brand-fuchsia w-[96.8%]" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-brand-cyan font-bold">&lt; 650ms</div>
                          <div className="text-slate-400 text-[10px]">Voice Latency</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-brand-fuchsia font-bold">Anti-Bias</div>
                          <div className="text-slate-400 text-[10px]">Standardized Score</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                          <div className="text-brand-cyan font-bold">PDF Scorecard</div>
                          <div className="text-slate-400 text-[10px]">Instant Generation</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bottom Direct CTA */}
                  <div className="pt-3 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      Fully responsive for mobile, tablet, and desktop
                    </span>
                    <a
                      href={activeDemo.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-white hover:text-brand-cyan transition-colors flex items-center gap-1"
                    >
                      <span>Open {activeDemo.name} in full screen</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Banner for Prospective Clients */}
        <div className="mt-14 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-white/[0.04] via-brand-cyan/5 to-white/[0.04] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg md:text-xl font-heading font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Sparkles size={18} className="text-brand-cyan" />
              <span>Need a custom platform engineered with these exact capabilities?</span>
            </h4>
            <p className="text-sm text-slate-400 max-w-2xl">
              We engineer whitelabel solutions, custom fullstack applications, and specialized AI workflows tailored to your brand, integrations, and business metrics.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/demos"
              onClick={() => trackEvent('view_all_demos_click', { location: 'live_demos_footer' })}
              className="px-5 py-3 rounded-xl border border-white/20 bg-white/5 text-white font-heading font-bold text-xs hover:bg-white/10 transition-all"
            >
              Explore All 3 Demos Hub
            </Link>
            <Link
              href="/contact"
              onClick={() => trackEvent('discuss_custom_build_click', { location: 'live_demos_footer' })}
              className="px-5 py-3 rounded-xl bg-brand-cyan text-brand-dark font-heading font-bold text-xs hover:bg-cyan-300 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
            >
              <span>Discuss Custom Build</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
