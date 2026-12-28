"use client";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-code">404</span>

        <h1>Lost in Vice City?</h1>

        <p>
          Looks like this page doesn&apos;t exist or may have been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="not-found-actions">
          <Link href="/" className="not-found-home">
            <Home size={18} />
            Back to Home
          </Link>

          <button
            type="button"
            className="not-found-back"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}