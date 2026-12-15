import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Editorial coaching feature: number + title left, value copy and inclusions right. */
export function FeatureRow({
  index,
  title,
  value,
  includes,
  className,
}: {
  index: string;
  title: string;
  value: React.ReactNode;
  includes: string[];
  className?: string;
}) {
  return (
    <article className={cn("reveal grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-10 lg:py-20", className)}>
      <div className="lg:col-span-5">
        <p className="font-display text-sm font-semibold text-lime">{index}</p>
        <h3 className="display-md mt-3 max-w-[16ch]">{title}</h3>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <div className="space-y-4 text-lg leading-relaxed text-mute">{value}</div>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {includes.map((item) => (
            <li key={item} className="flex gap-3 text-[0.95rem]">
              <Check aria-hidden className="mt-1 size-4 shrink-0 text-lime" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
