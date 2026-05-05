export function RichText({ content }: { content: string }) {
  const blocks = content.split("\n\n");

  return (
    <div className="prose-tech">
      {blocks.map((block, index) => {
        if (block.startsWith("### ")) {
          return (
            <h3 key={index} className="mt-8 text-2xl">
              {block.slice(4)}
            </h3>
          );
        }

        if (block.startsWith("## ")) {
          return (
            <h2 key={index} className="mt-10 text-3xl">
              {block.slice(3)}
            </h2>
          );
        }

        if (block.startsWith("```ts\n")) {
          return (
            <pre key={index} className="mt-6">
              {block.slice(6, block.endsWith("\n```") ? -4 : undefined)}
            </pre>
          );
        }

        if (block.startsWith("> ")) {
          return (
            <blockquote key={index} className="mt-6">
              {block.slice(2)}
            </blockquote>
          );
        }

        if (block.startsWith("- ")) {
          const items = block
            .split("\n")
            .filter((line) => line.startsWith("- "))
            .map((line) => line.slice(2));
          return (
            <ul key={index}>
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="mt-6">
            {block}
          </p>
        );
      })}
    </div>
  );
}
