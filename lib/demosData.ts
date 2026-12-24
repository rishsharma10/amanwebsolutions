import { Coffee, ShoppingCart, Bot, Stethoscope } from 'lucide-react';

export interface DemoPlatform {
  id: string;
  name: string;
  category: string;
  tagline: string;
  demoUrl: string;
  internalPath: string;
  caseStudyPath?: string;
  accentColor: string;
  badgeBg: string;
  borderColor: string;
  gradientText: string;
  icon: any;
  statusText: string;
  headline: string;
  description: string;
  metrics: { label: string; value: string }[];
  keyFeatures: string[];
  techStack: string[];
  previewType: 'cafe' | 'ecommerce' | 'ai' | 'healthcare';
  logoUrl?: string;
}

export const demoPlatforms: DemoPlatform[] = [
  {
    id: 'cafe',
    name: 'Vidhyonix Cafe',
    category: 'Hospitality & Food Tech',
    tagline: 'Contactless QR Dine-In & Online Ordering',
    demoUrl: 'https://cafe.vidhyonix.com',
    internalPath: '/demos/cafe',
    caseStudyPath: '/case-studies/vidhyonix-cafe',
    logoUrl: '/assets/cafe/vidhyonix-cafe-logo.png',
    accentColor: 'text-amber-400',
    badgeBg: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
    borderColor: 'border-amber-500/20 hover:border-amber-500/50',
    gradientText: 'from-amber-400 via-orange-400 to-amber-600',
    icon: Coffee,
    statusText: 'Live Production Demo',
    headline: 'Zero-commission restaurant ordering with instant table QR scanning.',
    description: 'A lightning-fast web ordering system that eliminates paper menus, speeds up table turn times, and syncs orders directly to kitchen displays with live tracking.',
    metrics: [
      { label: 'Ordering Speed', value: '< 60s' },
      { label: 'Table Turnover', value: '+35%' },
      { label: 'Order Accuracy', value: '99.8%' },
      { label: 'Commission Fee', value: '0%' }
    ],
    keyFeatures: [
      'Instant QR table menu without app installation',
      'Persistent cart with real-time bill calculation',
      'Live order confirmation (#ORD status tracking)',
      'Automated WhatsApp and kitchen dispatch'
    ],
    techStack: ['Next.js 14', 'Tailwind CSS', 'WebSockets', 'Node.js', 'Razorpay'],
    previewType: 'cafe'
  },
  {
    id: 'ecommerce',
    name: 'Vidhyonix Storefront',
    category: 'E-Commerce & Retail Tech',
    tagline: 'High-Performance Headless Storefront',
    demoUrl: 'https://ecommerce.vidhyonix.com',
    internalPath: '/demos/ecommerce',
    caseStudyPath: '/case-studies/vidhyonix-ecommerce',
    logoUrl: '/assets/ecommerce/vidhyonix-ecommerce-logo-darkmode.png',
    accentColor: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
    borderColor: 'border-emerald-500/20 hover:border-emerald-500/50',
    gradientText: 'from-emerald-400 via-teal-400 to-cyan-500',
    icon: ShoppingCart,
    statusText: 'Live Production Demo',
    headline: 'Sub-second page navigation and high-conversion checkout engine.',
    description: 'An enterprise-grade headless ecommerce architecture built to replace sluggish templates. Handles deep product catalogs, dynamic variant pricing, instant search, and instant cart transitions.',
    metrics: [
      { label: 'Core Web Vitals', value: '98/100' },
      { label: 'Checkout Latency', value: 'Sub-second' },
      { label: 'Mobile Conversion', value: '+42%' },
      { label: 'Uptime Reliability', value: '99.99%' }
    ],
    keyFeatures: [
      'Edge-cached multi-category catalog & filters',
      'Interactive product variant & 4K media viewer',
      'Persistent slide-out drawer cart with instant upsells',
      'Integrated Razorpay/Stripe payment gateways'
    ],
    techStack: ['Next.js App Router', 'Turbopack', 'Tailwind CSS', 'AWS S3', 'Razorpay'],
    previewType: 'ecommerce'
  },
  {
    id: 'skillytalk',
    name: 'SkillyTalk AI',
    category: 'Conversational Voice AI & HR Tech',
    tagline: 'Autonomous Talent Screening & Merit Engine',
    demoUrl: 'https://skillytalk.com',
    internalPath: '/demos/skillytalk',
    caseStudyPath: '/case-studies/skillytalk-ai',
    logoUrl: '/assets/skillytalk-logo.png',
    accentColor: 'text-brand-fuchsia',
    badgeBg: 'bg-brand-fuchsia/10 border-brand-fuchsia/30 text-brand-fuchsia',
    borderColor: 'border-brand-fuchsia/20 hover:border-brand-fuchsia/50',
    gradientText: 'from-brand-cyan via-brand-violet to-brand-fuchsia',
    icon: Bot,
    statusText: 'Live Production Platform',
    headline: 'Sub-second voice AI interviewing candidates with zero recruiter bias.',
    description: 'Autonomous conversational AI agent platform that evaluates candidate technical depth, communication, and cognitive alignment through dynamic real-time voice interactions.',
    metrics: [
      { label: 'Voice Latency', value: '< 650ms' },
      { label: 'Screening Time', value: '-80%' },
      { label: 'Evaluations Run', value: '1,500+' },
      { label: 'Candidate CSAT', value: '94%' }
    ],
    keyFeatures: [
      'Sub-second natural neural voice synthesis & STT',
      'Context-aware follow-up questioning & live coding',
      'Multi-modal proctoring & integrity verification',
      'Automated standardized candidate merit scorecards'
    ],
    techStack: ['WebRTC', 'OpenAI Realtime', 'Next.js', 'NestJS', 'PostgreSQL'],
    previewType: 'ai'
  },
  {
    id: 'healthcare',
    name: 'Vidhyonix Healthcare',
    category: 'Healthcare & Clinic Tech',
    tagline: 'Compliant Clinic, Doctor & Hospital Website Platform',
    demoUrl: 'https://healthcare.vidhyonix.com',
    internalPath: '/demos/healthcare',
    accentColor: 'text-cyan-400',
    badgeBg: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300',
    borderColor: 'border-cyan-500/20 hover:border-cyan-500/50',
    gradientText: 'from-cyan-400 via-sky-400 to-emerald-400',
    icon: Stethoscope,
    statusText: 'Live Production Demo',
    headline: 'Ready-to-launch website for clinics, doctors & hospitals (Maharashtra compliance ready).',
    description: 'Built for clinics, nursing homes, and hospitals needing an official digital presence with doctor credentials, department pages, timings, WhatsApp appointment booking, and Google Maps.',
    metrics: [
      { label: 'Launch Speed', value: '5–7 Days' },
      { label: 'Mobile Speed', value: '98/100' },
      { label: 'Booking Flow', value: 'WhatsApp + Form' },
      { label: 'Compliance Ready', value: 'Maharashtra' }
    ],
    keyFeatures: [
      'Doctor profiles, qualifications, registration & OPD timings',
      'Department & treatment pages optimised for Google local search',
      'Instant WhatsApp & online appointment request flow',
      'Mobile-first layout with Google Maps & emergency contact bar'
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Local SEO Schema'],
    previewType: 'healthcare'
  }
];
