export interface ContactSubmissionInput {
  name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  service: string;
  preferredTime: string;
  message: string;
  consent: boolean;
  website?: string; // honeypot
}

export interface BookingSubmissionInput {
  service: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  timezone: string;
  preferredDate: string;
  preferredTimeSlot: string;
  notes: string;
  consent: boolean;
  website?: string; // honeypot
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactInput(
  input: ContactSubmissionInput,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.website && input.website.trim().length > 0) {
    errors.form = 'Submission rejected.';
    return { valid: false, errors };
  }

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.trim().length < 6) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!input.country.trim()) {
    errors.country = 'Please select or enter your country.';
  }
  if (!input.service.trim()) {
    errors.service = 'Please select a consultation topic.';
  }
  if (input.message.trim().length < 10) {
    errors.message =
      'Please share a brief overview of your concern (at least 10 characters).';
  } else if (input.message.length > 2000) {
    errors.message = 'Please keep your message under 2,000 characters.';
  }
  if (!input.consent) {
    errors.consent =
      'Please acknowledge the WhatsApp handoff and privacy terms.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateBookingInput(
  input: BookingSubmissionInput,
): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.website && input.website.trim().length > 0) {
    errors.form = 'Submission rejected.';
    return { valid: false, errors };
  }

  if (!input.service.trim()) {
    errors.service = 'Please choose a consultation service.';
  }
  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.trim().length < 6) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (!input.country.trim()) {
    errors.country = 'Please select your country.';
  }
  if (!input.timezone.trim()) {
    errors.timezone = 'Please select your local time zone.';
  }
  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred date.';
  }
  if (!input.preferredTimeSlot.trim()) {
    errors.preferredTimeSlot = 'Please select a preferred time window.';
  }
  if (!input.consent) {
    errors.consent =
      'Please acknowledge the WhatsApp handoff and consultation enquiry terms.';
  }
  if (input.notes.length > 2000) {
    errors.notes = 'Please keep your notes under 2,000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

