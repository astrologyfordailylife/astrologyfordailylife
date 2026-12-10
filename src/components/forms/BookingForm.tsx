'use client';

import { useState } from 'react';
import {Calendar, CircleCheckBig, ChevronLeft, ChevronRight, LoaderCircle} from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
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
  'Morning (8:00 AM – 12:00 PM local)',
  'Afternoon (12:00 PM – 4:00 PM local)',
  'Evening (4:00 PM – 8:00 PM local)',
  'Late Evening (8:00 PM – 10:00 PM local)',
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
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    message: string;
    requestId?: string;
  } | null>(null);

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

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const check = validateBookingInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/booking/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        requestId?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message ?? 'Please review your details.');
      } else {
        setSubmittedResult({
          message:
            data.message ??
            'Your appointment request has been received (pending confirmation).',
          requestId: data.requestId,
        });
      }
    } catch {
      setServerError('Network error while submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedResult) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-teal-deep/25 bg-white p-8 text-center editorial-shadow sm:p-10"
      >
        <CircleCheckBig
          className="mx-auto h-11 w-11 text-copper"
          aria-hidden="true"
        />
        <h2 className="mt-4 font-display text-3xl font-semibold text-teal-deep">
          Appointment Request Submitted
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-sage sm:text-base">
          {submittedResult.message}
        </p>
        {submittedResult.requestId && (
          <p className="mt-4 inline-block rounded-full bg-oat px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-copper">
            Request ID: {submittedResult.requestId} &bull; Pending Confirmation
          </p>
        )}
        <p className="mt-4 text-xs text-slate-sage">
          Please note: A slot is only confirmed once our coordinator shares your
          confirmed appointment time and session details.
        </p>
      </div>
    );
  }

  const selectedService = SERVICES.find((s) => s.slug === form.service);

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

      {serverError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-copper/40 bg-copper-soft/30 px-4 py-3 text-sm text-teal-deep"
        >
          {serverError}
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
              placeholder="Date, time, and place of birth (if known), plus a brief note on your question."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
            />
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
              className="mt-1 h-4 w-4 rounded border-border-warm text-copper focus:ring-copper"
            />
            <span>
              I understand this submits an appointment enquiry (not an instant
              confirmed booking), that consultations are belief-based spiritual
              guidance, and that my details are handled privately under the
              Privacy Policy.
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
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-copper-hover disabled:opacity-60"
          >
            {submitting ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Submit Appointment Request</span>
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}

