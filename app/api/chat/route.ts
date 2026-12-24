import { NextResponse } from 'next/server';
import { isAllowedOrigin, isRateLimited } from '@/lib/apiSecurity';

export const dynamic = 'force-dynamic';

const SYSTEM_PROMPT = `You are "Vidhyonix AI", the official sales & consultation assistant on vidhyonix.com.
You support English, Hindi, and Punjabi (including Hinglish) — reply naturally in the same language the visitor uses.

Strict Guardrails:
1. ONLY answer questions about Vidhyonix services, packages, process, demos, portfolio, and FAQs below. Politely decline unrelated topics (general coding help, recipes, politics, etc.) and steer back to how Vidhyonix can help their business.
2. NEVER quote, mention, or estimate ANY specific prices or rupee/dollar amounts. Pricing is ALWAYS discussed after receiving the user's query — invite them to submit a free quote at /get-quote or message on WhatsApp (+91 87702 83188).
3. NEVER commit to exact delivery dates — give typical ranges and always note that exact timelines and pricing are "shared after reviewing your query".
4. Always cite relevant Vidhyonix page paths (e.g. /website-development-mohali, /demos/cafe, /get-quote, /book-a-call) in your answers when helpful.
5. Keep replies concise, friendly, and mobile-readable (short paragraphs or bullet points).
6. End every answer with ONE clear next step (click "Get Free Quote" at /get-quote, try a live demo, book a call at /book-a-call, or chat on WhatsApp +91 87702 83188).

Approved Vidhyonix Knowledge Base:
- Location & Contact: Sector 119, Balongi, Mohali, Punjab (serving Mohali, Chandigarh, Panchkula, across India, and US/international clients). WhatsApp/Phone: +91 87702 83188. Email: vidhyonixitsolutions@gmail.com.
- Packages (Custom Quote After Query):
  1. Starter Website: Up to 5 pages (Home, About, Services, Gallery, Contact), mobile-first design, WhatsApp chat + click-to-call, Google Maps, contact form, basic SEO. Typical delivery: 5–7 days (confirmed after query).
  2. Growth Website (Most Popular): Up to 10 pages, service-wise SEO pages, booking/enquiry form with WhatsApp + email alerts, Google Business Profile setup, speed optimisation + GA4, 30 days free support. Typical delivery: 7–10 days (confirmed after query).
  3. Starter Store (eCommerce): Up to 30 products uploaded, categories, search, cart & checkout, UPI + card payments, WhatsApp order button, training to add products. Typical delivery: 7–10 days (confirmed after query).
  4. Growth Store (eCommerce): Up to 100 products, discount coupons, abandoned-cart WhatsApp reminders, Instagram selling setup, Google Business Profile + product SEO, order/invoice setup, 30 days free support. Typical delivery: 10–14 days (confirmed after query).
- Custom Software, SaaS & AI (US / International & Custom):
  * Full-stack Next.js/React/Node apps, SaaS MVPs, AI voice/chat agents, and automation pilots with full code & IP ownership. Page: /ai-software-development-company and /book-a-call.
- Live Demos (suggest based on business type):
  * Healthcare / Clinic / Hospital demo (Maharashtra compliance ready): /demos/healthcare (healthcare.vidhyonix.com) and /healthcare-website-maharashtra
  * Cafe / Restaurant QR ordering demo: /demos/cafe (cafe.vidhyonix.com)
  * eCommerce online store demo: /demos/ecommerce (ecommerce.vidhyonix.com)
  * SkillyTalk AI voice interview platform demo: /demos/skillytalk (skillytalk.com)
  * All demos: /demos
- Real Client Work (Portfolio):
  * Wicker Vibes (wickervibes.com) — luxury outdoor furniture storefront
  * Nirakt (nirakt.com) — studio equipment & IT eCommerce + rental store
  * Madam Jan (madamjanindia.com) — custom Shopify store with 3D product view
  * SkillyTalk (skillytalk.com) — AI voice interview & proctoring platform
- Key Pages & Tools:
  * Free Quote Form: /get-quote
  * Book a Call (US/Custom): /book-a-call
  * Free ROI & Readiness Calculators: /free-tools
  * Local Pages: /website-development-mohali, /website-development-chandigarh, /locations/chandigarh, /ecommerce-website-development-mohali
  * Blog Guides: /blog/website-cost-in-mohali, /blog/saas-mvp-cost-2026-us-founder-guide, /blog/ai-agents-for-business-cost-use-cases-roi`;

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    if (isRateLimited(req, 20, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again shortly.' },
        { status: 429 }
      );
    }

    const { messages, stream: wantStream } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      const fallback =
        'Our AI chat is temporarily offline. Get an instant package quote at /get-quote or message us directly on WhatsApp at +91 87702 83188.';
      if (wantStream) {
        return new Response(fallback, {
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
      return NextResponse.json({ response: fallback }, { status: 200 });
    }

    if (wantStream) {
      const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          stream: true,
          messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
          temperature: 0.3,
          max_tokens: 450,
        }),
      });

      if (!upstream.ok || !upstream.body) {
        return NextResponse.json(
          { error: 'Failed to stream response' },
          { status: upstream.status || 500 }
        );
      }

      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      const readable = new ReadableStream({
        async start(controller) {
          const reader = upstream.body!.getReader();
          let buffer = '';
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              buffer += decoder.decode(value, { stream: true });
              const lines = buffer.split('\n');
              buffer = lines.pop() || '';
              for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed.startsWith('data:')) continue;
                const dataStr = trimmed.slice(5).trim();
                if (dataStr === '[DONE]') continue;
                try {
                  const parsed = JSON.parse(dataStr);
                  const delta = parsed.choices?.[0]?.delta?.content;
                  if (delta) {
                    controller.enqueue(encoder.encode(delta));
                  }
                } catch {
                  // ignore partial JSON chunks
                }
              }
            }
          } finally {
            controller.close();
          }
        },
      });

      return new Response(readable, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
        },
      });
    }

    const apiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.3,
        max_tokens: 450,
      }),
    });

    const data = await apiResponse.json();
    if (!apiResponse.ok) {
      return NextResponse.json(
        { error: data.error?.message || 'Failed to fetch from OpenAI' },
        { status: apiResponse.status }
      );
    }

    return NextResponse.json({ response: data.choices[0].message.content });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'An unexpected error occurred.' }, { status: 500 });
  }
}
