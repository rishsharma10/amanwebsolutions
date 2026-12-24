'use client';

import React, { useState } from 'react';
import { Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function MaharashtraClinicForm() {
  const [clinicName, setClinicName] = useState('');
  const [city, setCity] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [currentWebsite, setCurrentWebsite] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const buildWhatsAppUrl = () => {
    const msg = `Hi Vidhyonix, I want a compliance-ready website for my clinic.\nClinic Name: ${clinicName || 'Not specified'}\nCity: ${city || 'Maharashtra'}\nPhone/WhatsApp: ${whatsapp || 'Not specified'}\nEmail: ${email || 'Not specified'}\nCurrent Website: ${currentWebsite || 'None'}`;
    return `https://wa.me/918770283188?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    setErrorMsg('');
    if (!clinicName.trim() || !city.trim() || !whatsapp.trim() || !email.trim()) {
      setErrorMsg('Please fill in Clinic Name, City, Phone/WhatsApp, and Email.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clinicName.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          interest: 'Maharashtra Clinic Compliance Website',
          city: city.trim(),
          notes: `Current Website: ${currentWebsite.trim() || 'None'}`,
          source: '/clinic-website-maharashtra',
          company_website: honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit request.');
      }

      setStatus('success');
      trackEvent('form_submit', { form: 'maharashtra_clinic', city: city.trim() });
    } catch (err: any) {
      setErrorMsg(err?.message || 'Something went wrong. Please try WhatsApp.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="p-7 rounded-3xl bg-emerald-500/10 border border-emerald-400/30 space-y-4 text-center">
        <CheckCircle2 size={36} className="text-emerald-400 mx-auto" />
        <h3 className="text-xl font-heading font-bold text-white">
          Request Received for {clinicName}!
        </h3>
        <p className="text-sm text-slate-300">
          We sent a confirmation to <strong className="text-white">{email}</strong> and our team will reach out on WhatsApp within a few hours.
        </p>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-sm"
        >
          <MessageCircle size={16} />
          <span>Also Send on WhatsApp Now</span>
        </a>
      </div>
    );
  }

  return (
    <form
      id="clinic-quote-form"
      onSubmit={handleSubmit}
      className="p-7 rounded-3xl bg-white/[0.04] border border-white/15 space-y-4"
    >
      <div className="space-y-1">
        <h3 className="text-xl font-heading font-bold text-white">
          Get Your Free Clinic Website Quote
        </h3>
        <p className="text-xs text-slate-400">
          Submit your clinic details or send directly on WhatsApp (+91 87702 83188).
        </p>
      </div>

      {/* Honeypot */}
      <input
        type="text"
        name="company_website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Clinic / Hospital Name *
          </label>
          <input
            type="text"
            required
            value={clinicName}
            onChange={(e) => setClinicName(e.target.value)}
            placeholder="e.g. Sahyadri Polyclinic"
            className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">City *</label>
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Pune, Mumbai, Nashik"
            className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="e.g. 9876543210"
            className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Email *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="e.g. clinic@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-300 mb-1">
          Current Website? (Optional)
        </label>
        <input
          type="text"
          value={currentWebsite}
          onChange={(e) => setCurrentWebsite(e.target.value)}
          placeholder="e.g. https://... or No website yet"
          className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
        />
      </div>

      {status === 'error' && errorMsg && (
        <div className="flex items-center gap-2 text-xs text-rose-400">
          <AlertCircle size={14} />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-brand-cyan to-emerald-400 text-brand-dark font-heading font-extrabold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Send size={15} />
          <span>{status === 'submitting' ? 'Sending...' : 'Get Free Quote'}</span>
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'clinic_form_whatsapp' })}
          className="py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-sm flex items-center justify-center gap-2"
        >
          <MessageCircle size={16} />
          <span>1-Click WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
