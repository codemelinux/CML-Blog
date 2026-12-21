// Developer: Benedict O.
import { toPlainText, type PortableTextBlock } from "@portabletext/react";

type EpisodeLink = {
  label: string;
  href: string;
};

// Returns a prose, heading, or quotation block for the existing article renderer.
export function episodeText(key: string, text: string, style = "normal"): PortableTextBlock {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-text`, text, marks: [] }]
  };
}

// Returns a shell example using the CMS-compatible code-block format.
export function episodeShell(key: string, code: string): PortableTextBlock & { language: string; code: string } {
  return { _type: "codeBlock", _key: key, language: "bash", code, children: [] };
}

// Returns a linked paragraph so episode sources and companion reads stay accessible.
export function episodeLink(key: string, intro: string, { label, href }: EpisodeLink): PortableTextBlock {
  return {
    _type: "block",
    _key: key,
    style: "normal",
    markDefs: [{ _type: "link", _key: "destination", href }],
    children: [
      { _type: "span", _key: "intro", text: intro, marks: [] },
      { _type: "span", _key: "link", text: label, marks: ["destination"] },
      { _type: "span", _key: "end", text: ".", marks: [] }
    ]
  };
}

// Returns a reading-time label from the prose and terminal examples a reader will encounter.
export function episodeReadingTime(content: PortableTextBlock[]): string {
  // Code blocks keep their text outside children, so include it separately in the word count.
  const code = content.map((block) => "code" in block && typeof block.code === "string" ? block.code : "").join(" ");
  const words = `${toPlainText(content)} ${code}`.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 220))} min read`;
}
