import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Al Amana Technologies",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="container-shell grid min-h-[55vh] content-center py-16">
      <p className="eyebrow"><span className="eyebrow-dot" />PAGE NOT FOUND</p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">We could not find that page.</h1>
      <p className="mt-4 max-w-xl leading-7 text-muted">Try the services hub or return to the Al Amana Technologies homepage.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link className="button button-dark" href="/">Go to homepage</Link>
        <Link className="button button-outline" href="/services">Browse services</Link>
      </div>
    </main>
  );
}
