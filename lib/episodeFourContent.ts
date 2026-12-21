// Developer: Benedict O.
import { createEpisodeBundle, type EpisodeQuickRead } from "@/lib/episodeBundle";
import { episodeLink, episodeText } from "@/lib/episodeContent";

const ARTICLE_CONTENT = [
  episodeText("intro", "Could you switch to Linux tomorrow without breaking your routine? That question becomes much easier to answer when you replace a list of applications with a short list of tasks. Opening a workbook, producing a monthly report, and sending an editable design back to a client are different tests."),
  episodeText("episode", "In CodeMeLinux episode four, I check three areas that can decide a move: work, creative handoffs, and games. The aim is to discover the awkward requirement while Windows is still available, then make the decision from evidence."),
  episodeText("must-haves-heading", "Write Three Tasks You Cannot Lose", "h2"),
  episodeText("must-haves", "Start with three things you actually do each week. Be specific enough to test the result. Instead of Excel, write run the monthly report using its macro button. Instead of Photoshop, write edit a layered client file and return it with the layers intact. For a game, record its exact name and the mode you play."),
  episodeText("devices", "If you do not play games, give that slot to a printer, scanner, audio interface, or another device you depend on. Define success in the same practical terms: complete the job with the settings and output you need. A successful login or an application launch is only the beginning."),
  episodeText("browser-heading", "Try The Browser Workflow You Already Have", "h2"),
  episodeText("browser", "The episode begins with Outlook on the web. You can test the browser version from Windows before changing operating systems. Sign in through your normal route and try the action you rely on: attaching a document, finding a meeting, or using the calendar."),
  episodeText("browser-proof", "That first result tells you whether the browser workflow is a plausible replacement. Check the same task again in the browser and Linux setup you intend to use. Account policies, browser support, and individual features can affect the result, so avoid treating one successful page load as a complete pass."),
  episodeText("macro-heading", "Check What The Spreadsheet Button Does", "h2"),
  episodeText("macro", "Suppose your report workbook opens in the browser and the cells look correct. Now press the button that actually generates the report. If it depends on VBA, the browser version of Excel is a problem: Excel for the web does not run VBA macros."),
  episodeLink("macro-reference", "Microsoft documents that distinction in ", { label: "Work With VBA Macros In Excel For The Web", href: "https://support.microsoft.com/en-us/excel/work-with-vba-macros-in-excel-for-the-web" }),
  episodeText("macro-fallback", "Being able to edit a workbook containing a macro does not establish that its automation works. Keep a working Windows route for that report until you have tested another way to produce the required output. A replacement workflow can be worthwhile, but it needs its own test."),
  episodeText("handoff-heading", "Test The File You Have To Return", "h2"),
  episodeText("photoshop", "Desktop Photoshop's published requirements cover Windows and macOS. If that exact desktop application is part of a client's requirements, include it in the decision. If another editor is acceptable, test the whole exchange rather than only the first open."),
  episodeLink("photoshop-reference", "Check the supported platforms in ", { label: "Adobe's Photoshop Technical Requirements", href: "https://helpx.adobe.com/photoshop/desktop/get-started/technical-requirements-installation/adobe-photoshop-on-desktop-technical-requirements.html" }),
  episodeText("handoff-test", "Make a copy of a representative project. Open the copy in the proposed editor, change a layer, save it, and reopen it in Photoshop. Inspect the fonts, effects, and editable layers the recipient needs. A flattened picture may look right while failing the actual handoff."),
  episodeText("handoff-scope", "Keep the original safe while experimenting. The useful verdict is that the edited copy can complete the real workflow, including the return trip. If you have not checked that final step, leave the task marked as needing a test."),
  episodeText("game-heading", "Try The Match You Actually Play", "h2"),
  episodeText("game", "For gaming, start with the exact game's system requirements and the publisher's support information. Proton can make Windows games playable on Linux, but support still depends on the title and its features. A Steam Deck compatibility result is useful evidence about the Deck, rather than a guarantee for every PC."),
  episodeText("match", "Test the mode you care about. Getting to the main menu does not prove that an online match, a controller, or a required anti-cheat component will work. Read the support information first, then try the real task on your intended setup before making it a must-have you consider covered."),
  episodeLink("game-reference", "Valve explains the compatibility layer and developer-side support considerations in ", { label: "Steamworks: Proton", href: "https://partner.steamgames.com/doc/steamhardware/proton" }),
  episodeText("verdict-heading", "Give Each Task A Clear Verdict", "h2"),
  episodeText("verdict", "Use three labels for your three tasks. Covered means you tried it and it produced the result you need. Needs A Test means the documentation looks promising but the real task is still unproven. Keep Windows For Now means a requirement is missing or your fallback is not ready."),
  episodeText("dealbreaker", "One task can outweigh several successes. If your job depends on the monthly macro, working email does not cancel out a report you cannot produce. Keeping Windows available while you try Linux separately can be the practical outcome of the test."),
  episodeText("ai-heading", "Ask AI For A Source And A Test", "h2"),
  episodeText("prompt", "Give the assistant the app name, version, and feature you need. Ask: Is this exact feature supported on Linux or in the browser? Give me the official source and one thing I can test before switching.", "blockquote"),
  episodeText("ai", "Open the source yourself and check that it answers the feature question. Describe the workflow without uploading a private workbook, client project, or account information. The assistant can help you find the right question; the completed task supplies the evidence for your decision."),
  episodeText("closing", "The decision to switch becomes clearer when every must-have has a result you can explain. Test the report, the return file, and the actual match. Then decide which operating system arrangement lets you keep doing your work."),
  episodeText("references", "Episode And References", "h2")
];

const QUICK_READS: EpisodeQuickRead[] = [
  {
    slug: "test-the-macro-before-switching-to-linux",
    title: "Test The Macro Before Switching To Linux",
    excerpt: "A workbook opening in your browser does not prove that the button producing your monthly report will run.",
    body: [
      episodeText("setup", "Episode four separates opening a spreadsheet from completing the work inside it. A monthly report may depend on a VBA macro hidden behind a button. The cells can look correct even when that button has no working browser equivalent."),
      episodeText("limit", "Excel for the web can work with some macro-containing workbooks, but it cannot run their VBA macros. Check Microsoft's support information, then test the actual report-producing action before relying on a browser replacement."),
      episodeText("result", "Write the task as run the monthly report, not simply use Excel. If it is essential and the alternative has not passed, keep the working Windows route available. A file that opens is useful evidence; a report you can produce is the result you need.")
    ]
  },
  {
    slug: "check-the-return-trip-for-creative-files",
    title: "Check The Return Trip For Creative Files",
    excerpt: "Open, edit, save, and reopen a copy in the recipient's editor. The handoff is part of the compatibility test.",
    body: [
      episodeText("setup", "An alternative editor can show a Photoshop project without preserving everything the next person needs. Episode four checks the whole handoff: a client expects an editable file back, so visual similarity alone is not enough."),
      episodeText("test", "Copy a representative project. Open it in the proposed editor, change a layer, save it, then reopen the copy in Photoshop. Inspect the fonts, layers, and effects involved in the real assignment."),
      episodeText("verdict", "A flattened image may be a successful export and still be the wrong deliverable. Define the expected return format before testing, and keep the original project safe. Mark the workflow covered only after the copy makes the full round trip successfully.")
    ]
  },
  {
    slug: "test-an-online-match-not-just-the-menu",
    title: "Test An Online Match, Not Just The Menu",
    excerpt: "For a must-have game, verify the exact title, multiplayer mode, and intended Linux setup before calling it covered.",
    body: [
      episodeText("setup", "A game reaching its main menu does not establish that the multiplayer mode you use with friends is ready. Episode four treats the mode as part of the requirement, alongside the exact game's name."),
      episodeText("check", "Read the publisher's Linux support information and check any anti-cheat requirements. Steam Deck compatibility and Proton reports can help you decide what to test, but they do not replace a result on your own intended setup."),
      episodeText("verdict", "Try the actual match when the documented support makes that appropriate. Until then, use Needs A Test as the verdict. Keeping that distinction clear prevents a promising launch screen from becoming an assumption about your weekly gaming routine.")
    ]
  }
];

export const { post: EPISODE_FOUR_POST, notes: EPISODE_FOUR_NOTES } = createEpisodeBundle({
  episodeNumber: 4,
  episodeLabel: "Four",
  slug: "switch-to-linux-test-your-three-must-haves",
  title: "Switch To Linux? Test These Three Things Before You Do",
  excerpt: "Test your work, creative handoffs, and games before switching. A practical way to identify what works and where you still need Windows.",
  category: "Linux",
  videoUrl: "https://www.youtube.com/watch?v=DN0Krri3ZpI",
  coverImage: "/images/posts/episode-04.jpg",
  publishedAt: "2026-12-22",
  tags: [{ slug: "linux", label: "Linux" }, { slug: "developer-tools", label: "Developer Tools" }],
  content: ARTICLE_CONTENT,
  quickReads: QUICK_READS
});
