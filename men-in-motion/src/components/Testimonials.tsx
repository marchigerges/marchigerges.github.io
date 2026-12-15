import Image from "next/image";
import { testimonials, type Testimonial } from "@/content/site";
import { asset, cn, showPlaceholders } from "@/lib/utils";

const placeholders: Testimonial[] = Array.from({ length: 4 }, (_, i) => ({
  quote:
    "PLACEHOLDER: paste a real testimonial verbatim from the current website here. Do not paraphrase or invent client quotes.",
  name: `Client ${i + 1}`,
  context: "Name or initials as published",
}));

/** Testimonials to render: real ones, or labelled placeholders in preview mode only. */
export function getTestimonials() {
  if (testimonials.length) return { items: testimonials, placeholder: false };
  if (showPlaceholders) return { items: placeholders, placeholder: true };
  return { items: [] as Testimonial[], placeholder: false };
}

export function FeaturedTestimonial({ t, placeholder }: { t: Testimonial; placeholder?: boolean }) {
  return (
    <figure className={cn("relative", placeholder && "outline-dashed outline-1 outline-offset-8 outline-lime/40")}>
      <span aria-hidden className="block font-display text-[5rem] leading-[0.6] text-lime">
        &ldquo;
      </span>
      <blockquote className="mt-4 font-display text-[clamp(1.5rem,2.8vw,2.375rem)] font-medium leading-[1.2] tracking-[-0.02em]">
        {t.quote}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4">
        <span aria-hidden className="h-px w-10 bg-lime" />
        <span className="font-display font-semibold">{t.name}</span>
        {t.context && <span className="text-sm text-mute">{t.context}</span>}
      </figcaption>
    </figure>
  );
}

export function TestimonialCard({ t, placeholder }: { t: Testimonial; placeholder?: boolean }) {
  return (
    <figure
      className={cn(
        "flex h-full flex-col border-t border-line-2 pt-6",
        placeholder && "border-dashed border-lime/50",
      )}
    >
      {t.image && (
        <div className="relative mb-6 aspect-[4/5] overflow-hidden bg-ink-2">
          <Image
            src={asset(t.image)}
            alt={t.imageAlt || `${t.name}, Men in Motion client`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <blockquote className="flex-1 text-[1.0625rem] leading-relaxed text-bone/90">
        <p>&ldquo;{t.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6">
        <span className="block font-display font-semibold">{t.name}</span>
        {t.context && <span className="mt-1 block text-sm text-mute">{t.context}</span>}
      </figcaption>
    </figure>
  );
}
