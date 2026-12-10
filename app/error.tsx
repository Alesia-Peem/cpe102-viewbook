"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Shown if a page fails while rendering in the browser; "Try again" re-renders it. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="page-head" style={{ minHeight: "100svh", borderBottom: 0 }}>
      <div className="wrap">
        <p className="label mono">Something went wrong</p>
        <h1 className="page-title">This page could not be shown</h1>
        <p className="lede" style={{ marginTop: 24 }}>
          Try loading it again. If it keeps happening, go back to the start.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
          <button type="button" onClick={reset} className="btn btn-primary">
            Try again
          </button>
          <Link href="/" className="btn btn-quiet">
            Back to the start
          </Link>
        </div>
      </div>
    </section>
  );
}
