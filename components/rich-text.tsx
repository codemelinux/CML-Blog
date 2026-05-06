import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { RichTextContent } from "@/lib/types";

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
        </figure>
      );
    }
  },
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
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

function MarkdownText({ content }: { content: string }) {
  const blocks = content.split("\n\n");

  return (
    <>
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return <h3 key={index}>{block.slice(4)}</h3>;
        }
        if (block.startsWith("## ")) {
          return <h2 key={index}>{block.slice(3)}</h2>;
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
