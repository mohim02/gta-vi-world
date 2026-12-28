"use client";

import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">
          <AlertTriangle size={64} />
        </span>

        <h1>Something Went Wrong</h1>

        <p>
          An unexpected error occurred. Please try again or return to the
          homepage.
        </p>

        <div className="not-found-actions">
          <button
            type="button"
            className="not-found-home"
            onClick={() => reset()}
          >
            <RefreshCw size={18} />
            Try Again
          </button>

          <Link href="/" className="not-found-back">
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}