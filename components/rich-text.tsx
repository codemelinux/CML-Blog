export function RichText({ content }: { content: string }) {
  const blocks = content.split("\n\n");

  return (
    <div className="prose-body">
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
          const items = block.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
          return <ul key={index}>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
        }
        return <p key={index}>{block}</p>;
      })}
    </div>
  );
}
