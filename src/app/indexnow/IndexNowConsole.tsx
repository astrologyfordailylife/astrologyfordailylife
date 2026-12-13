'use client';

import { LoaderCircle, Send, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

interface IndexNowConsoleProps {
  sitemapUrlCount: number;
}

interface SubmissionResult {
  ok: boolean;
  submittedCount: number;
  message: string;
  status?: number;
}

export function IndexNowConsole({ sitemapUrlCount }: IndexNowConsoleProps) {
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  async function submitToIndexNow() {
    if (submitting || sitemapUrlCount === 0) return;

    setSubmitting(true);
    setResult(null);

    try {
      const response = await fetch('/api/indexnow/', {
        method: 'POST',
        headers: { Accept: 'application/json' },
      });

      const body = (await response.json()) as SubmissionResult;
      setResult({
        ok: response.ok && body.ok,
        submittedCount: body.submittedCount ?? 0,
        message: body.message ?? 'The submission returned an unexpected response.',
        status: body.status,
      });
    } catch {
      setResult({
        ok: false,
        submittedCount: 0,
        message: 'The browser could not contact the submission service. No URLs were submitted.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <section
        aria-labelledby="submission-status-heading"
        className="rounded-2xl border border-border-warm bg-white p-5 shadow-[0_12px_32px_-18px_rgba(14,38,35,0.28)] sm:p-7"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper-soft text-copper" aria-hidden="true">
            <ShieldCheck size={20} strokeWidth={1.8} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-copper">
              Submission target
            </p>
            <h2 id="submission-status-heading" className="mt-1 font-display text-2xl font-semibold text-teal-deep">
              IndexNow publish queue
            </h2>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="border-l-2 border-copper pl-4">
                <dt className="text-xs font-semibold text-slate-sage">Sitemap URLs</dt>
                <dd className="mt-1 font-display text-3xl font-semibold text-teal-deep">
                  {sitemapUrlCount}
                </dd>
              </div>
              <div className="border-l-2 border-sandstone pl-4">
                <dt className="text-xs font-semibold text-slate-sage">Endpoint host</dt>
                <dd className="mt-1 break-all text-sm font-semibold text-teal-deep">
                  www.astrologyfordailylife.com
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <button
          type="button"
          onClick={submitToIndexNow}
          disabled={submitting || sitemapUrlCount === 0}
          className="primary-cta mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold sm:w-auto"
        >
          {submitting ? (
            <>
              <LoaderCircle className="animate-spin" size={18} aria-hidden="true" />
              Submitting…
            </>
          ) : (
            <>
              <Send size={17} aria-hidden="true" />
              Submit now
            </>
          )}
        </button>
      </section>

      <aside
        aria-label="Submission result"
        aria-live="polite"
        aria-atomic="true"
        className={[
          'min-h-44 rounded-2xl border p-5 sm:p-6',
          result?.ok
            ? 'border-teal-deep/20 bg-teal-deep text-alabaster'
            : result
              ? 'border-copper/25 bg-[#fff8f2]'
              : 'border-border-warm bg-oat/55',
        ].join(' ')}
      >
        <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${result?.ok ? 'text-bronze' : 'text-copper'}`}>
          Result
        </p>
        {submitting ? (
          <div className="mt-4">
            <h3 className="font-display text-2xl font-semibold text-teal-deep">Contacting IndexNow</h3>
            <p className="mt-2 text-sm leading-6 text-slate-sage">The sitemap is being submitted from the server.</p>
          </div>
        ) : result ? (
          <div className="mt-4">
            <h3 className={`font-display text-2xl font-semibold ${result.ok ? 'text-alabaster' : 'text-teal-deep'}`}>
              {result.ok ? 'Submission accepted' : 'Submission failed'}
            </h3>
            <p className={`mt-2 text-sm leading-6 ${result.ok ? 'text-alabaster/80' : 'text-slate-sage'}`}>
              {result.message}
            </p>
            <p className={`mt-4 border-t pt-4 text-xs font-bold uppercase tracking-[0.12em] ${result.ok ? 'border-white/15 text-bronze' : 'border-copper/15 text-copper'}`}>
              URLs submitted: {result.submittedCount}
            </p>
          </div>
        ) : (
          <div className="mt-4">
            <h3 className="font-display text-2xl font-semibold text-teal-deep">
              {sitemapUrlCount === 0 ? 'No URLs available' : 'Ready to submit'}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-sage">
              {sitemapUrlCount === 0
                ? 'The sitemap is empty or contains no eligible URLs.'
                : 'Review the sitemap count, then submit once.'}
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
