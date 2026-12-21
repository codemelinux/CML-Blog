// Developer: Benedict O.
import { createEpisodeBundle, type EpisodeQuickRead } from "@/lib/episodeBundle";
import { episodeLink, episodeShell, episodeText } from "@/lib/episodeContent";

const ARTICLE_CONTENT = [
  episodeText("intro", "An AI assistant can produce a plausible block of file-management commands in seconds. That does not mean it knows which files are in your Downloads folder or where you want each one to go. Before running the block, check the path, the matching files, and what recovery would involve."),
  episodeText("episode", "CodeMeLinux episode ten demonstrates that habit with eight empty practice files in an Ubuntu VM. I ask a browser-based AI chat to organize them, read the reply, spot a classification I do not want, and verify the result in both the terminal and Files app. Use disposable copies for your own practice; the examples below assume the recording's English Downloads path."),
  episodeText("prompt-heading", "Ask With A Small, Clear Scope", "h2"),
  episodeText("prompt", "Give me Ubuntu terminal commands to organise my Downloads folder into subfolders called Documents, Pictures and Text inside a new folder called Organised. List the files first. Do not delete anything. Explain each command in one short line before it.", "blockquote"),
  episodeText("prompt-context", "The recording uses Duck.ai in the browser. The important part is the request's scope: a known folder, named destinations, a file list before any move, and an explanation of each command. Those constraints make the answer easier to inspect, but they do not inspect the real folder for you."),
  episodeText("reply-heading", "Read The Reply For Both Mechanics And Meaning", "h2"),
  episodeText("reply", "The recorded reply uses mv -n, an option intended to avoid overwriting existing destination files. That is worth noticing. It also groups CSV files into Text, which does not match the destination I want for budget.csv."),
  episodeText("classification", "The command can be syntactically valid and still implement the wrong decision. A budget file being placed in Text may not damage it, but it fails the organization I asked for. Review the selection rules and categories as carefully as the command names."),
  episodeText("inventory-heading", "List The Starting Files", "h2"),
  episodeShell("inventory-command", "ls -1 ~/Downloads"),
  episodeText("inventory", "The practice set contains invoice.pdf, resume.pdf, report.docx, holiday-photo.jpg, screenshot.png, notes.txt, shopping-list.txt, and budget.csv. This list is the baseline for checking what moves and what remains. Your real folder will have different contents, so inspect it before considering any batch operation."),
  episodeText("visibility", "Ls with this option lists visible names one per line; it is not an inventory of hidden entries or every nested file. Match the scope of your checks to the scope of the change. In the episode, the eight known demo files are the intended input."),
  episodeText("folders-heading", "Create The Intended Destinations", "h2"),
  episodeShell("folders-command", "mkdir -p -- ~/Downloads/Organised/{Documents,Pictures,Text}"),
  episodeText("folders", "In Bash, brace expansion creates the three destination paths. The -p option creates missing parent directories and accepts directories that already exist. It does not establish that existing destinations are empty or that their contents are safe to overwrite."),
  episodeText("move-heading", "Read Each Wildcard Before The Move", "h2"),
  episodeText("move", "The recording replaces dense find-based blocks with shorter mv commands that are easier to inspect. The written examples below include -n, the no-overwrite option discussed in the episode, to protect existing destination names."),
  episodeShell("moves", "mv -n -- ~/Downloads/*.pdf ~/Downloads/*.docx ~/Downloads/Organised/Documents/\nmv -n -- ~/Downloads/*.jpg ~/Downloads/*.png ~/Downloads/Organised/Pictures/\nmv -n -- ~/Downloads/*.txt ~/Downloads/Organised/Text/"),
  episodeText("wildcards", "A star is a filename pattern. Here, each pattern selects the matching entries directly inside Downloads. The demonstrated practice set has files for these patterns; another folder may not. In Bash's usual configuration, an unmatched pattern can remain literal and cause an error, while other matches in the same command may already have moved."),
  episodeText("collision", "The -n option is not an undo system and does not guarantee every requested file moved. A destination-name collision can leave a source behind. Read any message and inspect the resulting folders before proceeding. Moves across filesystems can also involve copying, so reversibility needs more thought than simply spotting the word mv."),
  episodeLink("mv-reference", "Check the command's options in ", { label: "GNU Coreutils: Mv Invocation", href: "https://www.gnu.org/software/coreutils/manual/html_node/mv-invocation.html" }),
  episodeText("verify-heading", "Check The Destinations And The Leftovers", "h2"),
  episodeShell("verification-commands", "ls -R ~/Downloads/Organised\nls -1 ~/Downloads"),
  episodeText("verify", "The destination listing in the recording shows seven sorted files: the PDFs and report in Documents, the images in Pictures, and the two text files in Text. The second listing finds budget.csv still in Downloads. That observation completes the picture; a tidy destination alone would have missed it."),
  episodeText("csv", "The CSV was deliberately excluded from the Text move. We still need to place it in Documents to complete the intended organization. A leftover is useful evidence when it leads you to check whether a rule was incomplete, a match failed, or a file was skipped."),
  episodeText("files-heading", "Finish The Same Task In The Files App", "h2"),
  episodeText("files", "The episode finishes with the graphical file manager. Select the practice budget.csv, cut it, open Organised and then Documents, and paste it there. Afterward, inspect Downloads again and confirm that the intended file is in its destination."),
  episodeText("same-files", "The terminal and Files app operate on the same underlying folders. You can use whichever interface lets you make and check the change clearly. The graphical route still needs attention to the selected file, destination, and any name-collision prompt."),
  episodeText("questions-heading", "Keep Three Questions Before Every Batch Change", "h2"),
  episodeText("questions", "Which folder does this touch? Which entries will match, and have I listed them? How would I recover if the result is wrong? If you cannot answer one of those questions, ask for a simpler command or inspect the files manually before running it."),
  episodeText("guardrails", "Treat the AI's explanation as something to verify. A no-delete request is useful, but you must still read the actual commands and flags. Prefer a small, understandable change over a block whose consequences you cannot trace."),
  episodeText("closing", "The habit from this episode is a loop: ask clearly, inspect the reply, list first, run one understood step, and list again. The final check is part of doing the task, including the file that did not move with the first batch."),
  episodeText("references", "Episode And References", "h2"),
  episodeText("demo-note", "The video uses eight empty demo files. The written command examples preserve its sorting exercise and include the discussed no-overwrite flag; they are not an automated organizer for arbitrary real folders.")
];

const QUICK_READS: EpisodeQuickRead[] = [
  {
    slug: "check-the-path-and-wildcard-before-running-ai-commands",
    title: "Check The Path And Wildcard Before Running AI Commands",
    excerpt: "An AI command can be valid while selecting the wrong files or putting them in the wrong category.",
    body: [
      episodeText("context", "Episode ten asks AI to sort eight practice files in Downloads. The reply includes a rule that would put CSV files into Text, while the intended destination for budget.csv is Documents."),
      episodeText("check", "Read both the path and the selection pattern before running a move. A star selects matching names; it does not know what those files mean to you. Confirm the actual entries in the source folder and the category you want each one to enter."),
      episodeText("habit", "Ask three questions: which folder changes, which entries match, and how would I recover? If the answer is unclear, simplify the command or use the file manager for that step. A technically valid instruction can still describe the wrong outcome.")
    ]
  },
  {
    slug: "a-no-overwrite-move-still-needs-verification",
    title: "A No-Overwrite Move Still Needs Verification",
    excerpt: "Mv -n can protect an existing destination name, but skipped files and partial batches still require inspection.",
    body: [
      episodeText("context", "The AI reply in episode ten includes mv -n. That option is intended to avoid replacing an existing destination file. It is a useful protection when organizing practice files, but it is not a guarantee that the whole batch completed."),
      episodeText("limit", "If a destination name already exists, a source may be left behind. An unmatched Bash pattern can also produce an error while other matched files have already moved. Read the command's output and check both locations."),
      episodeText("recovery", "A move is not an automatic undo mechanism. Keep important originals protected and understand how you would recover the intended arrangement. After the step, inspect the destination and the remaining source files rather than treating a quiet prompt as proof.")
    ]
  },
  {
    slug: "check-what-is-left-after-a-file-move",
    title: "Check What Is Left After A File Move",
    excerpt: "The destination contained seven sorted files. A second look at Downloads caught the eighth file still waiting.",
    body: [
      episodeText("context", "Episode ten starts with eight empty demo files. The first set of moves puts seven into Organised, leaving budget.csv in Downloads because CSV files were deliberately excluded from the Text category."),
      episodeShell("checks", "ls -R ~/Downloads/Organised\nls -1 ~/Downloads"),
      episodeText("result", "The two checks answer different questions: what arrived, and what remains? The episode then moves budget.csv into Documents through the Files app and checks the result again."),
      episodeText("habit", "Use the original inventory as the reference for the final state. A clean destination does not establish that every intended source file moved. Leftovers can reveal an incomplete rule, a skipped collision, or a match that needs your attention.")
    ]
  }
];

export const { post: EPISODE_TEN_POST, notes: EPISODE_TEN_NOTES } = createEpisodeBundle({
  episodeNumber: 10,
  episodeLabel: "Ten",
  slug: "check-ai-linux-commands-before-running-them",
  title: "Check AI Linux Commands Before You Run Them",
  excerpt: "Read the paths, inspect wildcard matches, and verify what moved. A practical AI-assisted Downloads cleanup using eight disposable demo files.",
  category: "Linux",
  videoUrl: "https://www.youtube.com/watch?v=ZDj-XdkkvOg",
  coverImage: "/images/posts/episode-10.jpg",
  publishedAt: "2026-12-22",
  tags: [{ slug: "linux", label: "Linux" }, { slug: "ai-engineering", label: "AI Engineering" }, { slug: "developer-tools", label: "Developer Tools" }],
  content: ARTICLE_CONTENT,
  quickReads: QUICK_READS
});
