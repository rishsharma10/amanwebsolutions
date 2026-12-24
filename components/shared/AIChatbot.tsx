'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Send,
  Check,
  MessageCircle,
  Calendar,
  ExternalLink,
  Mic,
  Minus,
  Mail,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import VidhyonixAILogo from '@/components/shared/VidhyonixAILogo';

interface QuoteEstimate {
  packageName: string;
  price: string;
  inclusions: string[];
  timelineNote: string;
  demoLabel?: string;
  demoHref?: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  quote?: QuoteEstimate;
  askWhatsAppAfterQuote?: boolean;
}

type QualStep = 0 | 1 | 2 | 3 | 4 | 5; // 1..4 = scope, quote shown at 4->5, 5 = optional Name+WhatsApp to send quote

interface QualData {
  businessType: string;
  city: string;
  need: string;
  timeline: string;
  name: string;
  email: string;
  whatsapp: string;
}

const QUICK_REPLIES = [
  'Get Free Quote',
  'Online store',
  'See demos',
  'Book a call',
];

const NEED_OPTIONS = ['Business Website', 'Online Store', 'Website + Store', 'AI / Custom Software'];
const TIMELINE_OPTIONS = ['ASAP (This week)', 'Within 2–4 weeks', 'Just exploring'];

const LINK_TOKEN_REGEX =
  /(\[[^\]]+\]\((?:https?:\/\/[^\s)]+|\/[a-zA-Z][a-zA-Z0-9-_/?=&]*)\)|https?:\/\/[^\s<>()]+|(?<![\w:/])\/[a-zA-Z][a-zA-Z0-9-_/?=&]*)/g;

function renderChatContent(content: string): React.ReactNode {
  if (!content) return null;
  const parts = content.split(LINK_TOKEN_REGEX);

  return parts.map((part, idx) => {
    if (!part) return null;

    // 1. Markdown link: [label](url)
    const mdMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (mdMatch) {
      const [, label, rawUrl] = mdMatch;
      return (
        <a
          key={idx}
          href={rawUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-cyan underline underline-offset-2 hover:text-cyan-300 font-semibold break-words"
        >
          {label}
        </a>
      );
    }

    // 2. Bare https:// URL or /path (strip trailing punctuation like .,;:)
    if (/^(https?:\/\/|\/[a-zA-Z])/.test(part)) {
      const cleanMatch = part.match(/^(.*?)([.,!?;:]+)?$/);
      const url = cleanMatch ? cleanMatch[1] : part;
      const trailing = cleanMatch?.[2] || '';
      return (
        <React.Fragment key={idx}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-cyan underline underline-offset-2 hover:text-cyan-300 font-semibold break-all"
          >
            {url}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function computeQuote(data: QualData): QuoteEstimate {
  const lowerBiz = data.businessType.toLowerCase();
  const lowerNeed = data.need.toLowerCase();

  let demoLabel: string | undefined;
  let demoHref: string | undefined;
  if (
    lowerBiz.includes('clinic') ||
    lowerBiz.includes('hospital') ||
    lowerBiz.includes('doctor') ||
    lowerBiz.includes('health') ||
    lowerBiz.includes('dental') ||
    lowerBiz.includes('medical')
  ) {
    demoLabel = 'Try Healthcare Demo';
    demoHref = '/demos/healthcare';
  } else if (lowerBiz.includes('cafe') || lowerBiz.includes('restaurant') || lowerBiz.includes('food')) {
    demoLabel = 'Try Cafe Demo';
    demoHref = '/demos/cafe';
  } else if (lowerBiz.includes('staff') || lowerBiz.includes('hr') || lowerBiz.includes('recruit') || lowerNeed.includes('ai')) {
    demoLabel = 'Try SkillyTalk Demo';
    demoHref = '/demos/skillytalk';
  } else if (lowerNeed.includes('store') || lowerBiz.includes('boutique') || lowerBiz.includes('retail') || lowerBiz.includes('shop')) {
    demoLabel = 'Try Store Demo';
    demoHref = '/demos/ecommerce';
  }

  if (
    lowerNeed.includes('ai') ||
    lowerNeed.includes('custom') ||
    lowerBiz.includes('saas') ||
    lowerBiz.includes('software') ||
    lowerBiz.includes('app')
  ) {
    return {
      packageName: 'Custom Software & AI Solution',
      price: 'Free Custom Quote',
      inclusions: [
        'Custom React/Next.js or AI agent workflow',
        'API integrations & human fallback',
        'Full code & IP ownership',
      ],
      timelineNote: 'Exact pricing & timeline shared after reviewing your query.',
      demoLabel: demoLabel || 'Try SkillyTalk Demo',
      demoHref: demoHref || '/demos/skillytalk',
    };
  }

  if (lowerNeed.includes('store') && lowerNeed.includes('website')) {
    return {
      packageName: 'Growth Store (Best for Sellers)',
      price: 'Free Custom Quote',
      inclusions: [
        'Up to 100 products uploaded + categories & search',
        'UPI + card payments, coupons & WhatsApp reminders',
        'Google Business Profile + 30 days free support',
      ],
      timelineNote: 'Pricing discussed after your query · Exact quote in 24 hrs.',
      demoLabel: demoLabel || 'Try Store Demo',
      demoHref: demoHref || '/demos/ecommerce',
    };
  }

  if (lowerNeed.includes('store')) {
    return {
      packageName: 'Starter Store (eCommerce)',
      price: 'Free Custom Quote',
      inclusions: [
        'Up to 30 products uploaded + cart & checkout',
        'UPI + card payments & WhatsApp order button',
        'Training to add & manage products yourself',
      ],
      timelineNote: 'Pricing discussed after your query · Exact quote in 24 hrs.',
      demoLabel: demoLabel || 'Try Store Demo',
      demoHref: demoHref || '/demos/ecommerce',
    };
  }

  if (lowerNeed.includes('growth') || lowerBiz.includes('clinic') || lowerBiz.includes('salon') || lowerBiz.includes('coaching')) {
    return {
      packageName: 'Growth Website (Most Popular)',
      price: 'Free Custom Quote',
      inclusions: [
        'Up to 10 pages + service-wise SEO pages',
        'Booking/enquiry form with WhatsApp & email alerts',
        'Google Business Profile setup + 30 days free support',
      ],
      timelineNote: 'Pricing discussed after your query · Exact quote in 24 hrs.',
      demoLabel,
      demoHref,
    };
  }

  return {
    packageName: 'Starter Website',
    price: 'Free Custom Quote',
    inclusions: [
      'Up to 5 pages (Home, About, Services, Gallery, Contact)',
      'Mobile-first design + WhatsApp & click-to-call',
      'Google Maps, enquiry form & basic SEO',
    ],
    timelineNote: 'Pricing discussed after your query · Exact quote in 24 hrs.',
    demoLabel,
    demoHref,
  };
}

export default function AIChatbot() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [promptBubble, setPromptBubble] = useState<string | null>(null);
  const [promptDismissed, setPromptDismissed] = useState(false);
  const [hasPulsedOnce, setHasPulsedOnce] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hi! I'm Vidhyonix AI. Website, online store, or AI for your business — what are you planning?",
    },
  ]);
  const [input, setInput] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [qualStep, setQualStep] = useState<QualStep>(0);
  const [qualData, setQualData] = useState<QualData>({
    businessType: '',
    city: '',
    need: '',
    timeline: '',
    name: '',
    email: '',
    whatsapp: '',
  });
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [latestQuote, setLatestQuote] = useState<QuoteEstimate | null>(null);
  const [inlineName, setInlineName] = useState('');
  const [inlineEmail, setInlineEmail] = useState('');
  const [inlinePhone, setInlinePhone] = useState('');
  const [inlineError, setInlineError] = useState('');
  const [isSavingInline, setIsSavingInline] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [messages, qualStep, prefersReducedMotion]);

  // Subtle single pulse on initial mount
  useEffect(() => {
    const t = setTimeout(() => setHasPulsedOnce(true), 2200);
    return () => clearTimeout(t);
  }, []);

  // Proactive prompt after 15s or 50% scroll, + desktop exit-intent
  useEffect(() => {
    if (isOpen || promptDismissed) return;

    const alreadyPrompted =
      typeof window !== 'undefined' && sessionStorage.getItem('vidhyonix_ai_prompted');

    const triggerProactive = () => {
      if (typeof window !== 'undefined' && !sessionStorage.getItem('vidhyonix_ai_prompted')) {
        sessionStorage.setItem('vidhyonix_ai_prompted', '1');
        setPromptBubble('Need a website or store? Free quote in 1 minute →');
      }
    };

    const timer = !alreadyPrompted ? setTimeout(triggerProactive, 15000) : undefined;

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && window.scrollY / docHeight >= 0.5) {
        triggerProactive();
      }
    };

    const onMouseLeave = (e: MouseEvent) => {
      if (
        e.clientY <= 8 &&
        window.innerWidth >= 768 &&
        !sessionStorage.getItem('vidhyonix_ai_exit')
      ) {
        sessionStorage.setItem('vidhyonix_ai_exit', '1');
        setPromptBubble('Before you go — want a free quote on WhatsApp? →');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isOpen, promptDismissed]);

  const openChat = (fromPrompt = false) => {
    setIsOpen(true);
    setPromptBubble(null);
    trackEvent('chat_open', { source: fromPrompt ? 'proactive_prompt' : 'floating_button' });
  };

  const saveLeadToServer = async (data: QualData, quote: QuoteEstimate, allMessages: Message[]) => {
    if (honeypot) return;
    try {
      const transcript = allMessages
        .map((m) => `${m.role === 'user' ? 'Visitor' : 'Vidhyonix AI'}: ${m.content}`)
        .join('\n');

      await fetch('/api/chat-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          whatsapp: data.whatsapp,
          businessType: data.businessType,
          city: data.city,
          need: data.need,
          timeline: data.timeline,
          quoteShown: `${quote.packageName} (${quote.price})`,
          transcript,
          company_website: honeypot,
        }),
      });
      setLeadCaptured(true);
      trackEvent('chat_qualified', { need: data.need, city: data.city });
    } catch (err) {
      console.error('Failed to save chat lead:', err);
    }
  };

  const startQualification = (presetNeed?: string) => {
    if (presetNeed) {
      setQualData((prev) => ({ ...prev, need: presetNeed }));
    }
    setQualStep(1);
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content:
          'Sure! Answer 4 quick questions to see your exact package & price (skippable anytime):\n\nWhat type of business do you run? (e.g., boutique, clinic, cafe, salon, SaaS)',
      },
    ]);
  };

  const handleQualificationInput = async (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    const userMsg: Message = { role: 'user', content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');

    if (qualStep === 1) {
      setQualData((prev) => ({ ...prev, businessType: text }));
      setQualStep(2);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Which city is your business based in?' },
      ]);
      return;
    }

    if (qualStep === 2) {
      setQualData((prev) => ({ ...prev, city: text }));
      if (qualData.need) {
        setQualStep(4);
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: 'When are you hoping to launch?' },
        ]);
      } else {
        setQualStep(3);
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: 'What do you want to build?' },
        ]);
      }
      return;
    }

    if (qualStep === 3) {
      setQualData((prev) => ({ ...prev, need: text }));
      setQualStep(4);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'When are you hoping to launch?' },
      ]);
      return;
    }

    // Step 4 -> Show Quote BEFORE asking for phone!
    if (qualStep === 4) {
      const updatedData: QualData = { ...qualData, timeline: text };
      setQualData(updatedData);
      const quote = computeQuote(updatedData);
      setLatestQuote(quote);
      setQualStep(5);
      trackEvent('quote_shown', { package: quote.packageName });

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `Recommended package for ${updatedData.businessType} in ${updatedData.city}:`,
          quote,
          askWhatsAppAfterQuote: true,
        },
      ]);
      return;
    }

    // Step 5 -> Save Name + WhatsApp (even if user doesn't tap WhatsApp button)
    if (qualStep === 5) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Please use the quick form above to enter your Name & WhatsApp number (or tap Skip).',
        },
      ]);
    }
  };

  const handleInlineLeadSubmit = async (via: 'email' | 'whatsapp') => {
    setInlineError('');
    const cleanPhone = inlinePhone.replace(/[^\d+]/g, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!inlineName.trim() || inlineName.trim().length < 2) {
      setInlineError('Please enter your name.');
      return;
    }
    if (!inlineEmail.trim() || !emailRegex.test(inlineEmail.trim())) {
      setInlineError('Please enter a valid email address.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setInlineError('Please enter a valid WhatsApp number.');
      return;
    }

    setIsSavingInline(true);
    const finalData: QualData = {
      ...qualData,
      name: inlineName.trim(),
      email: inlineEmail.trim(),
      whatsapp: cleanPhone,
    };
    setQualData(finalData);
    setQualStep(0);

    const quote = latestQuote || computeQuote(finalData);
    const confirmMsg: Message = {
      role: 'assistant',
      content: `Done, ${finalData.name}! We sent your quote details to ${finalData.email} and saved your request. Our team will also reach out on ${finalData.whatsapp}.`,
    };
    const allMsgs = [...messages, confirmMsg];
    setMessages(allMsgs);
    await saveLeadToServer(finalData, quote, allMsgs);
    setIsSavingInline(false);

    if (via === 'whatsapp') {
      trackEvent('whatsapp_handoff', { package: quote.packageName });
      const summary = `Hi Vidhyonix, I used Vidhyonix AI.\nName: ${finalData.name}\nEmail: ${finalData.email}\nBusiness: ${finalData.businessType || 'Not specified'}\nCity: ${finalData.city || 'Not specified'}\nPackage: ${quote.packageName} (${quote.price})\nTimeline: ${finalData.timeline || 'To be confirmed'}`;
      window.open(
        `https://wa.me/918770283188?text=${encodeURIComponent(summary)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  const handleSend = async (rawText: string) => {
    const text = rawText.trim();
    if (!text) return;

    if (qualStep > 0) {
      await handleQualificationInput(text);
      return;
    }

    const lower = text.toLowerCase();
    if (lower === 'get free quote' || lower === 'website price') {
      setMessages((prev) => [...prev, { role: 'user', content: text }]);
      startQualification('Business Website');
      return;
    }
    if (lower === 'online store') {
      setMessages((prev) => [...prev, { role: 'user', content: text }]);
      startQualification('Online Store');
      return;
    }
    if (lower === 'see demos') {
      setMessages((prev) => [
        ...prev,
        { role: 'user', content: text },
        {
          role: 'assistant',
          content:
            'Try our 4 live demos:\n• Healthcare / Clinic: /demos/healthcare (healthcare.vidhyonix.com)\n• Cafe QR Ordering: /demos/cafe\n• eCommerce Store: /demos/ecommerce\n• SkillyTalk Voice AI: /demos/skillytalk\n\nWant a quote for something similar?',
        },
      ]);
      return;
    }
    if (lower === 'book a call') {
      trackEvent('book_call_click', { source: 'ai_chat_quick_reply' });
      setMessages((prev) => [
        ...prev,
        { role: 'user', content: text },
        {
          role: 'assistant',
          content:
            'Book a free 20-minute call at /book-a-call, or message us directly on WhatsApp (+91 87702 83188) for a same-day reply.',
        },
      ]);
      return;
    }

    const userMsg: Message = { role: 'user', content: text };
    const nextMsgs = [...messages, userMsg];
    setMessages(nextMsgs);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stream: true,
          messages: nextMsgs.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error('Failed to stream');
      }

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: data.response || 'Visit /get-quote for an instant quote.' },
        ]);
        return;
      }

      // Stream token-by-token
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = '';

      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);
      setIsLoading(false);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = {
            role: 'assistant',
            content: accumulated,
          };
          return updated;
        });
      }
    } catch (error) {
      console.error('Chat Error:', error);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Connection issue — please reach us on WhatsApp at +91 87702 83188 or visit /get-quote.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const buildWhatsAppHandoffUrl = (quote?: QuoteEstimate | null) => {
    const summary = quote
      ? `Hi Vidhyonix, I used Vidhyonix AI.\nName: ${qualData.name || 'Visitor'}\nBusiness: ${qualData.businessType || 'Not specified'}\nCity: ${qualData.city || 'Not specified'}\nPackage: ${quote.packageName} (${quote.price})\nTimeline: ${qualData.timeline || 'To be confirmed'}`
      : 'Hi Vidhyonix, I chatted with Vidhyonix AI and want a free quote for my business.';
    return `https://wa.me/918770283188?text=${encodeURIComponent(summary)}`;
  };

  return (
    <div className="fixed bottom-16 right-3 md:bottom-6 md:right-24 z-[60] flex flex-col items-end font-sans">
      {/* Proactive / Exit-Intent Prompt Bubble */}
      <AnimatePresence>
        {promptBubble && !isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 max-w-[270px] bg-slate-950/95 border border-brand-cyan/40 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl text-left relative"
          >
            <button
              type="button"
              onClick={() => {
                setPromptBubble(null);
                setPromptDismissed(true);
              }}
              aria-label="Dismiss prompt"
              className="absolute top-2 right-2 text-slate-400 hover:text-white"
            >
              <X size={13} />
            </button>
            <button
              type="button"
              onClick={() => openChat(true)}
              className="text-left pr-4 block w-full"
            >
              <span className="text-[10px] font-mono uppercase text-brand-cyan font-bold block mb-1">
                Vidhyonix AI
              </span>
              <span className="text-xs text-white font-medium leading-snug block">
                {promptBubble}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Panel: 380px desktop, full-height sheet mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 sm:static sm:mb-3 bg-[#0a0a0f]/95 border-0 sm:border sm:border-white/15 shadow-2xl rounded-none sm:rounded-[20px] w-full sm:w-[380px] h-full sm:h-[540px] sm:max-h-[calc(100vh-7rem)] flex flex-col overflow-hidden backdrop-blur-2xl z-[70]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900/90 via-violet-950/60 to-teal-950/60 px-4 py-3.5 border-b border-white/10 flex items-center justify-between backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <VidhyonixAILogo variant="badge" size={38} />
                <div>
                  <h4 className="text-white font-heading font-bold text-sm leading-tight">
                    Vidhyonix AI
                  </h4>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Online • replies instantly
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Minimise chat"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <Minus size={16} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Qualification Progress Dots */}
            {qualStep > 0 && (
              <div className="px-4 py-2 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((step) => (
                    <span
                      key={step}
                      className={`h-1.5 rounded-full transition-all ${
                        step <= qualStep ? 'w-5 bg-brand-cyan' : 'w-2 bg-white/20'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-[10px] font-mono text-slate-400">
                    Step {qualStep}/5
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQualStep(0);
                    setMessages((prev) => [
                      ...prev,
                      { role: 'assistant', content: 'Skipped! Ask me anything about Vidhyonix.' },
                    ]);
                  }}
                  className="text-[11px] text-slate-400 hover:text-white underline"
                >
                  Skip
                </button>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-2.5"
                >
                  <div
                    className={cn(
                      'max-w-[88%] rounded-[16px] px-4 py-3 text-[15px] leading-relaxed',
                      msg.role === 'user'
                        ? 'ml-auto bg-gradient-to-r from-violet-600 to-teal-600 text-white rounded-tr-sm shadow-md'
                        : 'bg-white/[0.07] text-slate-100 rounded-tl-sm border border-white/10'
                    )}
                  >
                    <div className="whitespace-pre-line">
                      {renderChatContent(msg.content)}
                    </div>
                  </div>

                  {/* Quote Card */}
                  {msg.quote && (
                    <div className="p-4 rounded-2xl bg-slate-900/95 border border-brand-cyan/40 space-y-3 max-w-[96%] shadow-lg">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-brand-cyan">
                            Recommended Package
                          </span>
                          <h5 className="text-sm font-heading font-bold text-white">
                            {msg.quote.packageName}
                          </h5>
                        </div>
                        <span className="text-base font-heading font-extrabold text-brand-cyan shrink-0">
                          {msg.quote.price}
                        </span>
                      </div>

                      <ul className="space-y-1.5 text-xs text-slate-200">
                        {msg.quote.inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-1.5">
                            <Check size={13} className="text-brand-cyan shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="text-[11px] text-slate-400 font-mono">
                        {msg.quote.timelineNote}
                      </p>

                      <div className="flex flex-col gap-2 pt-1">
                        <a
                          href={buildWhatsAppHandoffUrl(msg.quote)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent('whatsapp_handoff', {
                              package: msg.quote?.packageName || '',
                            })
                          }
                          className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <MessageCircle size={14} />
                          <span>WhatsApp me this quote</span>
                        </a>

                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            href={`/book-a-call?source=ai-assistant&need=${encodeURIComponent(
                              qualData.need || 'Project'
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackEvent('book_call_click', { source: 'ai_quote_card' })
                            }
                            className="py-2 px-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-[11px] font-bold flex items-center justify-center gap-1"
                          >
                            <Calendar size={12} />
                            <span>Book a call</span>
                          </Link>

                          {msg.quote.demoHref && (
                            <Link
                              href={msg.quote.demoHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-2 px-2.5 rounded-xl bg-brand-cyan/15 hover:bg-brand-cyan/25 border border-brand-cyan/30 text-brand-cyan text-[11px] font-bold flex items-center justify-center gap-1"
                            >
                              <ExternalLink size={12} />
                              <span>{msg.quote.demoLabel || 'Live Demo'}</span>
                            </Link>
                          )}
                        </div>
                      </div>

                      {/* Simple 3-field inline Email + WhatsApp Lead Form */}
                      {msg.askWhatsAppAfterQuote && qualStep === 5 && !leadCaptured && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleInlineLeadSubmit('email');
                          }}
                          className="pt-3 mt-1 border-t border-white/10 space-y-2"
                        >
                          <p className="text-[11px] font-semibold text-white">
                            Get this quote on Email &amp; WhatsApp:
                          </p>
                          <input
                            type="text"
                            value={inlineName}
                            onChange={(e) => setInlineName(e.target.value)}
                            placeholder="Your name"
                            className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-cyan"
                          />
                          <input
                            type="email"
                            inputMode="email"
                            value={inlineEmail}
                            onChange={(e) => setInlineEmail(e.target.value)}
                            placeholder="Email address (e.g. you@company.com)"
                            className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-cyan"
                          />
                          <input
                            type="tel"
                            inputMode="tel"
                            value={inlinePhone}
                            onChange={(e) => setInlinePhone(e.target.value)}
                            placeholder="WhatsApp number (e.g. 9876543210)"
                            className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-cyan"
                          />
                          {inlineError && (
                            <p className="text-[11px] text-rose-400">{inlineError}</p>
                          )}
                          <div className="grid grid-cols-2 gap-2 pt-0.5">
                            <button
                              type="submit"
                              disabled={isSavingInline}
                              className="py-2 px-2.5 rounded-xl bg-brand-cyan text-brand-dark font-heading font-extrabold text-[11px] hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-1"
                            >
                              <Mail size={12} />
                              <span>{isSavingInline ? 'Sending...' : 'Send on Email'}</span>
                            </button>
                            <button
                              type="button"
                              disabled={isSavingInline}
                              onClick={() => handleInlineLeadSubmit('whatsapp')}
                              className="py-2 px-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-heading font-extrabold text-[11px] disabled:opacity-50 flex items-center justify-center gap-1"
                            >
                              <MessageCircle size={12} />
                              <span>Send on WhatsApp</span>
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-400">
                            By submitting you agree to our{' '}
                            <Link
                              href="/privacy-policy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-brand-cyan underline"
                            >
                              Privacy Policy
                            </Link>
                            .
                          </p>
                        </form>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}

              {isLoading && (
                <div className="flex gap-1.5 max-w-[35%] bg-white/[0.07] text-slate-300 rounded-[16px] rounded-tl-sm px-4 py-3 border border-white/10 items-center">
                  <span className="w-2 h-2 bg-brand-cyan rounded-full animate-bounce" />
                  <span
                    className="w-2 h-2 bg-brand-cyan rounded-full animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="w-2 h-2 bg-brand-cyan rounded-full animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies / Step Options */}
            <div className="px-3.5 py-2 flex flex-wrap gap-1.5 border-t border-white/5 bg-black/25">
              {qualStep === 0 &&
                QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSend(q)}
                    className="text-xs font-semibold text-slate-200 hover:text-white bg-white/[0.06] hover:bg-white/15 px-3 py-1.5 rounded-full border border-white/10 transition-colors"
                  >
                    {q}
                  </button>
                ))}

              {qualStep === 3 &&
                NEED_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSend(opt)}
                    className="text-xs font-semibold text-brand-cyan bg-brand-cyan/10 hover:bg-brand-cyan/20 px-3 py-1.5 rounded-full border border-brand-cyan/30"
                  >
                    {opt}
                  </button>
                ))}

              {qualStep === 4 &&
                TIMELINE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSend(opt)}
                    className="text-xs font-semibold text-brand-cyan bg-brand-cyan/10 hover:bg-brand-cyan/20 px-3 py-1.5 rounded-full border border-brand-cyan/30"
                  >
                    {opt}
                  </button>
                ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="px-3 pt-2.5 pb-2 bg-black/45 border-t border-white/10 flex gap-2 items-center"
            >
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
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about price, demos, timelines..."
                disabled={isLoading}
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan/60 transition-all"
              />
              <button
                type="button"
                title="Voice input coming in v2"
                aria-label="Voice input coming in v2"
                onClick={() =>
                  setMessages((prev) => [
                    ...prev,
                    {
                      role: 'assistant',
                      content: 'Voice chat is coming soon in v2! Type your question in English, Hindi, or Hinglish anytime.',
                    },
                  ])
                }
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
              >
                <Mic size={15} />
              </button>
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="p-2.5 bg-gradient-to-r from-brand-cyan to-violet-500 text-brand-dark rounded-full hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                <Send size={15} />
              </button>
            </form>

            {/* Trust Footer Row */}
            <div className="px-4 py-2 bg-black/60 border-t border-white/5 text-center text-[10px] font-mono text-slate-400">
              Real work: Nirakt • Wicker Vibes • Mohali based
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button: Muse-style animated Vidhyonix AI orb + desktop pill */}
      <button
        onClick={() => (isOpen ? setIsOpen(false) : openChat(false))}
        aria-label={isOpen ? 'Close Ask Vidhyonix AI' : 'Open Ask Vidhyonix AI'}
        className="group relative flex items-center gap-2.5 z-50 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {!isOpen && (
          <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-950/90 border border-white/15 text-xs font-heading font-bold text-white shadow-xl backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Ask Vidhyonix AI</span>
          </span>
        )}
        <span className="relative w-14 h-14 rounded-full flex items-center justify-center">
          {!hasPulsedOnce && !isOpen && !prefersReducedMotion && (
            <span className="absolute inset-0 rounded-full bg-brand-cyan/35 animate-ping" />
          )}
          {isOpen ? (
            <span className="w-14 h-14 rounded-full bg-slate-900 border border-white/20 flex items-center justify-center text-white shadow-xl">
              <X size={20} />
            </span>
          ) : (
            <VidhyonixAILogo variant="badge" size={56} animated />
          )}
          {leadCaptured && !isOpen && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center border border-[#0a0a0f]">
              <Check size={9} />
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
