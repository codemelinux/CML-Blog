// Developer: Benedict O.
import Link from "next/link";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  newCount?: number;
  viewAllHref?: string;
  viewAllLabel?: string;
};

// Renders a listing-page heading block: mono eyebrow, display title, muted description, optional new-count note and view-all link
export function SectionHeading({ eyebrow, title, description, newCount, viewAllHref, viewAllLabel }: SectionHeadingProps) {
  return (
    <div className="cml-page-heading">
      <div>
        <p className="cml-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <p className="max-w-xl text-sm leading-relaxed text-ref-muted">{description}</p>
          {/* New-this-month count is quiet meta text with one small neon dot, not a glowing badge */}
          {newCount !== undefined && newCount > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ref-border bg-ref-ice px-2.5 py-1 font-mono text-[11px] font-bold text-ref-black">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-ref-neon" aria-hidden="true" />
              {newCount} new this month
            </span>
          )}
        </div>
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap border-b-2 border-ref-neon pb-0.5 text-sm font-bold text-ref-black"
        >
          {viewAllLabel ?? "View all →"}
        </Link>
      )}
    </div>
  );
}
