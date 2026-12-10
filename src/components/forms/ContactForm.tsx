'use client';

import { useState } from 'react';
import {CircleCheckBig, LoaderCircle, Send} from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import {
  validateContactInput,
  type ContactSubmissionInput,
} from '@/lib/validation';

const INITIAL_STATE: ContactSubmissionInput = {
  name: '',
  email: '',
  phone: '',
  country: 'India',
  city: '',
  service: SERVICES[0]?.slug ?? '',
  preferredTime: '',
  message: '',
  website: '',
};

export function ContactForm() {
  const [form, setForm] = useState<ContactSubmissionInput>(INITIAL_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const clientCheck = validateContactInput(form);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        referenceId?: string;
        errors?: Record<string, string>;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.message ?? 'Please check the form fields and try again.',
        );
      } else {
        setSubmittedMessage(
          data.message ?? 'Your enquiry has been received.',
        );
        setReferenceId(data.referenceId ?? null);
        setForm(INITIAL_STATE);
      }
    } catch {
      setServerError('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedMessage) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-teal-deep/25 bg-white p-8 text-center editorial-shadow"
      >
        <CircleCheckBig
          className="mx-auto h-10 w-10 text-copper"
          aria-hidden="true"
        />
        <h2 className="mt-4 font-display text-3xl font-semibold text-teal-deep">
          Enquiry Received
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-sage sm:text-base">
          {submittedMessage}
        </p>
        {referenceId && (
          <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-copper">
            Reference: {referenceId}
          </p>
        )}
        <button
          type="button"
          onClick={() => {
            setSubmittedMessage(null);
            setReferenceId(null);
          }}
          className="mt-6 rounded-full border border-border-warm bg-alabaster px-6 py-2.5 text-sm font-semibold text-teal-deep hover:border-copper"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-border-warm bg-white p-6 editorial-shadow sm:p-8"
    >
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-copper/40 bg-copper-soft/30 px-4 py-3 text-sm text-teal-deep"
        >
          {serverError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-teal-deep"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-copper">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-teal-deep"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-copper">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-teal-deep"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            placeholder="+91 / +1 / +44 ..."
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-copper">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-country"
            className="block text-sm font-medium text-teal-deep"
          >
            Country *
          </label>
          <select
            id="contact-country"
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
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-city"
            className="block text-sm font-medium text-teal-deep"
          >
            City
          </label>
          <input
            id="contact-city"
            type="text"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-teal-deep"
          >
            Consultation Topic *
          </label>
          <select
            id="contact-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
          >
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-time"
          className="block text-sm font-medium text-teal-deep"
        >
          Preferred Consultation Time &amp; Time Zone
        </label>
        <input
          id="contact-time"
          type="text"
          placeholder="e.g., Weekdays after 6:00 PM EST"
          value={form.preferredTime}
          onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-teal-deep"
        >
          Brief Overview of Your Question *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5 w-full rounded-xl border border-border-warm bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-copper focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-copper">{errors.message}</p>
        )}
      </div>

      <p className="text-xs leading-relaxed text-slate-sage">
        Privacy Notice: Your contact details and enquiry are used solely to
        respond to your consultation request and are kept strictly confidential.
      </p>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover disabled:opacity-60 sm:w-auto"
      >
        {submitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Consultation Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
}

