"use client";
import Link from "next/link";
import "./auth-tabs.css";

export default function AuthTabs({ active, returnTo }) {
  const q = returnTo ? `?returnTo=${encodeURIComponent(returnTo)}` : "";
  return (
    <nav className="gx-auth-tabs" aria-label="Account">
      <Link href={`/signin${q}`} className="gx-auth-tab" aria-current={active === "signin" ? "page" : undefined}>
        Sign in
      </Link>
      <Link href={`/signup${q}`} className="gx-auth-tab" aria-current={active === "signup" ? "page" : undefined}>
        Create account
      </Link>
    </nav>
  );
}
