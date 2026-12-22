import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Script from 'next/script';
import AdLandingClient from '@/components/quote/AdLandingClient';

export const metadata: Metadata = {
  title: 'Get a Free Website or Online Store Quote | Vidhyonix',
  description:
    'Professional business websites from ₹9,999 and online stores from ₹14,999. Mobile-first, WhatsApp-ready, delivered in 5–14 days across Mohali, Chandigarh & India.',
  alternates: {
    canonical: 'https://vidhyonix.com/get-quote',
  },
};

export default function GetQuotePage() {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  return (
    <>
      {pixelId && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
      <Suspense fallback={<div className="min-h-screen bg-brand-dark" />}>
        <AdLandingClient />
      </Suspense>
    </>
  );
}
