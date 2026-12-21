// Developer: Benedict O.
import Image from "next/image";
import type { ReactNode } from "react";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { RichTextContent } from "@/lib/types";

// Converts a heading's text to a stable URL fragment, shared with the article table of contents
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Reads plain text out of a Portable Text block so headings can get an id matching the contents list
function blockText(value: unknown): string {
  if (!value || typeof value !== "object" || !("children" in value) || !Array.isArray(value.children)) return "";
  // Non-span children (e.g. inline objects) have no text and contribute nothing to the heading
  return value.children
    .map((child) => (child && typeof child === "object" && "text" in child && typeof child.text === "string" ? child.text : ""))
    .join("")
    .trim();
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.url) return null;
      return (
        <figure style={{ margin: "2rem 0" }}>
          <Image
            src={value.url}
            alt={value.alt || ""}
            width={1200}
            height={675}
            style={{ width: "100%", height: "auto", borderRadius: "12px" }}
          />
          {value.caption ? (
            <figcaption style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--sub)", marginTop: "8px", textAlign: "center" }}>
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      );
    },
    // Matches the codeBlock object defined in the Sanity post/note schemas
    codeBlock: ({ value }) => (
      <pre>
        <code>{value?.code}</code>
      </pre>
    )
  },
  marks: {
    // External links open in a new tab; in-site links stay in the same tab
    link: ({ children, value }) => {
      const href = value?.href ?? "#";
      const isExternal = /^https?:\/\//.test(href);
      return (
        <a href={href} {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
    code: ({ children }: { children: ReactNode }) => <code>{children}</code>
  },
  block: {
    h2: ({ children, value }) => <h2 id={slugifyHeading(blockText(value))}>{children}</h2>,
    h3: ({ children, value }) => <h3 id={slugifyHeading(blockText(value))}>{children}</h3>,
    h4: ({ children, value }) => <h4 id={slugifyHeading(blockText(value))}>{children}</h4>,
    normal: ({ children }) => <p>{children}</p>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
    number: ({ children }) => <ol>{children}</ol>
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>
  }
};

// Minimal renderer for the local seed posts, which are stored as markdown-ish strings
function MarkdownText({ content }: { content: string }) {
  const blocks = content.split("\n\n");

  return (
    <>
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return <h3 key={index} id={slugifyHeading(block.slice(4).trim())}>{block.slice(4)}</h3>;
        }
        if (block.startsWith("## ")) {
          return <h2 key={index} id={slugifyHeading(block.slice(3).trim())}>{block.slice(3)}</h2>;
        }
        if (block.startsWith("```ts\n")) {
          return (
            <pre key={index}>
              {block.slice(6, block.endsWith("\n```") ? -4 : undefined)}
            </pre>
          );
        }
        if (block.startsWith("> ")) {
          return <blockquote key={index}>{block.slice(2)}</blockquote>;
        }
        if (block.startsWith("- ")) {
          const items = block.split("\n").filter((line) => line.startsWith("- ")).map((line) => line.slice(2));
          return <ul key={index}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
        }
        return <p key={index}>{block}</p>;
      })}
    </>
  );
}

// Renders either Portable Text from Sanity or a markdown-ish seed string inside the prose styles
export function RichText({ content }: { content: RichTextContent }) {
  return (
    <div className="prose-body">
      {typeof content === "string" ? (
        <MarkdownText content={content} />
      ) : (
        <PortableText value={content} components={portableTextComponents} />
      )}
    </div>
  );
}
