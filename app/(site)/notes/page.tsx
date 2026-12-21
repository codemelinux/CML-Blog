// Developer: Benedict O.
import { permanentRedirect } from "next/navigation";

// The archive lives on /blog now: articles and quick reads share one page with a type filter,
// so the old notes listing permanently redirects to the quick-reads view instead of splitting readers across two archives
export default function NotesPage() {
  permanentRedirect("/blog?type=note");
}
