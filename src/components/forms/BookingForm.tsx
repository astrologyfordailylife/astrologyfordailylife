'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { createWhatsAppMessage, createWhatsAppUrl } from '@/lib/whatsapp';
import {
  validateBookingInput,
  type BookingSubmissionInput,
} from '@/lib/validation';

const TIMEZONES = [
  'IST (India, UTC+5:30)',
  'EST (Canada / US East, UTC-5)',
  'CST (Canada / US Central, UTC-6)',
  'MST (Canada / US Mountain, UTC-7)',
  'PST (Canada / US Pacific, UTC-8)',
  'GMT / BST (United Kingdom)',
  'AEST / AEDT (Australia East)',
  'AWST (Australia West)',
  'NZST / NZDT (New Zealand)',
  'Other Time Zone',
];

const TIME_SLOTS = [
  'Any time (flexible preference)',
  'Morning (local time)',
  'Afternoon (local time)',
  'Evening (local time)',
  'Overnight (local time)',
];

interface BookingFormProps {
  initialService?: string;
  initialCountry?: string;
}

export function BookingForm({
  initialService,
  initialCountry,
}: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<BookingSubmissionInput>({
    service: initialService || SERVICES[0]?.slug || '',
    name: '',
    email: '',
    phone: '',
    country: initialCountry || 'India',
    timezone: TIMEZONES[0] ?? 'IST (India, UTC+5:30)',
    preferredDate: '',
    preferredTimeSlot: TIME_SLOTS[0] ?? '',
    notes: '',
    consent: false,
    website: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);
  const selectedService = SERVICES.find((service) => service.slug === form.service);

  function validateCurrentStep(): boolean {
    const stepErrors: Record<string, string> = {};
    if (step === 1 && !form.service.trim()) {
      stepErrors.service = 'Please select a consultation topic.';
    }
    if (step === 2) {
      if (form.name.trim().length < 2) {
        stepErrors.name = 'Please enter your full name.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        stepErrors.email = 'Please enter a valid email address.';
      }
      if (form.phone.trim().length < 6) {
        stepErrors.phone = 'Please enter a valid phone or WhatsApp number.';
      }
    }
    if (step === 3) {
      if (!form.country.trim()) stepErrors.country = 'Please select a country.';
      if (!form.timezone.trim())
        stepErrors.timezone = 'Please select your local time zone.';
    }
    if (step === 4) {
      if (!form.preferredDate.trim()) {
        stepErrors.preferredDate = 'Please choose a preferred date.';
      }
      if (!form.preferredTimeSlot.trim()) {
        stepErrors.preferredTimeSlot = 'Please select a preferred time window.';
      }
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  }

  function nextStep() {
    if (validateCurrentStep()) {
      setStep((prev) => Math.min(5, prev + 1));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    const check = validateBookingInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    const message = createWhatsAppMessage('New appointment enquiry', [
      { label: 'Consultation topic', value: selectedService?.title ?? form.service },
      { label: 'Name', value: form.name },
      { label: 'Email', value: form.email },
      { label: 'Phone / WhatsApp', value: form.phone },
      { label: 'Country', value: form.country },
      { label: 'Time zone', value: form.timezone },
      { label: 'Preferred date', value: form.preferredDate },
      { label: 'Preferred time window', value: form.preferredTimeSlot },
      { label: 'Birth details and question summary', value: form.notes },
    ]);
    const url = createWhatsAppUrl(message);

    if (!url) {
      setFormError(
        'WhatsApp is not configured. Please contact us using the details on this page.',
      );
      return;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsAppUrl(url);
  }

  if (whatsAppUrl) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-teal-deep/25 bg-white p-8 text-center editorial-shadow sm:p-10"
      >
        <MessageCircle
          className="mx-auto h-11 w-11 text-copper"
          aria-hidden="true"
        />
        <h2 className="mt-4 font-display text-3xl font-semibold text-teal-deep">
          WhatsApp Message Ready
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-sage sm:text-base">
          WhatsApp should open with your appointment enquiry prepared. Review
          the details and tap Send in WhatsApp to submit it. Your appointment
          is not confirmed until the coordinator agrees a slot.
        </p>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-cta mt-6 inline-flex rounded-full px-6 py-2.5 text-sm font-semibold"
        >
          Open WhatsApp message
        </a>
        <button
          type="button"
          onClick={() => setWhatsAppUrl(null)}
          className="ml-3 mt-6 rounded-full border border-border-warm bg-alabaster px-6 py-2.5 text-sm font-semibold text-teal-deep hover:border-copper"
        >
          Review or edit request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border-warm bg-white p-6 editorial-shadow sm:p-10"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="booking-website">Website</label>
        <input
          id="booking-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {/* Stepper Indicator */}
      <div className="mb-8 border-b border-border-warm pb-5">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-copper">
          <span>Step {step} of 5</span>
          <span>
            {step === 1 && 'Select Service'}
            {step === 2 && 'Contact Information'}
            {step === 3 && 'Country & Time Zone'}
            {step === 4 && 'Preferred Date & Time'}
            {step === 5 && 'Review & Submit Request'}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-colors ${
                idx <= step ? 'bg-copper' : 'bg-oat'
              }`}
            />
          ))}
        </div>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-copper/40 bg-copper-soft/30 px-4 py-3 text-sm text-teal-deep"
        >
          {formError}
        </div>
      )}

      {/* Step 1: Service */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-teal-deep">
            Choose Your Consultation Topic
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {SERVICES.map((service) => {
              const selected = form.service === service.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setForm({ ...form, service: service.slug })}
                  className={`rounded-xl border p-4 text-left transition-colors ${
                    selected
                      ? 'border-copper bg-oat/70 text-teal-deep'
                      : 'border-border-warm bg-alabaster/50 text-ink hover:border-bronze'
                  }`}
                >
                  <p className="font-display text-lg font-semibold">
                    {service.shortTitle}
                  </p>
                  <p className="mt-1 text-xs text-slate-sage">
                    {service.category}
                  </p>
                </button>
              );
            })}
          </div>
          {errors.service && (
            <p className="text-xs text-copper">{errors.service}</p>
          )}
        </div>
      )}

      {/* Step 2: Contact Info */}
      {step === 2 && (
        <div className="space-y-5">
          <h2 className="font-display text-2xl font-semibold text-teal-deep">
            Your Contact Details
          </h2>
          <div>
            <label
              htmlFor="book-name"
              className="block text-sm font-medium text-teal-deep"
            >
              Full Name *
            </label>
            <input
              id="book-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-copper">{errors.name}</p>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="book-email"
                className="block text-sm font-medium text-teal-deep"
              >
                Email Address *
              </label>
              <input
                id="book-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-copper">{errors.email}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="book-phone"
                className="block text-sm font-medium text-teal-deep"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="book-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-copper">{errors.phone}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Country & Time Zone */}
      {step === 3 && (
        <div className="space-y-5">
          <h2 className="font-display text-2xl font-semibold text-teal-deep">
            Location &amp; Time Zone
          </h2>
          <div>
            <label
              htmlFor="book-country"
              className="block text-sm font-medium text-teal-deep"
            >
              Country of Residence *
            </label>
            <select
              id="book-country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
            >
              {SITE_CONFIG.servedCountries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
              <option value="Other">Other Country</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="book-timezone"
              className="block text-sm font-medium text-teal-deep"
            >
              Local Time Zone *
            </label>
            <select
              id="book-timezone"
              value={form.timezone}
              onChange={(e) => setForm({ ...form, timezone: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>
                  {tz}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Step 4: Date & Time */}
      {step === 4 && (
        <div className="space-y-5">
          <h2 className="font-display text-2xl font-semibold text-teal-deep">
            Preferred Date &amp; Time Window
          </h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="book-date"
                className="block text-sm font-medium text-teal-deep"
              >
                Preferred Date *
              </label>
              <input
                id="book-date"
                type="date"
                value={form.preferredDate}
                onChange={(e) =>
                  setForm({ ...form, preferredDate: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
              />
              {errors.preferredDate && (
                <p className="mt-1 text-xs text-copper">
                  {errors.preferredDate}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="book-slot"
                className="block text-sm font-medium text-teal-deep"
              >
                Preferred Time Window *
              </label>
              <select
                id="book-slot"
                value={form.preferredTimeSlot}
                onChange={(e) =>
                  setForm({ ...form, preferredTimeSlot: e.target.value })
                }
                className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="book-notes"
              className="block text-sm font-medium text-teal-deep"
            >
              Birth Details &amp; Question Summary (Optional)
            </label>
            <textarea
              id="book-notes"
              rows={3}
              maxLength={2000}
              placeholder="Date, time, and place of birth (if known), plus a brief note on your question."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              aria-invalid={Boolean(errors.notes)}
              className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
            />
            {errors.notes && (
              <p className="mt-1 text-xs text-copper">{errors.notes}</p>
            )}
          </div>
        </div>
      )}

      {/* Step 5: Review & Consent */}
      {step === 5 && (
        <div className="space-y-5">
          <h2 className="font-display text-2xl font-semibold text-teal-deep">
            Review Appointment Request
          </h2>
          <div className="rounded-2xl border border-border-warm bg-alabaster p-5 text-sm space-y-2">
            <p>
              <strong className="text-teal-deep">Topic:</strong>{' '}
              {selectedService?.title ?? form.service}
            </p>
            <p>
              <strong className="text-teal-deep">Name:</strong> {form.name} (
              {form.email})
            </p>
            <p>
              <strong className="text-teal-deep">Country &amp; Zone:</strong>{' '}
              {form.country} &bull; {form.timezone}
            </p>
            <p>
              <strong className="text-teal-deep">Preferred Slot:</strong>{' '}
              {form.preferredDate} ({form.preferredTimeSlot})
            </p>
          </div>

          <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-sage">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              aria-invalid={Boolean(errors.consent)}
              className="mt-1 h-4 w-4 rounded border-border-warm text-copper focus:ring-copper"
            />
            <span>
              I understand this submits an appointment enquiry (not an instant
              confirmed booking), and opens WhatsApp with the details I entered.
              The message is sent only if I tap Send in WhatsApp, which handles
              it under its own privacy practices. Consultations are belief-based
              spiritual guidance. See our{' '}
              <a
                href="/privacy-policy/"
                className="font-semibold text-teal-deep underline"
              >
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {errors.consent && (
            <p className="text-xs text-copper">{errors.consent}</p>
          )}
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="mt-8 flex items-center justify-between border-t border-border-warm pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((prev) => Math.max(1, prev - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-alabaster px-5 py-2.5 text-sm font-semibold text-teal-deep hover:border-copper"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>
        ) : (
          <span />
        )}

        {step < 5 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-1.5 rounded-full bg-teal-deep px-6 py-2.5 text-sm font-semibold text-alabaster transition-colors hover:bg-jade-deep"
          >
            <span>Continue</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="submit"
            className="primary-cta inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Continue to WhatsApp</span>
          </button>
        )}
      </div>
    </form>
  );
}

