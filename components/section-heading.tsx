import Link from "next/link";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  newCount?: number;
  viewAllHref?: string;
  viewAllLabel?: string;
};

export function SectionHeading({ eyebrow, title, description, newCount, viewAllHref, viewAllLabel }: SectionHeadingProps) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "24px" }}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "28px", fontWeight: 800, color: "var(--text)", lineHeight: 1.2, letterSpacing: "-0.03em", marginTop: "10px" }}>
          {title}
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
          <p style={{ fontFamily: "var(--font-sans, system-ui)", fontSize: "14px", color: "var(--muted)", lineHeight: 1.75, maxWidth: "520px" }}>
            {description}
          </p>
          {newCount !== undefined && newCount > 0 && (
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "5px",
              fontFamily: "var(--mono)", fontSize: "9px", fontWeight: 700,
              color: "var(--cyan)",
              background: "color-mix(in srgb, var(--cyan) 8%, transparent)",
              border: "1px solid color-mix(in srgb, var(--cyan) 20%, transparent)",
              padding: "3px 8px", borderRadius: "4px", letterSpacing: "0.08em", whiteSpace: "nowrap"
            }}>
              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--cyan)", boxShadow: "0 0 6px var(--cyan)", display: "inline-block" }} />
              {newCount} new this month
            </span>
          )}
        </div>
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          style={{
            fontFamily: "var(--mono)", fontSize: "11px", fontWeight: 700,
            color: "var(--purple)", letterSpacing: "0.06em", whiteSpace: "nowrap",
            paddingBottom: "4px",
            borderBottom: "1px solid color-mix(in srgb, var(--purple) 35%, transparent)",
            textDecoration: "none", flexShrink: 0, marginLeft: "24px"
          }}
        >
          {viewAllLabel ?? "View all →"}
        </Link>
      )}
    </div>
  );
}
