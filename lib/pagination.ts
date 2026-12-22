// Developer: Benedict O.

// Article cards are tall (full-width banners on phones, two-up rows on desktop),
// so six per page fills roughly three screens without an endless scroll
export const ARTICLE_PAGE_SIZE = 6;

// Quick-read rows are compact single lines, so ten fit the same amount of scrolling
export const NOTE_PAGE_SIZE = 10;

// Returns a sane 1-based page number from a raw ?page= value, falling back to the first page on junk input
export function parsePageParam(value: string | undefined): number {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

// Returns one clamped page of items plus the page count, so an out-of-range request lands on the last page instead of a blank archive
export function paginate<T>(items: T[], requestedPage: number, pageSize: number): { pageItems: T[]; page: number; totalPages: number } {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  // Clamp into range so hand-edited URLs (?page=99) still show content rather than an empty grid
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (page - 1) * pageSize;
  return { pageItems: items.slice(start, start + pageSize), page, totalPages };
}
