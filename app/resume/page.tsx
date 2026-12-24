import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/lib/data";
import { absoluteUrl } from "@/lib/site";
import { withBase } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}.`,
  alternates: { canonical: absoluteUrl("/resume") },
  robots: { index: false, follow: true },
};

export default function ResumePage() {
  const pdfUrl = withBase("/resume.pdf");

  return (
    <main
      id="main"
      className="mx-auto flex h-[calc(100dvh-3rem)] w-full max-w-5xl flex-col border-x border-dashed border-line"
    >
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-6">
        <Link href="/" className="font-mono text-xs text-muted hover:text-fg">
          ← Home
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-muted hover:text-fg"
          >
            Open PDF
          </a>
          <a
            href={pdfUrl}
            download="resume.pdf"
            className="rounded-md border border-line px-3 py-1.5 font-mono text-xs text-muted hover:text-fg"
          >
            Download PDF
          </a>
        </div>
      </div>

      <object
        data={pdfUrl}
        type="application/pdf"
        aria-label={`Resume of ${profile.name}`}
        className="min-h-[70vh] w-full flex-1 bg-card"
      >
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <p className="text-sm text-muted">
            Your browser cannot display PDF files inline.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-line px-4 py-2 font-mono text-xs text-fg hover:bg-chip"
            >
              Open PDF
            </a>
            <a
              href={pdfUrl}
              download="resume.pdf"
              className="rounded-md border border-line px-4 py-2 font-mono text-xs text-muted hover:text-fg"
            >
              Download PDF
            </a>
          </div>
        </div>
      </object>
    </main>
  );
}
