import { NextResponse } from 'next/server';
import {
  getIndexNowUrls,
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOST,
  INDEXNOW_KEY,
} from '@/lib/indexnow';

export const dynamic = 'force-dynamic';

let submissionInProgress = false;

function errorMessage(status: number): string {
  switch (status) {
    case 400:
      return 'IndexNow rejected the request format. The submission was not accepted.';
    case 403:
      return 'IndexNow could not verify the public key. The submission was not accepted.';
    case 422:
      return 'IndexNow found a host or URL mismatch. The submission was not accepted.';
    case 429:
      return 'IndexNow rate-limited the request. The submission was not accepted.';
    default:
      if (status >= 500) {
        return 'IndexNow returned a server error. The submission status could not be confirmed.';
      }
      return `IndexNow returned an unexpected HTTP ${status} response. No URLs were submitted.`;
  }
}

export async function POST() {
  if (submissionInProgress) {
    return NextResponse.json(
      {
        ok: false,
        submittedCount: 0,
        message: 'A submission is already in progress. Please wait for it to finish.',
      },
      { status: 409 },
    );
  }

  const urlList = getIndexNowUrls();
  if (urlList.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        submittedCount: 0,
        message: 'The sitemap currently has no eligible URLs for the restricted host.',
      },
      { status: 422 },
    );
  }

  submissionInProgress = true;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify({
        host: INDEXNOW_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
      cache: 'no-store',
      signal: controller.signal,
    });

    if (response.status === 200 || response.status === 202) {
      const message = response.status === 202
        ? `IndexNow accepted ${urlList.length} sitemap ${urlList.length === 1 ? 'URL' : 'URLs'}; key validation is pending.`
        : `IndexNow accepted ${urlList.length} sitemap ${urlList.length === 1 ? 'URL' : 'URLs'}.`;

      return NextResponse.json(
        {
          ok: true,
          submittedCount: urlList.length,
          message,
          status: response.status,
        },
        { status: 200 },
      );
    }

    return NextResponse.json(
      {
        ok: false,
        submittedCount: 0,
        message: errorMessage(response.status),
        status: response.status,
      },
      { status: 502 },
    );
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'AbortError';
    return NextResponse.json(
      {
        ok: false,
        submittedCount: 0,
        message: timedOut
          ? 'The IndexNow request timed out. The submission status could not be confirmed.'
          : 'Unable to reach IndexNow because of a network or server error. The submission status could not be confirmed.',
      },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
    submissionInProgress = false;
  }
}

export function GET() {
  return NextResponse.json(
    { ok: false, submittedCount: 0, message: 'Method not allowed.' },
    { status: 405, headers: { Allow: 'POST' } },
  );
}
