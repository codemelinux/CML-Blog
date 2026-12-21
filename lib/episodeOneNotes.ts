// Developer: Benedict O.
import type { PortableTextBlock } from "@portabletext/react";
import type { Note } from "@/lib/types";

// Returns a paragraph for the existing Portable Text renderer.
function paragraph(key: string, text: string): PortableTextBlock {
  return {
    _type: "block",
    _key: key,
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-text`, text, marks: [] }]
  };
}

// Returns a terminal example in the code-block format already used by the article.
function shell(key: string, code: string): PortableTextBlock & { language: string; code: string } {
  return { _type: "codeBlock", _key: key, language: "bash", code, children: [] };
}

// Returns links to the full walkthrough and its verified episode-one video.
function episodeLinks(): PortableTextBlock {
  return {
    _type: "block",
    _key: "episode-links",
    style: "normal",
    markDefs: [
      { _type: "link", _key: "article", href: "/blog/linux-permission-denied-check-before-sudo" },
      { _type: "link", _key: "video", href: "https://www.youtube.com/watch?v=vNwx26YZcP4" }
    ],
    children: [
      { _type: "span", _key: "intro", text: "From CodeMeLinux episode one. ", marks: [] },
      { _type: "span", _key: "article-link", text: "Read The Full Walkthrough", marks: ["article"] },
      { _type: "span", _key: "separator", text: " or ", marks: [] },
      { _type: "span", _key: "video-link", text: "Watch On YouTube", marks: ["video"] },
      { _type: "span", _key: "end", text: ".", marks: [] }
    ]
  };
}

export const EPISODE_ONE_NOTES: Note[] = [
  {
    slug: "check-the-execute-bit-before-using-sudo",
    title: "Check The Execute Bit Before Using Sudo",
    excerpt: "Owning a script does not make it executable. Read the permission line before deciding what to change.",
    publishedAt: "2026-12-22",
    tags: [{ slug: "linux", label: "Linux" }, { slug: "debugging", label: "Debugging" }],
    body: [
      paragraph("setup", "In episode one, running ./backup.sh gives Permission denied. The script belongs to the current user and only prints a message, so the first useful check is ls -l backup.sh."),
      shell("inspect", "$ ls -l backup.sh\n-rw-r--r-- 1 alex alex 76 Dec 22 10:00 backup.sh"),
      paragraph("clue", "After the file-type character, permissions come in three groups: owner, group, and everyone else. Here, the owner's rw- allows reading and writing, but the dash marks a missing execute bit. Ownership alone does not grant permission to run the file directly."),
      paragraph("next", "If you own the file and have read and trusted its contents, chmod u+x backup.sh adds the missing owner execute permission. Check ls -l again, then try ./backup.sh. If the execute bit is already present, investigate the directory path and mount options instead of repeatedly opening permissions."),
      episodeLinks()
    ]
  },
  {
    slug: "change-one-permission-at-a-time",
    title: "Change One Permission At A Time",
    excerpt: "For the trusted script in episode one, chmod u+x adds exactly what is missing and leaves other users' permissions alone.",
    publishedAt: "2026-12-22",
    tags: [{ slug: "linux", label: "Linux" }, { slug: "developer-tools", label: "Developer Tools" }],
    body: [
      paragraph("scope", "Episode one's permission error needs a small fix: the owner must be able to execute a script they own and trust. The script only prints a message. There is no reason to give everyone write access or to run it as an administrator."),
      shell("fix", "$ chmod u+x backup.sh\n$ ls -l backup.sh\n-rwxr--r-- 1 alex alex 76 Dec 22 10:00 backup.sh"),
      paragraph("meaning", "The u selects the owner, + adds permission, and lowercase x means execute. Only the owner's rw- becomes rwx; the group and everyone else's r-- stay as they were."),
      paragraph("broad", "Chmod 777 would grant read, write, and execute permission to all three classes, including permission for other users to change the script. That is more access than this task calls for."),
      paragraph("verify", "Verify the scope as well as the outcome: inspect the updated permission line, then run ./backup.sh and check its message. Keep the change tied to the specific cause you found."),
      episodeLinks()
    ]
  },
  {
    slug: "ask-ai-to-show-the-evidence",
    title: "Ask AI To Show The Evidence",
    excerpt: "Give the assistant the failing command, its error, and the permission output. Ask which clue justifies its proposed fix.",
    publishedAt: "2026-12-22",
    tags: [{ slug: "ai-engineering", label: "AI Engineering" }, { slug: "debugging", label: "Debugging" }],
    body: [
      paragraph("comparison", "Episode one compares two possible AI replies to Permission denied. One jumps to sudo. The other checks who owns the script and whether the owner has execute permission. The useful answer connects its recommendation to evidence you can inspect."),
      paragraph("context", "Give the assistant three things: the command you ran, the exact error, and the output of ls -l backup.sh. Explain that you own the file, have read its contents, and know it only prints a message."),
      paragraph("question", "Ask: Which part of this output explains the failure? What is the smallest change that addresses it, and how can I verify the result?"),
      paragraph("review", "For the episode's -rw-r--r-- example, the answer should identify the owner's missing x and explain chmod u+x backup.sh. If it proposes sudo or chmod 777, ask which observation makes that broader access necessary."),
      paragraph("habit", "Before running a suggested command, understand what it changes and why. Afterward, check both the permission line and the script's behavior. An explanation you can verify is more useful than confidence alone."),
      episodeLinks()
    ]
  }
];
