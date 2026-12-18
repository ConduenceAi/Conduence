"use client";

import { useEffect } from "react";

import { GOOGLE_CLIENT_ID, readAccount, signInWithGoogleCredential } from "@/lib/account";

type GoogleIdentity = {
  initialize(config: Record<string, unknown>): void;
  prompt(): void;
  cancel(): void;
};

declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleIdentity } };
  }
}

const SCRIPT_SRC = "https://accounts.google.com/gsi/client";

function loadGoogleScript(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("Google sign-in script failed to load")), {
      once: true,
    });
  });
}

/**
 * Google answers One Tap only on an Authorized JavaScript origin of the
 * client, and only https://conduence.xyz is one. Anywhere else (localhost,
 * Vercel previews) the box would end in "Error 400: origin_mismatch", and the
 * login could not reach the app anyway: the handoff cookie lives on
 * .conduence.xyz. Add an origin in Google Cloud Console before listing it here.
 */
const ONE_TAP_HOSTS = new Set(["conduence.xyz"]); // www 301s to the apex

function isRegisteredOrigin(): boolean {
  return window.location.protocol === "https:" && ONE_TAP_HOSTS.has(window.location.hostname);
}

function randomNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Google's "Continue as …" box (One Tap), top right. It lists the Google
 * accounts signed in to this browser; picking one signs the visitor in to
 * Conduence and the app picks the login up on its next load. Hidden when
 * someone is already signed in. The site has no Login button; this box is
 * how we keep the emails of visitors who pick an account. The app asks those
 * new accounts for an invite code before it opens.
 */
export function GoogleOneTap() {
  useEffect(() => {
    if (!isRegisteredOrigin() || readAccount()) return;
    let cancelled = false;

    (async () => {
      try {
        await loadGoogleScript();
        const id = window.google?.accounts?.id;
        if (cancelled || !id) return;
        // Google signs the hash into the token; Supabase checks it against the raw value.
        const nonce = randomNonce();
        const hashedNonce = await sha256Hex(nonce);
        if (cancelled) return;
        id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          nonce: hashedNonce,
          context: "signin",
          auto_select: false,
          cancel_on_tap_outside: false,
          itp_support: true,
          use_fedcm_for_prompt: true,
          callback: async ({ credential }: { credential?: string }) => {
            if (!credential) return;
            try {
              await signInWithGoogleCredential(credential, nonce);
            } catch (error) {
              console.warn("[conduence] Google One Tap sign-in failed:", error);
            }
          },
        });
        id.prompt();
      } catch (error) {
        console.warn("[conduence] Google One Tap unavailable:", error);
      }
    })();

    return () => {
      cancelled = true;
      window.google?.accounts?.id?.cancel();
    };
  }, []);

  return null;
}
