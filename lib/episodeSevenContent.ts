// Developer: Benedict O.
import { createEpisodeBundle, type EpisodeQuickRead } from "@/lib/episodeBundle";
import { episodeLink, episodeText } from "@/lib/episodeContent";

const ARTICLE_CONTENT = [
  episodeText("intro", "A run of AI launches can leave you with plenty of model names and very little clarity about which tool helps with your own work. GPT-6.3 Astra, Claude Fable 5.2, and Gemini 4 are part of the December 2026 landscape covered in CodeMeLinux episode seven. The useful starting point is the job you want done."),
  episodeText("episode", "The episode organizes that landscape into four jobs: Thinkers, Talkers And Listeners, Creators, and Workers. Those are practical categories for understanding a tool, rather than official product tiers. One product may cover several of them, and access or capabilities can change after this snapshot."),
  episodeText("tiers-heading", "Match Capability And Cost To The Task", "h2"),
  episodeText("tiers", "A quick classification task, a routine writing job, and a difficult debugging session do not necessarily need the same model. Smaller or faster options may suit repeated straightforward work. More capable reasoning models can be useful when the task needs deeper analysis, with tradeoffs in time, usage limits, and cost."),
  episodeText("names", "Do not assume that naming conventions line up between companies. A label that suggests a middle tier in one family does not define an equivalent product elsewhere. Decide what successful output would look like, try a representative task, and judge the result alongside the resources it required."),
  episodeText("thinkers-heading", "Thinkers: Reasoning Through A Hard Problem", "h2"),
  episodeText("thinkers", "The first job is working through information: explaining code, comparing evidence, planning a change, or solving a difficult task. The episode's release map includes OpenAI's GPT-6.3 Astra, Anthropic's Claude Fable 5.2, and Google's Gemini 4 family. Their announcement pages describe the capabilities and evaluation conditions their publishers report."),
  episodeLink("openai-reference", "For the OpenAI release covered in this snapshot, see ", { label: "GPT-6.3 Astra", href: "https://learn.chatgpt.com/docs/whats-new/gpt-63-astra" }),
  episodeLink("anthropic-reference", "For Anthropic's configurations and access context, see ", { label: "Introducing Claude Fable 5.2 And Claude Mythos 5.2", href: "https://www.anthropic.com/claude-fable-and-mythos-5-2" }),
  episodeLink("google-reference", "For Google's frontier-model announcement, see ", { label: "Introducing Gemini 4 Carbon", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/" }),
  episodeText("benchmark-heading", "Read The Conditions Behind A Benchmark", "h2"),
  episodeText("benchmark", "A benchmark score is useful only with its surrounding conditions. Ask what the task set measures, what tools or harness were used, how much reasoning effort was allowed, and how the cost was calculated. A headline number cannot answer all of those questions."),
  episodeText("benchmark-use", "For your own work, record the quality of the result, the time you waited, and the effort needed to check or repair it. A model doing well on a published evaluation is a reason to investigate, not proof that it will complete your exact workflow reliably."),
  episodeText("talkers-heading", "Talkers And Listeners: Working Beyond A Text Box", "h2"),
  episodeText("talkers", "The second job is interactive communication: speaking, listening, and, where supported, responding to camera or screen input. The episode discusses live voice and video as a change in how people can use an assistant. Response speed matters here because a conversation has different timing needs from a written report."),
  episodeText("talker-test", "Test the actual interaction you need. Can you interrupt or correct it? Does it understand the language and background sound in your setting? Does the application support the camera or screen feature you are considering? Check the current product documentation instead of assuming that every model capability appears in every app or plan."),
  episodeLink("live-reference", "For Google's live conversation release context, see ", { label: "Gemini 4 Live And Live Translate", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/" }),
  episodeText("creators-heading", "Creators: Editing And Checking Visual Output", "h2"),
  episodeText("creators", "The third job is creating or editing images and other media. Episode seven uses Nano Banana 3 to illustrate the move toward more controlled image work, such as editing a selected part of an image or using layers. The important test is whether the intended change works while the details you wanted to preserve remain intact."),
  episodeText("provenance", "Google's announcement says Nano Banana 3 outputs carry SynthID watermarks and C2PA Content Credentials. These are provenance signals that can help you investigate how an image was made or edited. They do not, on their own, establish that a depicted event happened."),
  episodeLink("creator-reference", "Read the feature and provenance details in ", { label: "Introducing Nano Banana 3", href: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/" }),
  episodeText("workers-heading", "Workers: Using Tools To Complete A Task", "h2"),
  episodeText("workers", "The fourth job is action. An agent may inspect files, run tools, change a project, or continue working through several steps. That makes the scope of its access part of the decision. Before starting, establish what it can read, what it can change, and what should require your review."),
  episodeText("worker-check", "Use an appropriate workspace and permissions for the task. Keep a way to inspect the changes and recover earlier work. Judge completion from the resulting files, tests, or application behavior, rather than treating a long activity log as evidence that the goal was reached."),
  episodeText("local-heading", "Choose Where The Work Runs", "h2"),
  episodeText("local", "Linux also gives you a route to running suitable models on your own hardware. The episode mentions open-model families such as Gemma and local runtimes such as Ollama. Cloud and local execution have different constraints: hardware capacity, available features, connectivity, model licenses, and operating costs all matter."),
  episodeText("local-privacy", "Local execution can support offline work once the necessary files are downloaded, but the word local is not a complete privacy policy. Check whether the chosen application, model route, or connected tool sends anything to an external service. Make the decision from the configuration you actually use."),
  episodeLink("runtime-reference", "For the distinction between local execution and cloud features, see ", { label: "Ollama's Local FAQ", href: "https://docs.ollama.com/faq" }),
  episodeLink("local-reference", "For Google's open-model family and its usage context, see ", { label: "Gemma Documentation", href: "https://ai.google.dev/gemma/docs" }),
  episodeText("choice-heading", "Use The Map For Your Next AI Task", "h2"),
  episodeText("choice", "Write down the job before opening the model picker. Decide what inputs it needs, what output would count as success, and whether the tool needs access beyond the conversation. Then compare quality, waiting time, cost, and the checks you can perform on the result."),
  episodeText("closing", "The names will change again. The four jobs give you a way to understand the next announcement: what can this tool help me think through, communicate, create, or do? That question is more useful than choosing a model from the largest number in its name."),
  episodeText("references", "Episode And References", "h2"),
  episodeText("date-note", "This article adapts episode seven as a December 2026 snapshot. The official links above provide the release context; check current product documentation for availability, limits, and supported features.")
];

const QUICK_READS: EpisodeQuickRead[] = [
  {
    slug: "match-the-ai-tool-to-the-job",
    title: "Match The AI Tool To The Job",
    excerpt: "Thinkers, Talkers And Listeners, Creators, and Workers describe what you need better than a release number alone.",
    body: [
      episodeText("map", "Episode seven uses four practical jobs to explain the AI landscape. A Thinker works through information. A Talker or Listener supports live communication. A Creator makes or edits media. A Worker uses tools to carry out actions."),
      episodeText("overlap", "These are explanatory categories, not official product tiers. A single application may do several jobs, while its available features depend on the model, interface, and access level."),
      episodeText("choice", "Before comparing names, state your task and the evidence that would count as completion. A short classification job and a tool-using coding session may call for different capabilities, costs, and permissions. Start there, then test the candidate on a representative example.")
    ]
  },
  {
    slug: "read-ai-benchmarks-with-cost-and-effort",
    title: "Read AI Benchmarks With Cost And Effort",
    excerpt: "A score becomes more useful when you know the task, tool setup, effort level, and resources behind it.",
    body: [
      episodeText("context", "Episode seven asks readers to look beyond the largest number in a model comparison. An evaluation result describes a particular task set and setup. Its meaning depends on how the model was run."),
      episodeText("questions", "Check the benchmark's purpose, allowed tools, reasoning effort, and cost calculation. Then consider whether those conditions resemble your own workload. A strong result on one task set does not prove reliability on every project."),
      episodeText("practice", "For a small comparison of your own, use the same representative task and record output quality, waiting time, and the work needed to verify or repair the result. That gives you a more useful decision than a score without context.")
    ]
  },
  {
    slug: "check-where-your-local-ai-sends-data",
    title: "Check Where Your Local AI Sends Data",
    excerpt: "A model running on your hardware can still sit inside an application that uses external services or connected tools.",
    body: [
      episodeText("context", "Episode seven includes a Linux route to running suitable models on your own hardware. That can be useful for offline work after downloading the required model and runtime files."),
      episodeText("scope", "Check the whole route, including the selected model, application settings, and enabled tools. A local model does not automatically make every surrounding feature local. A cloud-backed option or connected service may still transmit part of the task."),
      episodeText("decision", "Read the current runtime and provider documentation, then choose the configuration that fits the data you intend to use. Also consider hardware requirements and the model's license. The useful privacy claim is about your actual setup, rather than the word local on a product page.")
    ]
  }
];

export const { post: EPISODE_SEVEN_POST, notes: EPISODE_SEVEN_NOTES } = createEpisodeBundle({
  episodeNumber: 7,
  episodeLabel: "Seven",
  slug: "new-ai-map-thinkers-talkers-creators-workers",
  title: "GPT-6.3, Claude 5.2, And Gemini 4: Understanding The New AI Map",
  excerpt: "Understand the December 2026 AI landscape through four jobs: thinking, live communication, creating media, and using tools to complete work.",
  category: "AI Engineering",
  videoUrl: "https://www.youtube.com/watch?v=Pokz19jsVpQ",
  coverImage: "/images/posts/episode-07.jpg",
  publishedAt: "2026-12-22",
  tags: [{ slug: "ai-engineering", label: "AI Engineering" }, { slug: "developer-tools", label: "Developer Tools" }],
  content: ARTICLE_CONTENT,
  quickReads: QUICK_READS
});
