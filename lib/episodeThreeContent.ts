// Developer: Benedict O.
import { episodeLink, episodeReadingTime, episodeShell, episodeText } from "@/lib/episodeContent";
import type { Note, Post, Tag } from "@/lib/types";

const ARTICLE_SLUG = "command-not-found-linux-check-before-installing";
const VIDEO_URL = "https://www.youtube.com/watch?v=wkx1o4UTsI4";
const EPISODE_TAGS: Tag[] = [{ slug: "linux", label: "Linux" }, { slug: "debugging", label: "Debugging" }];

const ARTICLE_CONTENT = [
  episodeText("intro", "Linux says command not found. Does that mean the program is missing? It might, but the error alone does not establish that. Before installing a package, read the exact name the shell tried to find."),
  episodeText("episode", "CodeMeLinux episode three starts with a small typo: pyhton3 instead of python3. Two swapped letters are enough to send a troubleshooting session in the wrong direction if we jump straight to a fix. In this walkthrough, we correct the name, ask Bash what it can resolve, and use the results to decide what to investigate next."),
  episodeLink("watch", "Prefer the terminal demonstration? ", { label: "Watch Episode Three On YouTube", href: VIDEO_URL }),
  episodeText("error-heading", "Read The Command Name Back Slowly", "h2"),
  episodeText("error", "Here is an illustrative version of the failed command from the episode:"),
  episodeShell("typo", "$ pyhton3 --version\nbash: pyhton3: command not found"),
  episodeText("words", "In this simple command line, the first word is the command name and --version is an argument passed to it. I intended to run python3, but typed pyhton3. Bash works with the name on the line; it cannot infer the spelling I had in mind."),
  episodeText("comparison", "Compare the command with the instructions you are following, one character at a time. The h and t are reversed here. That is evidence for correcting the spelling. It is not evidence for reinstalling Python."),
  episodeText("correct-heading", "Correct The Name And Verify The Response", "h2"),
  episodeShell("version-example", "$ python3 --version\nPython 3.12.3"),
  episodeText("version", "The version number above is an example; yours may differ. The useful observation is that Python answered the corrected command. The typo explains this failure, and the version output confirms that the intended command can run in this session."),
  episodeText("boundary", "This does not tell us that every Python environment or project dependency is ready. It answers the narrower question we asked: can this shell run python3 --version? Keep the conclusion as specific as the check."),
  episodeText("lookup-heading", "Ask Bash What It Would Use", "h2"),
  episodeText("lookup", "If the spelling looks right and the name still fails, use command -v followed by the exact name you want to check:"),
  episodeShell("lookup-example", "$ command -v python3\n/usr/bin/python3"),
  episodeText("lookup-result", "For an external program, a path like /usr/bin/python3 shows the executable Bash resolves for that name. Your path may be different. The check itself does not start Python, install a package, or change PATH."),
  episodeText("lookup-types", "Command -v is a shell lookup, so its output is not always a filesystem path. It can also identify a builtin, function, or alias. For example, command -v cd may simply print cd because Bash provides that command itself. Interpret the result in the context of the name you checked."),
  episodeText("silence-heading", "Treat No Output As A Result", "h2"),
  episodeText("missing", "The episode also checks a deliberately made-up name. Assuming nothing in your shell defines that name, the prompt returns without a match:"),
  episodeShell("missing-example", "$ command -v codeme-demo-missing\n$"),
  episodeText("silence", "There is no output between the command and the next prompt. Bash could not resolve that name in the current session. That is a useful result, but it does not prove that a related application is absent from the whole computer."),
  episodeText("possibilities", "The program might use a different command name. It may be installed in a directory outside the current search path. Or it may actually need to be installed. The lookup narrows the question; it does not choose among those explanations by itself."),
  episodeText("path-heading", "Understand Where PATH Fits", "h2"),
  episodeText("path", "PATH is a list of directories the shell uses when searching for external commands by name. If the executable you want lives outside those directories, typing its short name may not find it. Bash also recognizes shell functions and builtins, which is another reason to ask what it resolves before assuming a missing file."),
  episodeText("path-scope", "You do not have to edit PATH to begin diagnosing the problem. First establish the expected command name and how the application was installed. If there is evidence that a search-path change is needed, you can then make a specific, informed change."),
  episodeText("instructions-heading", "Check The Instructions For Your Distribution", "h2"),
  episodeText("instructions", "Return to the official instructions for the application and your Linux distribution. Confirm the command they expect you to run. A package name used during installation is not always the same as the executable name used afterward."),
  episodeText("instructions-scope", "That distinction matters when an assistant or search result suggests a package immediately. Before applying it, connect the recommendation to what you observed: the exact name failed, the lookup result, and the documented way to run the application."),
  episodeText("ai-heading", "Ask AI For One Check And Its Meaning", "h2"),
  episodeText("ai", "A useful request includes the exact command, the exact error, and the shell you are using. Use invented examples where possible and leave out passwords, tokens, and private paths. For the episode's opening case, you could ask:"),
  episodeText("prompt", "In Bash, I ran pyhton3 --version and got bash: pyhton3: command not found. What does this error establish? Start by checking the name I typed, then suggest one check that does not change anything and explain what each possible result would mean.", "blockquote"),
  episodeText("ai-review", "The answer should notice the spelling before proposing an installation. If a recommendation starts with sudo, a reinstall, or a PATH edit, ask what evidence supports that change. A good explanation should help you distinguish the possible causes."),
  episodeText("practice-heading", "Try A Lookup Before You Change Anything", "h2"),
  episodeText("practice", "Choose a command you already use, such as ls, and run command -v ls. Read the result. Then compare the two spellings pyhton3 and python3. If Python is available, try python3 --version and note that the version can differ from the example while still confirming the command responded."),
  episodeText("takeaway", "The sequence to keep is simple: read the name, check what Bash finds, and decide what the evidence justifies. Sometimes the entire fix is two letters. When it is not, you still have a clearer starting point for the next check."),
  episodeText("reference-heading", "Episode And Reference", "h2"),
  episodeLink("episode-source", "Adapted from CodeMeLinux episode three: ", { label: "Command Not Found On Linux? Check This Before Installing Anything", href: VIDEO_URL }),
  episodeLink("reference", "For the shell's lookup process, see ", { label: "GNU Bash: Command Search And Execution", href: "https://www.gnu.org/software/bash/manual/html_node/Command-Search-and-Execution.html" })
];

export const EPISODE_THREE_POST: Post = {
  slug: ARTICLE_SLUG,
  title: "Command Not Found On Linux? Check This Before Installing Anything",
  excerpt: "A swapped pair of letters can look like a missing program. Check the command name, use command -v, and understand the result before changing your system.",
  publishedAt: "2026-12-22",
  readingTime: episodeReadingTime(ARTICLE_CONTENT),
  category: "Linux",
  featured: true,
  coverImage: "/images/posts/episode-03-command-not-found.png",
  tags: EPISODE_TAGS,
  content: ARTICLE_CONTENT,
  seoTitle: "Command Not Found On Linux? Check This Before Installing Anything",
  seoDescription: "Diagnose Linux command not found errors by checking spelling, using command -v, and understanding PATH before installing packages or using sudo."
};

// Returns the full article link attached to each episode-three quick read.
function articleLink() {
  return episodeLink("article", "For the complete explanation, ", { label: "Read The Full Walkthrough", href: `/blog/${ARTICLE_SLUG}` });
}

// Returns the verified video link attached to each episode-three quick read.
function videoLink() {
  return episodeLink("video", "See the demonstration in episode three: ", { label: "Watch On YouTube", href: VIDEO_URL });
}

export const EPISODE_THREE_NOTES: Note[] = [
  {
    slug: "read-the-command-name-before-installing-anything",
    title: "Read The Command Name Before Installing Anything",
    excerpt: "Pyhton3 and python3 are different names to Bash. Two swapped letters can explain the entire error.",
    publishedAt: "2026-12-22",
    tags: EPISODE_TAGS,
    body: [
      episodeText("context", "Episode three opens with pyhton3 --version and a command not found error. The intended command is python3; the h and t were swapped. Bash looked for the name that was actually typed."),
      episodeShell("example", "$ pyhton3 --version\nbash: pyhton3: command not found\n$ python3 --version\nPython 3.12.3"),
      episodeText("result", "The version number is illustrative. If Python responds to the corrected spelling, the typo explains the original failure. No installation or administrator privileges were needed for that case."),
      episodeText("habit", "Read the name back slowly and compare it with the instructions before choosing a fix. If the corrected name still fails, that is the point to investigate what Bash can resolve. The original error alone does not establish that Python is missing."),
      articleLink(), videoLink()
    ]
  },
  {
    slug: "ask-bash-what-it-would-run",
    title: "Ask Bash What It Would Run",
    excerpt: "Command -v checks how the current shell resolves a name without launching the program or installing a package.",
    publishedAt: "2026-12-22",
    tags: EPISODE_TAGS,
    body: [
      episodeText("context", "When a command name looks right but still fails, ask the shell what it knows about that exact name. Episode three uses command -v python3."),
      episodeShell("example", "$ command -v python3\n/usr/bin/python3"),
      episodeText("meaning", "This example identifies an external executable. Your path may differ. Command -v can also identify shell builtins, functions, and aliases, so a result does not always look like a file path. For instance, Bash may answer cd for command -v cd."),
      episodeText("scope", "The lookup does not launch Python or change the system. If nothing is printed, the name did not resolve in that session. Check the documented command name and installation context before deciding whether anything needs to be installed."),
      articleLink(), videoLink()
    ]
  },
  {
    slug: "no-output-does-not-prove-a-program-is-missing",
    title: "No Output Does Not Prove A Program Is Missing",
    excerpt: "A silent command -v result describes the current shell's lookup. The application may use another name or live outside PATH.",
    publishedAt: "2026-12-22",
    tags: EPISODE_TAGS,
    body: [
      episodeText("context", "Episode three tries command -v with the made-up name codeme-demo-missing. With no matching definition or executable, there is no output and the prompt returns."),
      episodeShell("example", "$ command -v codeme-demo-missing\n$"),
      episodeText("meaning", "That result tells us Bash could not resolve the exact name in the current session. It does not establish that a related application is absent from every location on the computer."),
      episodeText("next", "The application may use another executable name, or its executable may sit outside PATH, the directories searched for external commands. It may also need installation. Check the official instructions for your distribution to distinguish those cases."),
      episodeText("ai", "If you ask AI for help, provide the exact command and error, omit private details, and ask for one check that changes nothing. Ask what each result would mean before accepting an installation command or PATH edit."),
      articleLink(), videoLink()
    ]
  }
];
