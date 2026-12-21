// Developer: Benedict O.
import { redirect } from "next/navigation";

// Redirects the legacy Studio URL to the admin editor without rendering a page.
export default function StudioRedirect() {
  redirect("/admin");
}
