type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${align === "center" ? "w-full justify-center" : ""}`}>{eyebrow}</p>
      <h2 className={`heading-lg mt-4 ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {description ? (
        <p className={`lead mt-4 ${light ? "text-white/80" : "text-muted"}`}>{description}</p>
      ) : null}
    </div>
  );
}
