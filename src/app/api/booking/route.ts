import { NextResponse } from 'next/server';
import {
  sanitizeText,
  validateBookingInput,
  type BookingSubmissionInput,
} from '@/lib/validation';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const input: BookingSubmissionInput = {
      service: sanitizeText(body.service, 120),
      name: sanitizeText(body.name, 120),
      email: sanitizeText(body.email, 160),
      phone: sanitizeText(body.phone, 40),
      country: sanitizeText(body.country, 80),
      timezone: sanitizeText(body.timezone, 80),
      preferredDate: sanitizeText(body.preferredDate, 40),
      preferredTimeSlot: sanitizeText(body.preferredTimeSlot, 80),
      notes: sanitizeText(body.notes, 2000),
      consent: Boolean(body.consent),
      website: sanitizeText(body.website, 120),
    };

    const result = validateBookingInput(input);
    if (!result.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please review your appointment request details.',
          errors: result.errors,
        },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        requestId: `REQ-${Date.now().toString(36).toUpperCase()}`,
        message:
          'Your appointment request has been submitted (pending confirmation). Our team will contact you with available slot confirmation and consultation details.',
      },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Unable to process your appointment request.',
      },
      { status: 400 },
    );
  }
}

