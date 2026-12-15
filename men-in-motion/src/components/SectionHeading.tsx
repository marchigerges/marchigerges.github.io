import { cn } from "@/lib/utils";

/** Eyebrow + heading + optional lede. `index` renders an editorial section number. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  as: Tag = "h2",
  size = "lg",
  className,
}: {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "lg" | "md";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {(eyebrow || index) && (
        <p className="eyebrow mb-6 flex items-center gap-3">
          {index && <span className="text-lime">{index}</span>}
          {index && eyebrow && <span aria-hidden className="h-px w-8 bg-line-2" />}
          {eyebrow}
        </p>
      )}
      <Tag className={size === "xl" ? "display-xl" : size === "lg" ? "display-lg" : "display-md"}>{title}</Tag>
      {lede && <div className="lede mt-6 max-w-2xl">{lede}</div>}
    </div>
  );
}
