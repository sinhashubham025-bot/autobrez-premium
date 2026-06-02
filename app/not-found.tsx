import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6">
      <div className="flex max-w-md flex-col items-center gap-5 text-center">
        <span className="font-display text-7xl font-bold text-gradient-gold">
          404
        </span>
        <h1 className="font-display text-2xl font-semibold text-cream">
          This window leads nowhere
        </h1>
        <p className="text-sm leading-relaxed text-cream/65">
          The page you&apos;re looking for has moved or never existed. Let&apos;s
          get you back to the light.
        </p>
        <Link href="/" className="btn-gold mt-2">
          Return Home
        </Link>
      </div>
    </section>
  );
}
