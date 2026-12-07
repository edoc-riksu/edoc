"use client";
import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { AuthProvider, useAuth } from "../../context/AuthContext";
import SpaceBackdrop from "../../components/space/SpaceBackdrop";

function SignOutPanel() {
  const { signOut } = useAuth();
  const searchParams = useSearchParams();
  const callsign = searchParams.get("as");
  const [state, setState] = useState("working"); // working | done | error
  const headingRef = useRef(null);

  const run = useCallback(async () => {
    setState("working");
    const ok = await signOut();
    setState(ok ? "done" : "error");
  }, [signOut]);

  useEffect(() => {
    run();
    // Only once on mount - a retry re-runs it explicitly via the button below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (state !== "working") headingRef.current?.focus();
  }, [state]);

  return (
    <div className="gx-auth-panel" aria-live="polite">
      <p className="gx-auth-brand">edoc</p>

      {state === "working" && (
        <>
          <h1 className="gx-auth-title">Signing you out…</h1>
          <p className="gx-auth-sub">
            <Loader2 size={14} className="gx-auth-spin" aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 4 }} /> Saving
            your flight log first.
          </p>
        </>
      )}

      {state === "done" && (
        <>
          <h1 ref={headingRef} tabIndex={-1} className="gx-auth-title">
            See you soon{callsign ? `, ${callsign}` : ", pilot"}
          </h1>
          <p className="gx-auth-sub">
            <CheckCircle2 size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 4 }} />
            You&rsquo;ve signed out. Your progress is saved to your account, so you&rsquo;ll pick up exactly where you left off.
          </p>
          <Link href="/signin" className="gx-auth-btn" style={{ textDecoration: "none" }}>
            Sign back in
          </Link>
          <p className="gx-auth-foot">
            <Link href="/">Back to home</Link>
          </p>
          <p className="gx-auth-helper">On a shared computer, close this browser window too.</p>
        </>
      )}

      {state === "error" && (
        <>
          <h1 ref={headingRef} tabIndex={-1} className="gx-auth-title">
            We couldn&rsquo;t sign you out
          </h1>
          <p className="gx-auth-sub">
            <XCircle size={14} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 4 }} />
            The server didn&rsquo;t respond, so you may still be signed in on this device. Check your connection and try again.
          </p>
          <button type="button" className="gx-auth-btn" onClick={run}>
            Try again
          </button>
          <p className="gx-auth-foot">
            <Link href="/profile">Back to my profile</Link>
          </p>
        </>
      )}
    </div>
  );
}

export default function SignOutPage() {
  return (
    <AuthProvider>
      <div className="gx-auth">
        <SpaceBackdrop />
        <Suspense fallback={null}>
          <SignOutPanel />
        </Suspense>
      </div>
    </AuthProvider>
  );
}
