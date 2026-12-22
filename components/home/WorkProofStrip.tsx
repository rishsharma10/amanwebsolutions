'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

const clientWork = [
  {
    name: 'Wicker Vibes',
    desc: 'Premium outdoor furniture catalogue website, New Delhi',
    url: 'https://wickervibes.com',
    domain: 'wickervibes.com',
    image: '/images/work/wickervibes.jpg',
  },
  {
    name: 'Nirakt',
    desc: 'Mobile-friendly eCommerce store with smooth checkout',
    url: 'https://nirakt.com',
    domain: 'nirakt.com',
    image: '/images/work/nirakt.jpg',
  },
  {
    name: 'Madam Jan',
    desc: 'Custom Shopify store with interactive 3D product view',
    url: 'https://madamjanindia.com',
    domain: 'madamjanindia.com',
    image: '/images/work/madamjan.jpg',
  },
  {
    name: 'SkillyTalk',
    desc: 'AI interview platform built by our team',
    url: 'https://skillytalk.com',
    domain: 'skillytalk.com',
    image: '/images/work/skillytalk.jpg',
  },
];

export default function WorkProofStrip() {
  return (
    <section id="work" className="py-20 bg-brand-dark border-t border-white/10 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <span className="text-brand-cyan text-xs font-mono uppercase tracking-widest font-bold">
            Live Client Work
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white tracking-tight">
            Recent work for real businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clientWork.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-cyan/40 overflow-hidden flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden border-b border-white/10">
                  <Image
                    src={item.image}
                    alt={`${item.name} — ${item.desc}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-lg font-heading font-bold text-white">{item.name}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>

              <div className="px-5 pb-5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('cta_click', { location: 'work_strip', label: item.name })}
                  className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-brand-cyan hover:text-white transition-colors"
                >
                  <span>Visit Live Site ({item.domain})</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
