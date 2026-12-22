import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, whatsapp, interest, city, notes, source } = body;

    if (!name || !whatsapp || !city) {
      return NextResponse.json(
        { error: 'Please enter your name, WhatsApp number, and city.' },
        { status: 400 }
      );
    }

    const host = process.env.EMAIL_HOST;
    const port = parseInt(process.env.EMAIL_PORT || '587', 10);
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const fromAddress = process.env.EMAIL_FROM_ADDRESS || user;
    const fromName = process.env.EMAIL_FROM_NAME || 'Vidhyonix Leads';

    const leadSummary = `Name: ${name} | WhatsApp: ${whatsapp} | Want: ${interest || 'Website/Store'} | City: ${city} | Notes: ${notes || 'None'} | Source: ${source || 'Website'}`;
    console.info('[NEW LEAD]', leadSummary);

    if (host && user && pass) {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });

      const recipient = process.env.EMAIL_NOTIFY_TO || user;
      await transporter.sendMail({
        from: `"${fromName}" <${fromAddress}>`,
        to: recipient,
        subject: `🔥 New Quote Lead: ${name} (${city}) - ${interest || 'Website/Store'}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
            <h2 style="color: #0f172a; border-bottom: 2px solid #22d3ee; padding-bottom: 8px;">New Free Quote Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>WhatsApp:</strong> <a href="https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}">${whatsapp}</a></p>
            <p><strong>Looking For:</strong> ${interest || 'Not specified'}</p>
            <p><strong>City:</strong> ${city}</p>
            <p><strong>Notes:</strong> ${notes || '—'}</p>
            <p><strong>Source Page:</strong> ${source || 'Homepage'}</p>
          </div>
        `,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thanks! We'll reply on WhatsApp within a few working hours.",
    });
  } catch (err) {
    console.error('Quote API error:', err);
    return NextResponse.json(
      { error: 'Unable to submit right now. Please chat with us directly on WhatsApp.' },
      { status: 500 }
    );
  }
}
