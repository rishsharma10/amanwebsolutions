import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, whatsapp, interest, city, notes, source } = body;

    if (!name || !email || !whatsapp || !city) {
      return NextResponse.json(
        { error: 'Please enter your name, email, WhatsApp/phone number, and city.' },
        { status: 400 }
      );
    }

    const host = process.env.EMAIL_HOST;
    const port = parseInt(process.env.EMAIL_PORT || '587', 10);
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const fromAddress = process.env.EMAIL_FROM_ADDRESS || user;
    const fromName = process.env.EMAIL_FROM_NAME || 'Vidhyonix IT Solutions';

    const leadSummary = `Name: ${name} | Email: ${email} | WhatsApp: ${whatsapp} | Want: ${interest || 'Website/Store'} | City: ${city} | Notes: ${notes || 'None'} | Source: ${source || 'Website'}`;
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
        replyTo: email,
        subject: `New Quote Lead: ${name} (${city}) — ${interest || 'Website/Store'}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
            <h2 style="color: #0f172a; border-bottom: 2px solid #22d3ee; padding-bottom: 8px;">New Free Quote Request</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            <p><strong>WhatsApp / Phone:</strong> <a href="https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}">${whatsapp}</a></p>
            <p><strong>Looking For:</strong> ${interest || 'Not specified'}</p>
            <p><strong>City:</strong> ${city}</p>
            <p><strong>Notes:</strong> ${notes || '—'}</p>
            <p><strong>Source Page:</strong> ${source || 'Homepage'}</p>
          </div>
        `,
      });

      // Auto-responder confirmation to prospect
      await transporter.sendMail({
        from: `"${fromName}" <${fromAddress}>`,
        to: email,
        subject: `We've received your quote request - Vidhyonix IT Solutions`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
            <h2 style="color: #0f172a; margin-top: 0;">Quote Request Received</h2>
            <p>Hi ${name},</p>
            <p>Thanks for contacting <strong>Vidhyonix IT Solutions</strong> regarding <strong>${interest || 'your project'}</strong>.</p>
            <p>We have received your request and will send you a clear written quote within a few working hours.</p>
            <p style="font-size: 13px; color: #64748b; margin-top: 24px;">
              Vidhyonix IT Solutions · Mohali, Chandigarh · +91 87702 83188
            </p>
          </div>
        `,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Thanks! Your quote request has been sent.",
    });
  } catch (err) {
    console.error('Quote API error:', err);
    return NextResponse.json(
      { error: 'Unable to submit right now. Please try again or email us.' },
      { status: 500 }
    );
  }
}
