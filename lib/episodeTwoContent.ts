// Developer: Benedict O.
import { episodeLink, episodeReadingTime, episodeShell, episodeText } from "@/lib/episodeContent";
import type { Note, Post, Tag } from "@/lib/types";

const ARTICLE_SLUG = "linux-terminal-for-beginners-pwd-ls-cd";
const VIDEO_URL = "https://www.youtube.com/watch?v=c641YPGxSg4";
const EPISODE_TAGS: Tag[] = [{ slug: "linux", label: "Linux" }, { slug: "developer-tools", label: "Developer Tools" }];

const ARTICLE_CONTENT = [
  episodeText("intro", "Opening a Linux terminal can feel like arriving somewhere without a map. The prompt is waiting, but you may not know which folder you are in or where your files went. Before learning a long list of commands, it helps to answer three simple questions: where am I, what is here, and how do I move?"),
  episodeText("episode", "In CodeMeLinux episode two, I use pwd, ls, and cd to find one practice file. The goal is modest: follow a folder from the file manager into the terminal, confirm the location, and return home. We do not need to install software, edit the file, or change its permissions."),
  episodeLink("watch", "Prefer to follow along on screen? ", { label: "Watch Episode Two On YouTube", href: VIDEO_URL }),
  episodeText("setup-heading", "Start With A Folder You Recognize", "h2"),
  episodeText("setup", "The episode starts with a folder named Linux Lab directly inside the learner's home directory. Inside it is a file called practice.txt. These already exist before the walkthrough begins. If you are following along, choose a folder and file you recognize; your names and paths will probably differ from the examples."),
  episodeText("setup-scope", "Finding a file is enough for this exercise. You do not have to open it to prove you reached the right place. Keeping the task small makes each command's effect easier to see."),
  episodeText("pwd-heading", "Ask Where You Are With Pwd", "h2"),
  episodeText("pwd", "Run the lowercase command pwd. It stands for print working directory. A directory is a folder, and the working directory is the location your shell is currently using."),
  episodeShell("pwd-example", "$ pwd\n/home/learner"),
  episodeText("pwd-path", "Here, /home/learner is the current location. The leading forward slash starts the path at the filesystem root. Read the result before moving on: it is the terminal's version of the location bar in a file manager. Your home directory may have a different name or path."),
  episodeText("ls-heading", "See What Is There With Ls", "h2"),
  episodeText("ls", "Next, run ls: a lowercase L followed by S. With no folder specified, it lists the visible entries in your current directory."),
  episodeShell("ls-example", '$ ls\nDesktop  Documents  \'Linux Lab\''),
  episodeText("ls-output", "This is illustrative output; the names, order, and display of quotation marks can vary. Linux Lab is the folder we want. If you do not see the folder you expected, check pwd first. You may simply be looking in a different location. Also remember that plain ls normally leaves out names beginning with a dot."),
  episodeText("cd-heading", "Move Into A Folder With Cd", "h2"),
  episodeText("cd", "The command cd means change directory. To enter the practice folder from its parent directory, use:"),
  episodeShell("cd-example", '$ cd "Linux Lab"\n$ pwd\n/home/learner/Linux Lab\n$ ls\npractice.txt'),
  episodeText("quotes", "The quotes keep the space in Linux Lab inside one folder name. Bash treats an unquoted space as a separator, so cd Linux Lab would be interpreted as two arguments. Use the folder's exact spelling and capitalization."),
  episodeText("verify", "Cd often produces no output when it succeeds. That is why we immediately run pwd: it shows where we landed. Ls then confirms that practice.txt is there. We have found the same file we saw in the file manager without opening or modifying it."),
  episodeText("relative", "Linux Lab is a relative path in this command: Bash starts from the current directory. The same command from a different location may fail because that folder is not there. An absolute path, such as /home/learner/Linux Lab, names the location starting from the filesystem root."),
  episodeText("parent-heading", "Go Up One Level With Cd ..", "h2"),
  episodeText("parent", "Two dots refer to the parent directory. From Linux Lab, move up one level and check the result:"),
  episodeShell("parent-example", "$ cd ..\n$ pwd\n/home/learner"),
  episodeText("parent-scope", "We arrive home here because Linux Lab sits directly inside the home directory. If you were several folders deeper, cd .. would take you up just one level. It does not always take you home."),
  episodeText("home-heading", "Go Straight Home With Cd ~", "h2"),
  episodeText("home", "The unquoted tilde is Bash's shortcut for your home directory. It lets you return there from a nested location:"),
  episodeShell("home-example", '$ cd "Linux Lab"\n$ cd ~\n$ pwd\n/home/learner'),
  episodeText("difference", "The difference is the destination: cd .. uses the parent of your current location; cd ~ uses your home directory. In our small example those destinations happen to match. In a deeper folder tree, they usually will not."),
  episodeText("windows-heading", "Recognize The Path On Your System", "h2"),
  episodeText("windows", "The episode also compares Linux with Windows PowerShell. A Windows filesystem path may look like C:\\Users\\learner, while our Linux example uses /home/learner. PowerShell recognizes pwd, ls, and cd as aliases for its own commands. The three questions remain useful, though output and command options differ between shells."),
  episodeText("ai-heading", "Ask AI To Explain The Journey", "h2"),
  episodeText("ai", "You can use an invented path when asking an assistant to explain what happened. For example:"),
  episodeText("prompt", 'I am using Bash and started in /home/learner. I ran cd "Linux Lab", then pwd and ls. Explain what each command did. Why do cd .. and cd ~ happen to reach the same place here, and when would they lead somewhere different?', "blockquote"),
  episodeText("ai-scope", "A useful answer should explain locations, names, and destinations. If it starts installing software or changing files, bring it back to the task: finding your way around an existing folder."),
  episodeText("practice-heading", "Try The Same Loop Yourself", "h2"),
  episodeText("practice", "Pick a folder you recognize. Run pwd to establish your starting point, ls to see its contents, and cd with the folder's exact name. Check pwd and ls again. Finally, use cd .. or cd ~ and predict where you will land before checking."),
  episodeText("takeaway", "The useful habit is to confirm your location whenever the result surprises you. You do not have to memorize someone else's folder structure. You need a repeatable way to find your bearings in your own."),
  episodeText("reference-heading", "Episode And Reference", "h2"),
  episodeLink("episode-source", "Adapted from CodeMeLinux episode two: ", { label: "Linux Terminal For Beginners: Find Your Way With 3 Commands (pwd, ls, cd)", href: VIDEO_URL }),
  episodeLink("reference", "For the Bash navigation commands, see the ", { label: "GNU Bash Builtin Reference", href: "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html" })
];

export const EPISODE_TWO_POST: Post = {
  slug: ARTICLE_SLUG,
  title: "Linux Terminal For Beginners: Find Your Way With Three Commands",
  excerpt: "Use pwd, ls, and cd to find a practice file, handle a folder name with spaces, and return home. A guided walkthrough from CodeMeLinux episode two.",
  publishedAt: "2026-12-22",
  readingTime: episodeReadingTime(ARTICLE_CONTENT),
  category: "Linux",
  featured: true,
  coverImage: "/images/posts/episode-02-terminal-navigation.png",
  tags: EPISODE_TAGS,
  content: ARTICLE_CONTENT,
  seoTitle: "Linux Terminal For Beginners: Find Your Way With Three Commands",
  seoDescription: "Learn pwd, ls, and cd with a simple Linux navigation exercise, including quoted folder names, cd .., and cd ~."
};

// Returns the article link attached to each episode-two quick read.
function articleLink() {
  return episodeLink("article", "For the complete exercise, ", { label: "Read The Full Walkthrough", href: `/blog/${ARTICLE_SLUG}` });
}

// Returns the verified video link attached to each episode-two quick read.
function videoLink() {
  return episodeLink("video", "Follow along with episode two: ", { label: "Watch On YouTube", href: VIDEO_URL });
}

export const EPISODE_TWO_NOTES: Note[] = [
  {
    slug: "check-your-location-before-looking-for-a-file",
    title: "Check Your Location Before Looking For A File",
    excerpt: "When a folder seems to be missing, start with pwd. Ls shows the contents of the location you are actually in.",
    publishedAt: "2026-12-22",
    tags: EPISODE_TAGS,
    body: [
      episodeText("context", "In episode two, the practice file lives inside Linux Lab in the learner's home directory. Before navigating there, we need to establish where the shell is starting."),
      episodeShell("example", "$ pwd\n/home/learner\n$ ls\nDesktop  Documents  'Linux Lab'"),
      episodeText("meaning", "Pwd prints your working directory. Ls, with no path supplied, lists the visible entries at that location. If you expected Linux Lab but cannot see it, the useful first question is whether you are in its parent folder."),
      episodeText("habit", "Check the location before assuming the file has vanished. After moving into a folder, run pwd and ls again to confirm both the destination and its contents. Paths and displayed names will differ on your machine; the check stays the same."),
      articleLink(), videoLink()
    ]
  },
  {
    slug: "quote-folder-names-that-contain-spaces",
    title: "Quote Folder Names That Contain Spaces",
    excerpt: "Cd needs one destination. Quotes keep Linux Lab together as a single folder name.",
    publishedAt: "2026-12-22",
    tags: EPISODE_TAGS,
    body: [
      episodeText("context", "The practice folder in episode two is called Linux Lab. Its space matters to Bash: unquoted spaces separate arguments, so typing cd Linux Lab supplies two arguments instead of one folder name."),
      episodeShell("example", '$ cd "Linux Lab"\n$ pwd\n/home/learner/Linux Lab'),
      episodeText("meaning", "Quotation marks preserve the space inside one argument. They are shell syntax, rather than part of the folder's name. Use the actual folder name and capitalization from your own directory listing."),
      episodeText("verify", "This example starts in /home/learner, with Linux Lab directly inside it. Because the path is relative, running the same command from somewhere else may fail. Check pwd before and after moving so you can explain the result."),
      articleLink(), videoLink()
    ]
  },
  {
    slug: "know-the-difference-between-up-and-home",
    title: "Know The Difference Between Up And Home",
    excerpt: "Cd .. moves to the parent directory. Cd ~ returns to your home directory, even from deeper in the folder tree.",
    publishedAt: "2026-12-22",
    tags: EPISODE_TAGS,
    body: [
      episodeText("context", "In episode two, Linux Lab sits directly inside the learner's home folder. From there, cd .. and cd ~ happen to reach the same destination. That can make them look interchangeable."),
      episodeText("difference", "They express different instructions. Two dots refer to the parent directory: one level above your current location. Bash expands an unquoted tilde to your home directory."),
      episodeShell("example", "$ pwd\n/home/learner/Projects/demo\n$ cd ..\n$ pwd\n/home/learner/Projects\n$ cd ~\n$ pwd\n/home/learner"),
      episodeText("practice", "This deeper path is illustrative. Try predicting the destination before each move, then use pwd to check it. Knowing which destination you want is more useful than memorizing a sequence of keystrokes."),
      articleLink(), videoLink()
    ]
  }
];
