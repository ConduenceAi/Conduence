/**
 * Sign-in shared between this site (conduence.xyz) and the app (app.conduence.xyz).
 *
 * The landing page signs people in with Google One Tap but keeps no session of
 * its own. It hands the new login to the app in a one-time cookie on
 * `.conduence.xyz` (the Supabase refresh token); the app reads and deletes it
 * on its next load. A second cookie holds only the account's name and email so
 * both sites can show who is signed in. The app keeps that one current and
 * clears both on sign-out.
 *
 * Cookie names and format must match the app: Conduence_Core
 * `frontend/lib/sharedAccount.ts`.
 */

/** Same Supabase project and public anon key the app serves from /api/config. */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || "https://jtqdxtfapbjfbduqchbo.supabase.co";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp0cWR4dGZhcGJqZmJkdXFjaGJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg4NTUyMDcsImV4cCI6MjEwNDQzMTIwN30.3BoIBQL-7l-YkbE2OKbB4w8NRqMcsLMYO71H_t9iV1A";
/** The Google OAuth web client behind the app's "Sign in with Google". */
export const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() ||
  "346141164736-umf7ecejf4enfmmro4vieia0h2cvq5r0.apps.googleusercontent.com";

export const ACCOUNT_COOKIE = "conduence_account";
export const HANDOFF_COOKIE = "conduence_handoff";
/** Fired on window when this page changes the account cookie. */
export const ACCOUNT_EVENT = "conduence:account";
/** An unused handoff (and the name shown with it) lapses after a day. */
const HANDOFF_MAX_AGE = 60 * 60 * 24;

export type Account = { name: string; email: string };

function domainAttribute(): string {
  const host = window.location.hostname;
  return host === "conduence.xyz" || host.endsWith(".conduence.xyz") ? "; Domain=conduence.xyz" : "";
}

function setCookie(name: string, value: string, maxAgeSeconds: number): void {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${value}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}${domainAttribute()}`;
}

export function getCookie(name: string): string | null {
  for (const part of document.cookie.split(";")) {
    const eq = part.indexOf("=");
    if (eq > 0 && part.slice(0, eq).trim() === name) return part.slice(eq + 1).trim();
  }
  return null;
}

/** The signed-in account from the shared cookie, or null when signed out. */
export function parseAccount(raw: string | null | undefined): Account | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(decodeURIComponent(raw)) as Partial<Account>;
    const email = String(value.email || "").trim();
    if (!email) return null;
    return { email, name: String(value.name || "").trim() };
  } catch {
    return null;
  }
}

export function readAccount(): Account | null {
  return parseAccount(getCookie(ACCOUNT_COOKIE));
}

type SupabaseUser = {
  email?: string;
  user_metadata?: Record<string, unknown>;
};

function displayName(user: SupabaseUser): string {
  const meta = user.user_metadata || {};
  for (const candidate of [meta.full_name, meta.name, meta.given_name]) {
    const name = String(candidate || "").trim();
    if (name) return name;
  }
  return "";
}

/**
 * Exchange a Google One Tap credential for a Conduence login and hand it to
 * the app. `nonce` is the raw value whose SHA-256 was given to Google.
 */
export async function signInWithGoogleCredential(idToken: string, nonce: string): Promise<Account> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=id_token`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ provider: "google", id_token: idToken, nonce }),
  });
  const body = (await res.json().catch(() => null)) as
    | { refresh_token?: string; user?: SupabaseUser; error_description?: string; msg?: string }
    | null;
  const refreshToken = body?.refresh_token;
  const email = String(body?.user?.email || "").trim();
  if (!res.ok || !refreshToken || !email) {
    throw new Error(body?.error_description || body?.msg || `Google sign-in failed (HTTP ${res.status})`);
  }
  const account: Account = { email, name: body?.user ? displayName(body.user) : "" };
  setCookie(HANDOFF_COOKIE, encodeURIComponent(refreshToken), HANDOFF_MAX_AGE);
  setCookie(ACCOUNT_COOKIE, encodeURIComponent(JSON.stringify(account)), HANDOFF_MAX_AGE);
  window.dispatchEvent(new Event(ACCOUNT_EVENT));
  return account;
}
