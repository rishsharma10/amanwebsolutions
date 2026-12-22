'use client';

import React from 'react';
import {
  ShoppingBag, Gem, UtensilsCrossed, Stethoscope,
  GraduationCap, Building2, Armchair, Rocket
} from 'lucide-react';

const tiles = [
  { label: 'Retail & D2C brands', icon: ShoppingBag },
  { label: 'Jewellery & fashion', icon: Gem },
  { label: 'Restaurants & cafés', icon: UtensilsCrossed },
  { label: 'Clinics & salons', icon: Stethoscope },
  { label: 'Coaching & institutes', icon: GraduationCap },
  { label: 'Real estate', icon: Building2 },
  { label: 'Furniture & homeware', icon: Armchair },
  { label: 'Startups needing an MVP', icon: Rocket },
];

export default function WhoWeHelp() {
  return (
    <section className="py-16 bg-white/[0.02] border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-2xl md:text-4xl font-heading font-extrabold text-white tracking-tight">
            Built for businesses that sell, book and serve customers
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {tiles.map((tile) => {
            const Icon = tile.icon;
            return (
              <div
                key={tile.label}
                className="p-4 sm:p-5 rounded-2xl bg-brand-dark border border-white/10 hover:border-brand-cyan/30 flex items-center gap-3 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 text-brand-cyan flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-200 leading-snug">
                  {tile.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
