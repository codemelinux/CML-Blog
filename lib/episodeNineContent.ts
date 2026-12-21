// Developer: Benedict O.
import { createEpisodeBundle, type EpisodeQuickRead } from "@/lib/episodeBundle";
import { episodeLink, episodeShell, episodeText } from "@/lib/episodeContent";

const ARTICLE_CONTENT = [
  episodeText("intro", "Is UFW actually active on your Ubuntu desktop? In CodeMeLinux episode nine, the first status check says inactive. The useful response is to inspect that state, enable the intended firewall configuration, and check the result."),
  episodeText("episode", "The episode shows two interfaces to the same control: UFW in the terminal and GUFW in a graphical window. These instructions follow a local desktop walkthrough. On a remotely administered machine, check the rules for required services and your recovery access before enabling a firewall."),
  episodeText("role-heading", "Understand What The Status Describes", "h2"),
  episodeText("role", "UFW is Ubuntu's simplified firewall configuration tool. Ubuntu documents it as initially disabled by default. Its status tells you about UFW's configuration, rather than proving everything about the machine's network security or any protection supplied by another device."),
  episodeLink("ubuntu-reference", "Ubuntu's supported commands and configuration guidance are in its ", { label: "Firewall Documentation", href: "https://ubuntu.com/server/docs/how-to/security/firewalls/" }),
  episodeText("layers", "A router and the host firewall operate at different places in your network. Enabling a host firewall can add a useful control on the computer itself. It still does not replace software updates, account protection, or checking which services you intentionally expose."),
  episodeText("status-heading", "Check UFW Before Changing It", "h2"),
  episodeShell("status", "sudo ufw status"),
  episodeText("sudo", "This status query needs administrator privileges. Ubuntu may ask for your password, and the terminal normally does not show characters as you type it. Read the returned state before deciding whether any change is needed."),
  episodeText("status-result", "If it says Status: inactive, UFW is not currently active. If it is already active, inspect the existing rules rather than starting over. An existing machine may have intentionally configured services that a generic reset would disrupt."),
  episodeText("enable-heading", "Enable The Intended Desktop Configuration", "h2"),
  episodeText("enable", "For the local desktop example in the recording, enable UFW and read any confirmation prompt before proceeding:"),
  episodeShell("enable-command", "sudo ufw enable\nsudo ufw status verbose"),
  episodeText("verify", "The second command is the verification step. With the standard desktop defaults shown in the episode, the result is active with incoming connections denied and outgoing connections allowed by default. Check the actual output on your machine; pre-existing policies or rules may differ."),
  episodeText("remote", "In particular, do not treat this short desktop sequence as a complete remote-server firewall plan. A machine you reach through SSH or another network service needs rules that preserve that intended access before you enable enforcement."),
  episodeText("browser-heading", "Check The Everyday Activity You Need", "h2"),
  episodeText("browser", "After activation, the episode reloads a browser page and it still works. That is consistent with an allow-outgoing policy and normal handling of return traffic. It is a practical check that ordinary browsing still functions in the demonstrated setup."),
  episodeText("browser-limit", "A successful page reload does not test every service or establish that all firewall rules are appropriate. If you depend on file sharing, remote access, or another incoming service, give that workflow its own check. Inspect the required rule when something changes instead of broadly disabling the firewall."),
  episodeText("gufw-heading", "Use GUFW If You Prefer A Window", "h2"),
  episodeText("gufw", "GUFW is the graphical interface demonstrated for the same UFW firewall. The recording installs the Ubuntu Debian package from the terminal:"),
  episodeShell("gufw-install", "sudo apt update\nsudo apt install gufw"),
  episodeText("gufw-scope", "Apt update refreshes package information, and apt install installs the graphical tool. That is separate from checking whether the firewall is active. If the package cannot be found, inspect your Ubuntu release and enabled repositories using the distribution's guidance."),
  episodeText("store-heading", "Look In The Right Package List", "h2"),
  episodeText("store", "You can also look for GUFW in Ubuntu's App Center. In the recorded version, the search defaults to Snap packages, so a search there misses the Debian package. Switching the filter to Debian packages reveals it."),
  episodeText("store-limit", "Store labels and available filters can vary by Ubuntu version. The important distinction is the source you are searching. A search returning no result in one package list does not establish that the application is unavailable everywhere. Choose one supported installation route; you do not need separate copies for the two interfaces."),
  episodeText("gui-heading", "Read The Switch And The Policies Together", "h2"),
  episodeText("gui", "Open Firewall Configuration from the application grid and authenticate when asked. Check the Status switch and the incoming and outgoing policies. The episode's home-desktop configuration shows Incoming set to Deny and Outgoing set to Allow."),
  episodeText("same-firewall", "The graphical status and sudo ufw status should describe the same UFW state. You are not stacking a second firewall by installing GUFW. You are choosing a different interface for viewing and managing the same configuration."),
  episodeText("routine-heading", "Keep A Small Verification Routine", "h2"),
  episodeText("routine", "Check the status, make only the intended configuration change, and read the verbose result afterward. Confirm the everyday workflows that matter on that machine. If you use GUFW, check that its switch and displayed policies match your understanding of the terminal result."),
  episodeText("closing", "The central lesson is observable state: know whether UFW is active and what its policies say. A short command is useful when it leads to a configuration you can inspect and explain."),
  episodeText("references", "Episode And References", "h2"),
  episodeLink("gufw-reference", "For Ubuntu's UFW background and supported use, see ", { label: "Ubuntu's UFW Documentation", href: "https://wiki.ubuntu.com/UncomplicatedFirewall" })
];

const QUICK_READS: EpisodeQuickRead[] = [
  {
    slug: "check-ufw-before-changing-your-firewall",
    title: "Check UFW Before Changing Your Firewall",
    excerpt: "The first command in the episode is a status query. Read the existing state before deciding to enable or modify anything.",
    body: [
      episodeText("context", "Episode nine begins by asking whether UFW is active on the demonstrated Ubuntu desktop. A status check gives a concrete starting point."),
      episodeShell("command", "sudo ufw status\nsudo ufw status verbose"),
      episodeText("meaning", "These queries inspect UFW. If it is active, read the existing rules and policies before making changes. If it is inactive, that establishes UFW's state, rather than proving every aspect of the computer's network protection."),
      episodeText("scope", "The episode's enable sequence is a local desktop example. Before applying firewall changes to a remote machine, account for the service you use to reach it and a way to recover access. Keep the check tied to the machine and workflow you actually administer.")
    ]
  },
  {
    slug: "gufw-and-ufw-control-the-same-firewall",
    title: "GUFW And UFW Control The Same Firewall",
    excerpt: "The terminal command and the graphical Status switch are two interfaces to one UFW configuration.",
    body: [
      episodeText("context", "Episode nine demonstrates UFW from the terminal and then opens GUFW, the graphical firewall interface. Installing the window does not add another independent firewall layer."),
      episodeText("compare", "Inspect the GUI's Status switch and its incoming and outgoing policies, then compare them with sudo ufw status verbose. In the recorded desktop setup, UFW is active with default incoming traffic denied and outgoing traffic allowed."),
      episodeText("habit", "Read your own output because existing rules may differ. Choose the interface you can use clearly, and verify the resulting state either way. When a needed service stops working, investigate its requirements and rules rather than assuming that every incoming connection should be allowed.")
    ]
  },
  {
    slug: "find-gufw-in-the-debian-package-list",
    title: "Find GUFW In The Debian Package List",
    excerpt: "The recorded App Center search misses GUFW until its filter changes from Snap packages to Debian packages.",
    body: [
      episodeText("context", "A search can be correct while looking in the wrong source. In episode nine, Ubuntu App Center's default Snap filter returns no GUFW result. The demonstrated application is available as an Ubuntu Debian package."),
      episodeText("check", "Changing the recorded filter to Debian packages reveals the entry. The exact controls can vary by Ubuntu version, so check which package source the current interface is showing."),
      episodeText("alternative", "The episode also installs GUFW through apt. Choose one supported route and inspect the installed application afterward. A blank result in one store category is not evidence that you need an unrelated application or another package format.")
    ]
  }
];

export const { post: EPISODE_NINE_POST, notes: EPISODE_NINE_NOTES } = createEpisodeBundle({
  episodeNumber: 9,
  episodeLabel: "Nine",
  slug: "ubuntu-firewall-check-enable-and-verify-ufw",
  title: "Ubuntu Firewall: Check UFW, Enable It, And Verify The Result",
  excerpt: "Inspect Ubuntu's UFW state, enable the local desktop configuration, and verify it through the terminal or GUFW's graphical interface.",
  category: "Linux",
  videoUrl: "https://www.youtube.com/watch?v=MozlZ8gmD-k",
  coverImage: "/images/posts/episode-09.jpg",
  publishedAt: "2026-12-22",
  tags: [{ slug: "linux", label: "Linux" }, { slug: "security", label: "Security" }],
  content: ARTICLE_CONTENT,
  quickReads: QUICK_READS
});
