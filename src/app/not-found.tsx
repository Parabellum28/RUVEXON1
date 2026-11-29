import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <section className="section">
        <div className="container not-found-inner">
          <span className="eyebrow">404 / PAGE NOT FOUND</span>
          <h1>This page took a wrong turn.</h1>
          <p>
            The page you are looking for may have moved, or the link may be out of date.
            Head back to the homepage or explore the product catalogue.
          </p>
          <div className="not-found-actions">
            <Link className="button button-primary" href="/">Back to home <ArrowRight size={16} /></Link>
            <Link className="text-button" href="/products">Browse products <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
