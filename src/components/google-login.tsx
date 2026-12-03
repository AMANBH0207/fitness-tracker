"use client";

import Script from "next/script";
import { useRef } from "react";
import { FcGoogle } from "react-icons/fc";

type Credential = { credential: string };
type GoogleIdentity = {
  initialize(options: { client_id: string; callback: (result: Credential) => void }): void;
  renderButton(target: HTMLElement, options: { type: "icon"; shape: "circle"; size: string; text: string }): void;
};

export default function GoogleLogin({ clientId, onError }: { clientId: string; onError: (message: string) => void }) {
  const button = useRef<HTMLDivElement>(null);
  async function authenticate({ credential }: Credential) {
    onError("");
    try {
      const response = await fetch("/api/auth/google", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
      });
      const data = await response.json();
      if (response.ok && data.success) window.location.assign("/dashboard");
      else onError(data.message || "Google sign-in failed. Please try again.");
    } catch {
      onError("FitTrack could not complete sign-in. Please try again.");
    }
  }
  return (
    <>
      <div className="relative mx-auto grid w-fit place-items-center rounded-full bg-transparent focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-emerald-500">
        <div ref={button} className="peer opacity-0" />
        <FcGoogle aria-hidden="true" className="pointer-events-none absolute size-6 peer-empty:hidden" />
      </div>
      <Script src="https://accounts.google.com/gsi/client"
        onError={() => onError("Google sign-in could not load. Refresh to try again.")}
        onReady={() => {
          const { google } = window as Window & { google?: { accounts: { id: GoogleIdentity } } };
          if (!google || !button.current) return;
          google.accounts.id.initialize({ client_id: clientId, callback: authenticate });
          google.accounts.id.renderButton(button.current, { type: "icon", shape: "circle", size: "medium", text: "continue_with" });
        }}
      />
    </>
  );
}
