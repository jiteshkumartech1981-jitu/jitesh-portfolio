import type { ReactNode } from "react";

/**
 * Lightweight, safe markdown-subset renderer for blog posts (headings, lists, code blocks, bold/italic).
 * Avoids raw HTML injection by parsing into React nodes directly.
 */
export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = content.split(/\n\n+/);

  return (
    <div className="space-y-5 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("```")) {
          const lines = trimmed.split("\n");
          const code = lines.slice(1, lines[lines.length - 1] === "```" ? -1 : undefined).join("\n");
          return (
            <pre
              key={idx}
              className="overflow-x-auto rounded-lg border p-4 font-mono text-sm"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <code>{code}</code>
            </pre>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={idx}
              className="pt-2 text-lg font-semibold tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {renderInline(trimmed.slice(4))}
            </h3>
          );
        }

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="pt-3 text-xl font-bold tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {renderInline(trimmed.slice(3))}
            </h2>
          );
        }

        const lines = trimmed.split("\n");
        if (lines.every((l) => l.trim().startsWith("- ") || l.trim().startsWith("* "))) {
          return (
            <ul key={idx} className="list-disc space-y-2 pl-5">
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.trim().slice(2))}</li>
              ))}
            </ul>
          );
        }

        if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
          return (
            <ol key={idx} className="list-decimal space-y-2 pl-5">
              {lines.map((line, i) => (
                <li key={i}>{renderInline(line.trim().replace(/^\d+\.\s+/, ""))}</li>
              ))}
            </ol>
          );
        }

        return <p key={idx}>{renderInline(trimmed)}</p>;
      })}
    </div>
  );
}

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((token, i) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold" style={{ color: "var(--text-primary)" }}>
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return (
        <em key={i} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={i}
          className="rounded px-1.5 py-0.5 font-mono text-[0.875em]"
          style={{
            backgroundColor: "var(--bg-surface-elevated)",
            color: "var(--accent)",
          }}
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}
