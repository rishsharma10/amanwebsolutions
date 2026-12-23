import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  isAllowedOrigin,
  isRateLimited,
  isValidEmail,
  isValidPhone,
} from '@/lib/apiSecurity';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    if (!isAllowedOrigin(req)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (isRateLimited(req, 10, 10 * 60 * 1000)) {
      return NextResponse.json(
        { error: 'Too many requests. Please try WhatsApp.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      name,
      email,
      whatsapp,
      businessType,
      city,
      need,
      timeline,
      quoteShown,
      transcript,
      company_website,
    } = body;

    // Honeypot check
    if (company_website && String(company_website).trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    if (!email || !isValidEmail(String(email))) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!whatsapp || !isValidPhone(String(whatsapp))) {
      return NextResponse.json(
        { error: 'Please provide a valid WhatsApp or phone number.' },
        { status: 400 }
      );
    }

    const safeName = String(name || 'Chat Visitor').trim().slice(0, 100);
    const safeEmail = String(email).trim().slice(0, 120);
    const safeWhatsapp = String(whatsapp).trim().slice(0, 30);
    const safeBusiness = String(businessType || 'Not specified').trim().slice(0, 120);
    const safeCity = String(city || 'Not specified').trim().slice(0, 80);
    const safeNeed = String(need || 'Website / Store').trim().slice(0, 120);
    const safeTimeline = String(timeline || 'Confirmed on call').trim().slice(0, 80);
    const safeQuote = String(quoteShown || 'Custom / Package').trim().slice(0, 200);
    const safeTranscript = String(transcript || '').trim().slice(0, 8000);

    console.info(
      '[AI CHAT LEAD]',
      JSON.stringify({
        name: safeName,
        whatsapp: safeWhatsapp,
        businessType: safeBusiness,
        city: safeCity,
        need: safeNeed,
        timeline: safeTimeline,
        quoteShown: safeQuote,
      })
    );

    const host = process.env.EMAIL_HOST;
    const port = parseInt(process.env.EMAIL_PORT || '587', 10);
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const fromAddress = process.env.EMAIL_FROM_ADDRESS || user;
    const fromName = process.env.EMAIL_FROM_NAME || 'Vidhyonix AI Assistant';

    if (host && user && pass) {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });

      const recipient = process.env.EMAIL_NOTIFY_TO || 'vidhyonixitsolutions@gmail.com';
      await transporter.sendMail({
        from: `"${fromName}" <${fromAddress}>`,
        to: recipient,
        replyTo: safeEmail,
        subject: `AI Assistant Lead: ${safeName} (${safeCity}) — ${safeNeed}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
            <h2 style="color: #0f172a; border-bottom: 2px solid #22d3ee; padding-bottom: 8px;">New Qualified Lead from Vidhyonix AI</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>WhatsApp / Phone:</strong> <a href="https://wa.me/${safeWhatsapp.replace(/[^0-9]/g, '')}">${safeWhatsapp}</a></p>
            <p><strong>Business Type:</strong> ${safeBusiness}</p>
            <p><strong>City:</strong> ${safeCity}</p>
            <p><strong>Need:</strong> ${safeNeed}</p>
            <p><strong>Timeline:</strong> ${safeTimeline}</p>
            <p><strong>Quote Shown:</strong> ${safeQuote}</p>
            <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e2e8f0;" />
            <h3 style="color: #0f172a; font-size: 14px;">Chat Transcript</h3>
            <pre style="white-space: pre-wrap; font-family: monospace; font-size: 12px; background: #f8fafc; padding: 12px; border-radius: 8px; color: #334155;">${safeTranscript}</pre>
          </div>
        `,
      });

      // Confirmation email to user
      await transporter.sendMail({
        from: `"${fromName}" <${fromAddress}>`,
        to: safeEmail,
        subject: `Your Vidhyonix Quote Estimate — ${safeQuote}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1e293b;">
            <h2 style="color: #0f172a;">Hi ${safeName}, thanks for chatting with Vidhyonix AI!</h2>
            <p>Here is the package estimate we prepared for <strong>${safeBusiness}</strong> in <strong>${safeCity}</strong>:</p>
            <p style="font-size: 16px; font-weight: bold; color: #0891b2;">${safeQuote}</p>
            <p>Our Mohali team will reach out shortly on WhatsApp (<strong>${safeWhatsapp}</strong>) or email to confirm your exact scope and timeline.</p>
            <p style="margin-top: 16px;">Need an immediate reply? <a href="https://wa.me/918770283188">Message us on WhatsApp (+91 87702 83188)</a>.</p>
            <p style="font-size: 12px; color: #64748b; margin-top: 24px;">Vidhyonix IT Solutions · Sector 119, Balongi, Mohali, Punjab 160055</p>
          </div>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Chat Lead API Error:', error);
    return NextResponse.json({ error: 'Failed to save chat lead.' }, { status: 500 });
  }
}
