// Developer: Benedict O.
import Link from "next/link";

type PageItem = number | "ellipsis";

type PaginationProps = {
  page: number; // current page, already clamped by the caller
  totalPages: number;
  hrefForPage: (page: number) => string; // builds the URL for a target page, keeping any active filters
  label: string; // accessible name for the nav landmark, e.g. "Articles pages"
};

// Builds the compact page list: every number for short archives, first/last plus a window around the current page once the archive grows
function pageWindow(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, index) => index + 1);
  const pages = new Set([1, totalPages, page - 1, page, page + 1]);
  const sorted = [...pages].filter((candidate) => candidate >= 1 && candidate <= totalPages).sort((a, b) => a - b);
  // Gaps larger than one step collapse to a single quiet ellipsis instead of repeating dots
  const items: PageItem[] = [];
  sorted.forEach((candidate, index) => {
    if (index > 0 && candidate - sorted[index - 1] > 1) items.push("ellipsis");
    items.push(candidate);
  });
  return items;
}

// Renders prev / numbered / next navigation for archive listings; renders nothing when everything fits on one page
export function Pagination({ page, totalPages, hrefForPage, label }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="cml-pagination" aria-label={label}>
      {page > 1 ? (
        <Link className="cml-pagination-link" href={hrefForPage(page - 1)} rel="prev">← Prev</Link>
      ) : (
        <span className="cml-pagination-link is-disabled" aria-disabled="true">← Prev</span>
      )}

      {/* Number run: on phones CSS hides every number except the current pill, leaving prev / count / next */}
      {pageWindow(page, totalPages).map((item, index) =>
        item === "ellipsis" ? (
          <span key={`ellipsis-${index}`} className="cml-pagination-ellipsis" aria-hidden="true">…</span>
        ) : item === page ? (
          <span key={item} className="cml-pagination-link cml-pagination-number is-active" aria-current="page">{item}</span>
        ) : (
          <Link key={item} className="cml-pagination-link cml-pagination-number" href={hrefForPage(item)}>{item}</Link>
        )
      )}

      {page < totalPages ? (
        <Link className="cml-pagination-link" href={hrefForPage(page + 1)} rel="next">Next →</Link>
      ) : (
        <span className="cml-pagination-link is-disabled" aria-disabled="true">Next →</span>
      )}

      {/* Visible only on phones, where the number run collapses to the current pill */}
      <span className="cml-pagination-count" aria-hidden="true">Page {page} of {totalPages}</span>
    </nav>
  );
}
