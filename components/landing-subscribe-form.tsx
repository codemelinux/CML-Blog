// Developer: Benedict O.
import { siteConfig } from "@/lib/site";

// Returns an explicit email request link rather than implying automatic subscription.
export function LandingSubscribeForm() {
  const subject = encodeURIComponent("CodeMeLinux email updates");
  const body = encodeURIComponent("Hi Benedict, I would like to receive email updates when you publish new CodeMeLinux articles and notes.");
  return <a className="cml-text-link" href={"mailto:" + siteConfig.email + "?subject=" + subject + "&body=" + body}>Request email updates →</a>;
}
