type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-3 text-4xl font-black leading-tight md:text-5xl">{title}</h2>
      <p className="muted mt-4 text-lg leading-8">{description}</p>
    </div>
  );
}
