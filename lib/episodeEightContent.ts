// Developer: Benedict O.
import { createEpisodeBundle, type EpisodeQuickRead } from "@/lib/episodeBundle";
import { episodeLink, episodeShell, episodeText } from "@/lib/episodeContent";

const ARTICLE_CONTENT = [
  episodeText("intro", "Installing a media player is one task. Understanding where its playable sources come from is another. In CodeMeLinux episode eight, I install Stremio on a fresh Ubuntu desktop, check the Flatpak setup, and explain why a title appearing in a catalog does not guarantee a stream is available."),
  episodeText("episode", "The recording uses a virtual machine to show the process cleanly. You do not need a VM to follow the Ubuntu steps. The useful sequence is to install the player, confirm it launches, and then inspect the add-ons and sources separately."),
  episodeText("source-heading", "Start With The Published Download Route", "h2"),
  episodeText("source", "Open Stremio's download page and follow its Universal Flatpak route for Linux. Use the linked Flathub listing to confirm the application identifier, com.stremio.Stremio. Package versions and the site's layout can change, so check the current listing rather than copying a version number from the recording."),
  episodeLink("downloads", "Use the publisher's ", { label: "Stremio Downloads Page", href: "https://www.stremio.com/downloads" }),
  episodeLink("flathub", "Confirm the application on ", { label: "Stremio's Flathub Listing", href: "https://flathub.org/apps/com.stremio.Stremio" }),
  episodeText("flatpak-heading", "Install Flatpak And Connect Flathub", "h2"),
  episodeText("flatpak", "On the Ubuntu desktop shown in the episode, refresh the package list and install Flatpak. Apt update refreshes the catalog used for package installation; it does not by itself upgrade all installed software."),
  episodeShell("apt", "sudo apt update\nsudo apt install flatpak"),
  episodeText("remote", "Next, add Flathub as a Flatpak software source. The if-not-exists option avoids adding the same named remote again when it is already configured."),
  episodeShell("flathub-command", "flatpak remote-add --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo"),
  episodeText("scope", "Read the prompts and confirm that the source and application match what you intended to install. If your distribution uses a different setup process, start with its own Flatpak or Flathub setup instructions. Keep a deliberately chosen user or system installation scope consistent."),
  episodeLink("setup-reference", "Find the distribution-specific setup instructions on ", { label: "Flathub Setup", href: "https://flathub.org/setup" }),
  episodeText("install-heading", "Install The Player And Confirm It Launches", "h2"),
  episodeShell("install", "flatpak install flathub com.stremio.Stremio\nflatpak run com.stremio.Stremio"),
  episodeText("install-check", "Wait for installation to finish and read any error before moving on. An already-installed application can finish this step much faster than a fresh download, as the rerun in the recording demonstrates. A quiet-looking terminal is not a substitute for checking the result."),
  episodeText("launcher", "If the new launcher is missing from your app grid, follow the distribution's session-refresh guidance. The recording uses a restart before searching again. The flatpak run command also gives you a direct way to check whether the installed application launches."),
  episodeText("clock-heading", "Check The Clock When An Install Fails", "h2"),
  episodeText("clock", "The VM in the episode had an incorrect clock, which contributed to an installation problem. That makes the system date a useful diagnostic when repository or certificate errors mention timing. Begin by inspecting it:"),
  episodeShell("date", "date\nflatpak remotes --show-details"),
  episodeText("clock-fix", "Correct an inaccurate system clock through the operating system's time settings, then retry the failed step. The recording also rebuilds a broken remote configuration on that particular VM. Do not turn remote removal into a routine fix: first identify the error and the installation scope, especially if other Flatpak applications use the same source."),
  episodeText("addons-heading", "Separate Catalogs From Playable Sources", "h2"),
  episodeText("addons", "After launch, inspect the installed add-ons. Catalogs can supply titles and artwork; subtitle add-ons supply another part of the viewing experience. A title being discoverable does not establish that a particular provider can play it."),
  episodeText("sources", "In the recording, the same title initially shows no streams and later shows source entries after the add-on setup changes. That is evidence about the source setup in that session. It is not proof that reinstalling the desktop player would have solved the earlier screen."),
  episodeText("selection", "Choose sources you are entitled to access and check what an add-on actually provides before installing it. Community projects are independent and can be unavailable or change behavior. Adding more of them does not automatically improve reliability or make every title available."),
  episodeText("source-details-heading", "Read The Details Of The Source You Choose", "h2"),
  episodeText("source-details", "A source list can include resolution, language, file size, and other availability information. Check those details against your device and connection. A higher resolution asks more of the playback setup; a displayed availability count alone cannot guarantee smooth playback."),
  episodeText("recording-limit", "The episode shows the source list and a selection, then cuts away without playing a movie. Keep that demonstration limit clear. The video establishes the install and setup flow, not the sustained playback quality of every entry shown."),
  episodeText("account-heading", "Check The Setup On Your Other Devices", "h2"),
  episodeText("account", "If you use a Stremio account, sign in through the application and inspect your setup on the devices you actually use. The episode demonstrates the account-based approach to carrying an add-on setup across devices. Verify the result on the second device instead of assuming every local file or platform-specific feature follows automatically."),
  episodeText("updates-heading", "Keep The Installed Applications Current", "h2"),
  episodeShell("updates-command", "flatpak update"),
  episodeText("updates", "Read the proposed updates before confirming them. This command can update other Flatpak applications and runtimes too. Keeping the player current and keeping the selected sources working are separate maintenance tasks."),
  episodeText("closing", "The useful troubleshooting order is to identify the stage that failed: software source, installation, launch, or playable source. Check the clock and the actual error when installation fails, then verify the player and its add-ons as distinct parts of the setup."),
  episodeText("references", "Episode And References", "h2")
];

const QUICK_READS: EpisodeQuickRead[] = [
  {
    slug: "check-the-flatpak-application-id-before-installing",
    title: "Check The Flatpak Application ID Before Installing",
    excerpt: "Use the publisher's download route and confirm com.stremio.Stremio on Flathub before accepting the installation.",
    body: [
      episodeText("setup", "Episode eight starts from Stremio's own download page and follows the Universal Flatpak route. The application identifier in the demonstrated install is com.stremio.Stremio."),
      episodeShell("command", "flatpak install flathub com.stremio.Stremio"),
      episodeText("check", "Before running that command, Flatpak and the Flathub remote need to be configured for your system. Read the prompts and compare the application and source with the published listing. Your distribution's setup instructions are the right place to resolve a different initial configuration."),
      episodeText("launch", "After installation, confirm the result by launching the application. Flatpak run com.stremio.Stremio provides a direct check even when the desktop launcher needs a session refresh.")
    ]
  },
  {
    slug: "check-the-clock-when-flatpak-installation-fails",
    title: "Check The Clock When Flatpak Installation Fails",
    excerpt: "An incorrect VM clock caused trouble in the recording. Inspect the date and actual error before changing repositories.",
    body: [
      episodeText("setup", "The Ubuntu VM in episode eight had a wrong system clock. Time-related repository or certificate errors can be confusing when you are concentrating on the application you want to install."),
      episodeShell("check", "date\nflatpak remotes --show-details"),
      episodeText("diagnose", "Use the date output and the reported error to decide whether time is relevant. If the clock is wrong, correct it through the operating system and retry the failed step."),
      episodeText("scope", "The recording also rebuilds a broken Flathub configuration on that VM. Removing a remote is not a general first step, particularly when other apps depend on it. Establish which source and installation scope you are using before changing them.")
    ]
  },
  {
    slug: "a-stremio-catalog-entry-is-not-a-playable-source",
    title: "A Stremio Catalog Entry Is Not A Playable Source",
    excerpt: "A title can have artwork and subtitles while no playable source is available from the installed add-ons.",
    body: [
      episodeText("setup", "Episode eight separates getting Stremio installed from configuring the sources it can use. A catalog makes a title discoverable. That does not mean one of the available providers can play it."),
      episodeText("evidence", "The recording shows a no-streams screen and a populated list after an add-on change. That points to the source setup in that session, rather than proving the desktop installation was broken."),
      episodeText("check", "Inspect the installed add-ons, what each supplies, and whether the selected source is available and appropriate for your access. Check the language, resolution, and device requirements too. The video cuts away without sustained movie playback, so it is not a playback-quality test of every displayed source.")
    ]
  }
];

export const { post: EPISODE_EIGHT_POST, notes: EPISODE_EIGHT_NOTES } = createEpisodeBundle({
  episodeNumber: 8,
  episodeLabel: "Eight",
  slug: "install-stremio-ubuntu-flatpak-and-check-your-sources",
  title: "Install Stremio On Ubuntu With Flatpak And Check Your Sources",
  excerpt: "Install and launch Stremio, diagnose the clock issue shown in the recording, and understand the difference between catalogs and playable sources.",
  category: "Linux",
  videoUrl: "https://www.youtube.com/watch?v=Uz3fi5wA9-k",
  coverImage: "/images/posts/episode-08.jpg",
  publishedAt: "2026-12-22",
  tags: [{ slug: "linux", label: "Linux" }, { slug: "developer-tools", label: "Developer Tools" }],
  content: ARTICLE_CONTENT,
  quickReads: QUICK_READS
});
