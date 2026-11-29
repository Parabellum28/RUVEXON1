"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("RUVEXON page error:", error);
  }, [error]);

  return (
    <main className="not-found-page">
      <section className="section">
        <div className="container not-found-inner">
          <span className="eyebrow">500 / SOMETHING WENT WRONG</span>
          <h1>We hit an unexpected error.</h1>
          <p>
            The page could not be loaded. You can try again, or return to the homepage.
          </p>
          <div className="not-found-actions">
            <button className="button button-primary" onClick={reset} type="button">
              Try again <ArrowRight size={16} />
            </button>
            <Link className="text-button" href="/">Back to home <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
