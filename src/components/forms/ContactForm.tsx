'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';
import { createWhatsAppMessage, createWhatsAppUrl } from '@/lib/whatsapp';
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
  consent: false,
  website: '',
};

export function ContactForm() {
  const [form, setForm] = useState<ContactSubmissionInput>(INITIAL_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [whatsAppUrl, setWhatsAppUrl] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    const clientCheck = validateContactInput(form);
    if (!clientCheck.valid) {
      setErrors(clientCheck.errors);
      return;
    }

    setErrors({});
    const selectedService = SERVICES.find(
      (service) => service.slug === form.service,
    );
    const message = createWhatsAppMessage('New consultation enquiry', [
      { label: 'Name', value: form.name },
      { label: 'Email', value: form.email },
      { label: 'Phone / WhatsApp', value: form.phone },
      { label: 'Country', value: form.country },
      { label: 'City', value: form.city },
      {
        label: 'Consultation topic',
        value: selectedService?.shortTitle ?? form.service,
      },
      { label: 'Preferred time and time zone', value: form.preferredTime },
      { label: 'Question', value: form.message },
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
        className="rounded-2xl border border-teal-deep/25 bg-white p-8 text-center editorial-shadow"
      >
        <Send
          className="mx-auto h-10 w-10 text-copper"
          aria-hidden="true"
        />
        <h2 className="mt-4 font-display text-3xl font-semibold text-teal-deep">
          WhatsApp Message Ready
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-sage sm:text-base">
          WhatsApp should open with your enquiry prepared. Review the details
          and tap Send in WhatsApp to submit it. This website cannot confirm
          whether you sent the message.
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
          Edit enquiry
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

      {formError && (
        <div
          role="alert"
          className="rounded-xl border border-copper/40 bg-copper-soft/30 px-4 py-3 text-sm text-teal-deep"
        >
          {formError}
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
          placeholder="e.g., Any time (24/7) or your preferred local time"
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
          maxLength={2000}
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

      <label className="flex items-start gap-3 text-xs leading-relaxed text-slate-sage">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          aria-invalid={Boolean(errors.consent)}
          className="mt-1 h-4 w-4 rounded border-border-warm text-copper focus:ring-copper"
        />
        <span>
          I understand this opens WhatsApp with my details prefilled. The
          message is shared only if I tap Send in WhatsApp, which handles it
          under its own privacy practices. See our{' '}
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

      <p className="text-xs leading-relaxed text-slate-sage">
        Do not include information you are uncomfortable sharing through
        WhatsApp. Your form details are not sent until you press Send there.
      </p>

      <button
        type="submit"
        className="primary-cta inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>Continue to WhatsApp</span>
      </button>
    </form>
  );
}

