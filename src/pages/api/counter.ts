// Public views + clicks counter. Deployed as a Vercel serverless function.
// On-demand (not prerendered). Increments locked-down Supabase counters via a
// `security definer` RPC and returns { views, clicks }.
//
// Security model (see supabase/schema.sql):
//   - SUPABASE_ANON_KEY can ONLY call the increment RPC (enforced by RLS +
//     security definer). It cannot read/write any table directly.
//   - We rate-limit per IP here as a second line of defense.

import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';

export const prerender = false;

type Kind = 'view' | 'click';

const SUPABASE_URL = import.meta.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.SUPABASE_ANON_KEY;

// Lazily create the client so a missing env var never crashes the build.
function getClient() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false },
  });
}

// Naive in-memory rate limiter (per warm instance). Good enough as a guardrail;
// pair with Supabase-side constraints for real protection.
const HITS = new Map<string, { count: number; ts: number }>();
const WINDOW_MS = 10_000;
const MAX_PER_WINDOW = 20;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = HITS.get(ip);
  if (!rec || now - rec.ts > WINDOW_MS) {
    HITS.set(ip, { count: 1, ts: now });
    return false;
  }
  rec.count += 1;
  return rec.count > MAX_PER_WINDOW;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = clientAddress || 'unknown';
  if (rateLimited(ip)) return json({ error: 'rate_limited' }, 429);

  let kind: Kind = 'view';
  let clicks = 1;
  try {
    const body = await request.json();
    if (body?.kind === 'click') kind = 'click';
    if (typeof body?.clicks === 'number') {
      clicks = Math.max(1, Math.min(50, Math.floor(body.clicks)));
    }
  } catch {
    // default to a single view increment
  }

  const supabase = getClient();
  if (!supabase) {
    // Env not configured yet — respond gracefully so the UI degrades cleanly.
    return json({ views: null, clicks: null, configured: false });
  }

  const { data, error } = await supabase.rpc('increment_counter', {
    p_kind: kind,
    p_amount: kind === 'click' ? clicks : 1,
  });

  if (error) return json({ error: 'increment_failed' }, 500);

  // RPC returns the current totals as { views, clicks }.
  return json({ views: data?.views ?? null, clicks: data?.clicks ?? null, configured: true });
};

// A GET returns current totals without incrementing (optional convenience).
export const GET: APIRoute = async () => {
  const supabase = getClient();
  if (!supabase) return json({ views: null, clicks: null, configured: false });
  const { data, error } = await supabase.rpc('get_counters');
  if (error) return json({ error: 'read_failed' }, 500);
  return json({ views: data?.views ?? null, clicks: data?.clicks ?? null, configured: true });
};
