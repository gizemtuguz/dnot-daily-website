import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Lazily construct Resend client so build-time environment doesn't throw
function getResendClient() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

export async function POST(request: NextRequest) {
  const { name, email, subject, message } = await request.json();
  // Basic validation
  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Eksik alanlar var.' }, { status: 400 });
  }
  try {
    const resend = getResendClient();
    if (!resend) {
      return NextResponse.json({ error: 'Missing RESEND_API_KEY' }, { status: 500 });
    }
    const html = `<p><strong>Ad Soyad:</strong> ${name}</p><p><strong>E-posta:</strong> ${email}</p><p><strong>Konu:</strong> ${subject || '(Belirtilmemiş)'}</p><p>${message}</p>`;
    await resend.emails.send({
      from: process.env.CONTACT_FROM || 'noreply@example.com',
      to: process.env.CONTACT_TO || 'info@example.com',
      subject: `İletişim Formu: ${subject || 'Konu Yok'}`,
      html
    });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'İleti gönderilemedi.' }, { status: 500 });
  }
}