'use client';

import React, { useState } from 'react';
import { MessageCircle, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface QuoteFormProps {
  defaultInterest?: string;
  source?: string;
  compact?: boolean;
}

export default function QuoteForm({
  defaultInterest = 'Business Website',
  source = 'homepage',
  compact = false,
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [interest, setInterest] = useState(defaultInterest);
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    trackEvent('form_submit', { location: source, interest });

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          whatsapp,
          interest,
          city,
          notes,
          source,
          company_website: companyWebsite,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setSubmitted(true);
      trackEvent('lead_generated', { location: source, interest, city });

      // Fire Meta Pixel Lead event if present
      if (typeof window !== 'undefined' && typeof (window as any).fbq === 'function') {
        (window as any).fbq('track', 'Lead', {
          content_name: interest,
          city,
        });
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please message us on WhatsApp.');
      trackEvent('form_error', { location: source });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 size={30} />
        </div>
        <h3 className="text-2xl font-heading font-bold text-white">
          Thanks! Your quote request has been sent.
        </h3>
        <p className="text-sm text-slate-300 max-w-md mx-auto">
          We&apos;ve received your details on email and will reply within a few working hours.
        </p>
        <div className="pt-2">
          <a
            href={`https://wa.me/918770283188?text=${encodeURIComponent(
              `Hi Vidhyonix, my name is ${name} from ${city}. I want a free quote for: ${interest}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: `${source}_post_submit` })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/40 text-white font-heading font-bold text-xs transition-all"
          >
            <MessageCircle size={16} className="text-[#25D366]" />
            <span>Prefer WhatsApp? Chat with us separately</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-xl space-y-4 shadow-2xl"
    >
      {/* Honeypot field (hidden from human users) */}
      <input
        type="text"
        name="company_website"
        value={companyWebsite}
        onChange={(e) => setCompanyWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="quote-name" className="text-xs font-semibold text-slate-300 block">
            Your name *
          </label>
          <input
            id="quote-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aman Sharma"
            className="w-full px-4 py-3 rounded-xl bg-brand-dark/90 border border-white/15 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-brand-cyan transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quote-email" className="text-xs font-semibold text-slate-300 block">
            Email address *
          </label>
          <input
            id="quote-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. you@business.com"
            className="w-full px-4 py-3 rounded-xl bg-brand-dark/90 border border-white/15 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-brand-cyan transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quote-whatsapp" className="text-xs font-semibold text-slate-300 block">
            WhatsApp / Phone *
          </label>
          <input
            id="quote-whatsapp"
            type="tel"
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="e.g. +91 98765 43210"
            className="w-full px-4 py-3 rounded-xl bg-brand-dark/90 border border-white/15 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-brand-cyan transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="quote-interest" className="text-xs font-semibold text-slate-300 block">
            {compact ? 'Business type / I want *' : 'I want *'}
          </label>
          <select
            id="quote-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-brand-dark/90 border border-white/15 text-white text-sm focus:outline-none focus:border-brand-cyan transition-colors"
          >
            <option value="Business Website">Business Website</option>
            <option value="Online Store">Online Store (eCommerce)</option>
            <option value="Custom Software or AI">Custom Software or AI</option>
            <option value="Not sure">Not sure — help me decide</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quote-city" className="text-xs font-semibold text-slate-300 block">
            City *
          </label>
          <input
            id="quote-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Mohali / Chandigarh"
            className="w-full px-4 py-3 rounded-xl bg-brand-dark/90 border border-white/15 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-brand-cyan transition-colors"
          />
        </div>
      </div>

      {!compact && (
        <div className="space-y-1.5">
          <label htmlFor="quote-notes" className="text-xs font-semibold text-slate-300 block">
            Anything we should know? <span className="text-slate-500 font-normal">(optional)</span>
          </label>
          <input
            id="quote-notes"
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Need a 5-page website for my clinic or 40-product store"
            className="w-full px-4 py-3 rounded-xl bg-brand-dark/90 border border-white/15 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-brand-cyan transition-colors"
          />
        </div>
      )}

      {error && (
        <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-2.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-violet hover:from-cyan-400 hover:to-violet-500 text-brand-dark font-heading font-extrabold text-base flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(34,211,238,0.3)] transition-all disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send size={18} />
            <span>Send &amp; Get Free Quote</span>
          </>
        )}
      </button>

      <p className="text-center text-xs text-slate-400 pt-1">
        Or chat now on WhatsApp →{' '}
        <a
          href="https://wa.me/918770283188?text=Hi%20Vidhyonix%2C%20I%20want%20a%20free%20quote%20for%20my%20business%20website%2Fstore."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: `${source}_form_footer` })}
          className="text-[#25D366] font-bold hover:underline"
        >
          +91 87702 83188
        </a>
      </p>
    </form>
  );
}
