import { NextResponse } from 'next/server';
import {
  sanitizeText,
  validateContactInput,
  type ContactSubmissionInput,
} from '@/lib/validation';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const input: ContactSubmissionInput = {
      name: sanitizeText(body.name, 120),
      email: sanitizeText(body.email, 160),
      phone: sanitizeText(body.phone, 40),
      country: sanitizeText(body.country, 80),
      city: sanitizeText(body.city, 80),
      service: sanitizeText(body.service, 120),
      preferredTime: sanitizeText(body.preferredTime, 120),
      message: sanitizeText(body.message, 2000),
      website: sanitizeText(body.website, 120),
    };

    const result = validateContactInput(input);
    if (!result.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please review the highlighted fields.',
          errors: result.errors,
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId: `ENQ-${Date.now().toString(36).toUpperCase()}`,
        message:
          'Your enquiry has been received. Our consultation coordinator will review your details and reply via email or phone.',
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Unable to process your request. Please try again.',
      },
      { status: 400 },
    );
  }
}

