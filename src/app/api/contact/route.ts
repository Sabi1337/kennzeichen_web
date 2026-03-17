import { NextRequest, NextResponse } from 'next/server';

interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone?: string;
  sites?: string;
  message?: string;
  _gotcha?: string;
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json();

    // Honeypot — bot filled the hidden field
    if (data._gotcha) {
      return NextResponse.json({ success: true });
    }

    // Validation
    if (!data.name?.trim() || !data.company?.trim() || !data.email?.trim()) {
      return NextResponse.json(
        { error: 'Name, company, and email are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    // In production, send email via SMTP, Resend, SendGrid, etc.
    // For now, log and return success.
    console.log('Contact form submission:', {
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone || '—',
      sites: data.sites || '—',
      message: data.message || '—',
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: 'Server error. Please try again.' },
      { status: 500 }
    );
  }
}
