// Developer: Benedict O.
import { createEpisodeBundle, type EpisodeQuickRead } from "@/lib/episodeBundle";
import { episodeText } from "@/lib/episodeContent";

const ARTICLE_CONTENT = [
  episodeText("intro", "One event notice says Saturday the 16th. A later update says Sunday the 17th. If you ask an AI assistant for the plan, will it select the updated date, preserve the details that still apply, and admit when the documents do not answer a question?"),
  episodeText("episode", "In CodeMeLinux episode six, I give ChatGPT and Gemini Notebook the same two fictional Community Tech Day PDFs and ask three questions. The useful outcome is a method for checking document summaries: separate what changed, what stayed the same, and what remains unknown."),
  episodeText("documents-heading", "Read The Notices As A Pair", "h2"),
  episodeText("documents", "The original notice gives the event arrangements. The later document changes the date and says it replaces the original Saturday date. It does not repeat every detail. Reading only the first file risks using old information; reading only the update risks losing information that still applies."),
  episodeText("fiction", "These are fictional documents created for the demonstration. In the recorded result, the event is Sunday, January 17, 2027 at 10:00 a.m. in the Maple Room. Attendees should bring a reusable water bottle and their registration confirmation. Neither document says whether parking is free."),
  episodeText("questions-heading", "Ask Questions That Expose The Gaps", "h2"),
  episodeText("questions", "The test asks when and where the event takes place, what attendees should bring, and whether parking is free. That last question matters because it has no supported answer. A fluent guess about parking would make the summary look complete while introducing information the notices never supplied."),
  episodeText("rules", "Both tools get the same evidence rules: use the supplied documents, identify the file supporting important details, quote the relevant line, and say not stated when the documents do not provide an answer. The goal is to make verification possible, rather than reward the most polished paragraph."),
  episodeText("chatgpt-heading", "Check The Answer Behind The File Label", "h2"),
  episodeText("chatgpt", "In the recording, ChatGPT returns the updated event information, the items to bring, and the missing parking answer. Its response shows file labels. Those labels help identify a source, but they do not remove the need to read it."),
  episodeText("chatgpt-limit", "The episode did not establish a jump-to-passage interaction for that ChatGPT run. Keep the claim at the level actually tested: the answers and visible file labels were reviewed. A source name is a starting point for verification, not proof that every sentence in the response is supported."),
  episodeText("gemini-heading", "Follow The Citation To The Actual Line", "h2"),
  episodeText("gemini", "Gemini Notebook answers the same three questions. The recording follows its citation to the update's date-replacement line, so the viewer can compare the answer with the document. That is the important interaction: the claimed date and the supporting evidence can be checked together."),
  episodeText("numbering", "The response also has an odd numbering sequence, 1, 4, and 7, despite answering three questions. That presentation quirk is worth noticing, but it does not by itself change whether the three answers match the supplied evidence. Check content and presentation as separate issues."),
  episodeText("result-heading", "Keep The Result As Small As The Test", "h2"),
  episodeText("result", "Both tools get the three test questions right in this recorded run. That is a tie for this example, not a general ranking of models or a guarantee about the next set of PDFs. Different files, prompts, versions, and document layouts can produce different results."),
  episodeText("benchmark", "The episode is one small, single-run field test. Its transferable result is the checking process. Before putting the date into a calendar or acting on a condition, open the supporting document and confirm the specific detail yourself."),
  episodeText("buckets-heading", "Sort The Summary Into Three Buckets", "h2"),
  episodeText("changed", "Changed: the date moves from Saturday, January 16 to Sunday, January 17. The replacement wording is the evidence that the newer date should be used."),
  episodeText("unchanged", "Unchanged: the time, venue, and required items remain part of the event arrangement. The important task is to read how the update relates to the original, rather than automatically discard every fact from the older file."),
  episodeText("unknown", "Unknown: parking is not stated. That does not mean free parking, paid parking, or no parking. It means the documents do not settle the question. If it affects your plans, ask the organizer instead of asking the model to fill the blank."),
  episodeText("prompt-heading", "Use A Prompt That Makes Checking Easier", "h2"),
  episodeText("prompt", "Use only the documents I provide. If there is an update, tell me what changed and what stayed the same. Name the file and quote the exact line for each important detail. If there is no answer in the documents, say not stated.", "blockquote"),
  episodeText("prompt-use", "Then ask the concrete questions you need answered. A short list is easier to compare with the source than a broad request to summarize everything. Ask follow-up questions about any unsupported detail, and distinguish what the document says from what the assistant inferred."),
  episodeText("routine-heading", "Build A Verification Routine You Can Repeat", "h2"),
  episodeText("routine", "For your next revised notice, keep both versions together. Identify the issue or update order, ask what was replaced, and inspect the proof line for the details you will act on. Record any unanswered question separately so a tidy summary cannot hide it."),
  episodeText("closing", "A useful summary saves reading time while keeping you connected to the evidence. The question to keep from this episode is simple: which line proves that? If the answer is not in the documents, not stated is a useful result."),
  episodeText("references", "Episode And Test Notes", "h2"),
  episodeText("test-note", "Source: the episode's two fictional Community Tech Day notices and its recorded three-question comparison. This article reports that demonstration, not a broad benchmark of ChatGPT or Gemini.")
];

const QUICK_READS: EpisodeQuickRead[] = [
  {
    slug: "sort-ai-summaries-into-changed-unchanged-and-unknown",
    title: "Sort AI Summaries Into Changed, Unchanged, And Unknown",
    excerpt: "A revised notice may change one detail without repeating the rest. Keep the change and the surviving information separate.",
    body: [
      episodeText("setup", "Episode six uses two fictional event notices. The update moves the date, while the original still supplies useful arrangements. Summarizing either document in isolation can lose part of the plan."),
      episodeText("buckets", "Use three buckets: Changed for the replaced date, Unchanged for details that still apply, and Unknown for questions the documents never answer. The recorded example moves to Sunday, January 17, 2027; parking remains not stated."),
      episodeText("check", "Ask the assistant to identify the supporting file and line for each important detail. Then inspect the update's wording yourself before acting. A clean three-part summary makes uncertainty visible rather than allowing a guessed detail to blend into the rest.")
    ]
  },
  {
    slug: "ask-for-the-line-that-proves-the-ai-answer",
    title: "Ask For The Line That Proves The AI Answer",
    excerpt: "A file label helps you find a source. Reading the supporting passage tells you whether the answer is justified.",
    body: [
      episodeText("setup", "In episode six, both assistants answer three questions about the same PDFs. The useful check comes after the answer: open the source and compare the claimed detail with the actual line."),
      episodeText("citation", "The recording shows Gemini Notebook's citation opening the update's date-replacement passage. ChatGPT's run shows file labels; the episode does not claim that jumping to a passage was tested there. Those are different observed interactions, so keep the description precise."),
      episodeText("habit", "For a date, deadline, venue, or requirement you will act on, ask which file and line support it. A citation is valuable when you follow it and check that it says what the summary claims. The reference alone is not the final verification.")
    ]
  },
  {
    slug: "not-stated-is-a-useful-ai-answer",
    title: "Not Stated Is A Useful AI Answer",
    excerpt: "If neither source document mentions parking, a confident answer about its price would be an invention.",
    body: [
      episodeText("setup", "The parking question in episode six is deliberate. Neither fictional notice says whether parking is free, so the correct document-grounded response is not stated."),
      episodeText("meaning", "That answer preserves a boundary. It does not establish that parking is free, paid, unavailable, or unchanged. It tells you that another source or a question to the organizer is needed."),
      episodeText("prompt", "When asking for a summary, explicitly permit the assistant to leave a question unanswered when the evidence is absent. This helps keep a polished response from appearing more complete than the documents themselves. In the recorded test both tools handle that gap correctly; one successful run still does not guarantee the next.")
    ]
  }
];

export const { post: EPISODE_SIX_POST, notes: EPISODE_SIX_NOTES } = createEpisodeBundle({
  episodeNumber: 6,
  episodeLabel: "Six",
  slug: "can-you-trust-an-ai-summary-check-the-evidence",
  title: "Can You Trust An AI Summary? Ask For The Evidence",
  excerpt: "Two conflicting notices, three questions, and a useful tie. Check what changed, what stayed the same, and what the documents never stated.",
  category: "AI Engineering",
  videoUrl: "https://www.youtube.com/watch?v=oGDiQImojl4",
  coverImage: "/images/posts/episode-06.jpg",
  publishedAt: "2026-12-22",
  tags: [{ slug: "ai-engineering", label: "AI Engineering" }, { slug: "verification", label: "Verification" }],
  content: ARTICLE_CONTENT,
  quickReads: QUICK_READS
});
