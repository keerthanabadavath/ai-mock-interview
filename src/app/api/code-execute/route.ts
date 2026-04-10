import { NextRequest, NextResponse } from 'next/server';

type PistonRuntime = { language: string; version: string; aliases?: string[] };

const PISTON_URL =
  process.env.PISTON_URL ||
  process.env.NEXT_PUBLIC_PISTON_URL ||
  '';

let runtimeCache: PistonRuntime[] | null = null;

async function getRuntimes(baseUrl: string): Promise<PistonRuntime[]> {
  const normalized = baseUrl.replace(/\/$/, '');
  const res = await fetch(`${normalized}/runtimes`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Failed to fetch runtimes: ${res.status} ${res.statusText}`);
  return res.json();
}

function pickVersion(runtimes: PistonRuntime[], language: string): string | null {
  const match = runtimes.filter((r) => r.language === language);
  if (!match.length) return null;
  return match
    .map((m) => m.version)
    .sort((a, b) => (a > b ? -1 : a < b ? 1 : 0))[0];
}

export async function POST(request: NextRequest) {
  try {
    const { language, code, stdin = '' } = await request.json();

    if (!language || !code) {
      return NextResponse.json({ error: 'language and code are required' }, { status: 400 });
    }

    if (!PISTON_URL) {
      return NextResponse.json(
        {
          error: 'Code execution is not configured',
          details:
            'Set PISTON_URL (recommended) or NEXT_PUBLIC_PISTON_URL to enable code execution.',
        },
        { status: 503 }
      );
    }

    if (!runtimeCache) runtimeCache = await getRuntimes(PISTON_URL);
    const version = pickVersion(runtimeCache, language);

    if (!version) {
      const supported = Array.from(new Set(runtimeCache.map((r) => r.language))).sort();
      return NextResponse.json(
        { error: `Language '${language}' is not available on configured Piston`, supported },
        { status: 400 }
      );
    }

    const res = await fetch(`${PISTON_URL.replace(/\/$/, '')}/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language,
        version,
        files: [{ content: code }],
        stdin,
      }),
    });

    const text = await res.text();
    if (!res.ok) {
      return NextResponse.json(
        { error: `Piston execution failed: ${res.status} ${res.statusText}`, details: text },
        { status: res.status }
      );
    }

    return NextResponse.json(JSON.parse(text));
  } catch (error) {
    console.error('Code execute error:', error);
    return NextResponse.json(
      {
        error: 'Failed to execute code',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

