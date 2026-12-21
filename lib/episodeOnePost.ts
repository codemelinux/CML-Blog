// Developer: Benedict O.
import { toPlainText, type PortableTextBlock } from "@portabletext/react";
import type { Post } from "@/lib/types";

// Returns a prose or heading block that the existing article renderer can display.
function textBlock(key: string, text: string, style = "normal"): PortableTextBlock {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-text`, text, marks: [] }]
  };
}

// Returns a shell example using the same code-block shape as the CMS.
function shellBlock(key: string, code: string): PortableTextBlock & { language: string; code: string } {
  // The CMS codeBlock shape is not a native Portable Text block type, so the literal is cast through unknown
  return { _type: "codeBlock", _key: key, language: "bash", code, children: [] } as unknown as PortableTextBlock & { language: string; code: string };
}

const EPISODE_ONE_CONTENT: PortableTextBlock[] = [
  textBlock("intro", "You run a Linux script, and the terminal answers with two words: permission denied. It is tempting to paste a fix, especially when an AI assistant confidently suggests sudo. Before changing anything, ask a smaller question: what is the system refusing to let this user do?"),
  textBlock("episode", "In the first CodeMeLinux episode, I use a deliberately harmless file called backup.sh. Despite its name, it only prints a message. There is no backup job, no system configuration to change, and no reason for it to run as an administrator. That makes it a useful place to learn a habit I want to carry through this blog: inspect first, change only what the evidence supports, then verify."),
  {
    _type: "block",
    _key: "watch-episode",
    style: "normal",
    markDefs: [{ _type: "link", _key: "episode-video", href: "https://www.youtube.com/watch?v=vNwx26YZcP4" }],
    children: [
      { _type: "span", _key: "watch-intro", text: "Prefer to watch the walkthrough? ", marks: [] },
      { _type: "span", _key: "watch-link", text: "Watch Episode One On YouTube", marks: ["episode-video"] },
      { _type: "span", _key: "watch-end", text: ".", marks: [] }
    ]
  },
  textBlock("setup-heading", "The Setup: A Script You Own", "h2"),
  textBlock("setup", "Imagine that you are signed in as alex, working in your own directory. You have already opened backup.sh and checked its contents. For this example, the entire script is:"),
  shellBlock("script", '#!/bin/bash\nprintf \'Test script ran. No backup was performed.\\n\''),
  textBlock("trust", "Use a disposable test file for this exercise. A familiar filename is no guarantee that a script is safe; read the actual commands before deciding to run it."),
  textBlock("run", "Trying to execute the file directly gives this result:"),
  shellBlock("failure", "$ ./backup.sh\nbash: ./backup.sh: Permission denied"),
  textBlock("inspect-heading", "Read The Permission Line", "h2"),
  textBlock("inspect", "Start by checking the file rather than guessing at a fix:"),
  shellBlock("permissions", "$ ls -l backup.sh\n-rw-r--r-- 1 alex alex 76 Dec 22 10:00 backup.sh"),
  textBlock("illustration", "This is illustrative output; the size, date, owner, and group will depend on your file. The important part here is -rw-r--r--, together with the fact that alex owns it."),
  textBlock("groups", "The first character describes the file type. Here, a dash means a regular file. The next nine characters form three groups: rw- for the owner, r-- for the group, and r-- for everyone else. Within each group, r means read, w means write, and x means execute. A dash means that permission is absent."),
  textBlock("clue", "Alex can read and write this file, but the owner's group has no x. Owning a file does not automatically make it executable. In this example, that missing execute permission explains why direct execution fails."),
  textBlock("sudo-heading", "Why Sudo Is The Wrong First Move Here", "h2"),
  textBlock("sudo", "Sudo runs an allowed command as another user, commonly root. That changes the privileges involved; it does not tell you why the original attempt failed. This script only prints a message, so administrator privileges have no role in its intended behavior. Adding sudo to the failed command also does not reliably solve a missing execute bit."),
  textBlock("wide", "Another shortcut is chmod 777 backup.sh. That grants read, write, and execute permission to the owner, group, and everyone else. It would let other users change the script as well as run it. Nothing in our evidence calls for that broader access."),
  textBlock("reason", "The question is precise: the owner needs to execute a trusted file. The change should be equally precise."),
  textBlock("fix-heading", "Add One Permission, Then Check Both Results", "h2"),
  textBlock("fix", "As the file's owner, add execute permission for the owner only:"),
  shellBlock("chmod", "$ chmod u+x backup.sh\n$ ls -l backup.sh\n-rwxr--r-- 1 alex alex 76 Dec 22 10:00 backup.sh"),
  textBlock("explain-fix", "In u+x, u selects the owner, + adds a permission, and lowercase x selects execute. Compare the two permission strings: rw- became rwx for the owner, while the group and everyone else's permissions stayed r--. That is the scope we intended."),
  textBlock("verify", "Now run the file again:"),
  shellBlock("success", "$ ./backup.sh\nTest script ran. No backup was performed."),
  textBlock("two-checks", "There are two separate checks here. The second ls confirms that the permissions changed as intended. Running the script confirms that it now behaves as expected. A command finishing without an error is useful, but checking the resulting state makes the fix easier to trust."),
  textBlock("ai-heading", "Ask AI To Point To The Clue", "h2"),
  textBlock("ai", "The episode compares two possible AI replies: one jumps to sudo; the other checks ownership and the execute bit. The useful reply connects its recommendation to something you can inspect. You can ask for that explicitly:"),
  textBlock("prompt", "I own backup.sh and have read its contents. It only prints a message. Running ./backup.sh gives Permission denied, and ls -l shows -rw-r--r-- with my username as the owner. Which part of this output explains the failure, what is the smallest permission change that fits, and how should I verify it?", "blockquote"),
  textBlock("ai-followup", "That question gives the assistant the command, the error, and the relevant evidence. When reviewing its answer, look for an explanation of why the proposed change fits this file and this user. If it recommends elevated privileges or broader permissions, ask which observation makes them necessary."),
  textBlock("limits-heading", "If The Execute Bit Is Already There", "h2"),
  textBlock("limits", "Permission denied is a symptom with more than one possible cause. If the file already has the right execute permission, repeating chmod or granting more access may change nothing useful."),
  textBlock("paths", "Check the path too. Accessing a file requires search permission on the directories leading to it. A directory you cannot traverse can block you even when the file's own permissions look correct."),
  textBlock("mount", "The filesystem's mount options also matter. A filesystem mounted with noexec can prevent direct execution even when an x is present. On a managed machine, understand that restriction and the intended way to run your work before changing the environment."),
  textBlock("scope", "Those are follow-up checks, not reasons to apply every possible fix. In this episode's controlled example, the missing owner execute bit was the clue, and u+x was enough."),
  textBlock("takeaway-heading", "A Habit Worth Keeping", "h2"),
  textBlock("takeaway", "Before reaching for sudo, read what Linux is telling you. Establish who owns the file, identify the missing permission, and decide whether running the script is appropriate. Make the smallest change that addresses the cause you found, then inspect the state and try the intended action again."),
  textBlock("closing", "That is where this blog begins: one small terminal failure, one visible clue, and a fix you can explain. The same discipline is useful when the error is bigger and the answer is less obvious."),
  textBlock("reference-heading", "Episode And Reference", "h2"),
  textBlock("source", "Adapted from CodeMeLinux, episode 01: Linux Permission Denied: Check This Before You Use sudo."),
  {
    _type: "block",
    _key: "reference",
    style: "normal",
    markDefs: [{ _type: "link", _key: "chmod-docs", href: "https://www.gnu.org/software/coreutils/manual/html_node/chmod-invocation.html" }],
    children: [
      { _type: "span", _key: "reference-intro", text: "For the command reference, see the ", marks: [] },
      { _type: "span", _key: "reference-link", text: "GNU Coreutils chmod documentation", marks: ["chmod-docs"] },
      { _type: "span", _key: "reference-end", text: ".", marks: [] }
    ]
  }
];

export const EPISODE_ONE_POST: Post = {
  slug: "linux-permission-denied-check-before-sudo",
  title: "Linux Permission Denied: Check This Before You Use Sudo",
  excerpt: "A missing execute bit, two tempting shortcuts, and a fix you can explain. A practical walkthrough from the first CodeMeLinux episode.",
  publishedAt: "2026-12-22",
  readingTime: `${Math.ceil(toPlainText(EPISODE_ONE_CONTENT).split(/\s+/).filter(Boolean).length / 220)} min read`,
  category: "Linux",
  featured: true,
  coverImage: "/images/posts/episode-01-linux-permissions.png",
  tags: [
    { slug: "linux", label: "Linux" },
    { slug: "debugging", label: "Debugging" },
    { slug: "developer-tools", label: "Developer Tools" }
  ],
  content: EPISODE_ONE_CONTENT,
  seoTitle: "Linux Permission Denied: Check This Before You Use Sudo",
  seoDescription: "Learn to read Linux file permissions, fix a missing owner execute bit with chmod u+x, and verify the result without unnecessary sudo or chmod 777."
};
