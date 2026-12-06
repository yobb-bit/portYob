import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center py-16">
      <div className="mx-auto max-w-2xl px-6">
        <p className="font-pixel text-sm text-gray-400 lowercase mb-3">
          404 — not found
        </p>
        <h1 className="font-pixel text-3xl sm:text-4xl lowercase text-ink mb-4">
          page not found.
        </h1>
        <p className="text-[15px] text-gray-500 max-w-md mb-7">
          That route doesn&apos;t exist on portYob. Head back to the homepage to explore projects and experience.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2 text-[13px] font-medium text-bg hover:opacity-85"
        >
          <ArrowLeft size={13} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
