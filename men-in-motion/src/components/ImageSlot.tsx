import Image from "next/image";
import { images } from "@/content/site";
import { asset, cn, showPlaceholders } from "@/lib/utils";

/**
 * Renders a real photo when one is configured in content/site.ts.
 * Without one it renders a quiet, on-brand panel (production) or a labelled
 * placeholder describing the required shot (preview mode). Never stock imagery.
 */
export function ImageSlot({
  id,
  className,
  sizes = "100vw",
  priority,
  position = "center",
}: {
  id: keyof typeof images;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  const img = images[id];
  if (img?.src) {
    return (
      <div className={cn("relative overflow-hidden bg-ink-2", className)}>
        <Image
          src={asset(img.src)}
          alt={img.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
    );
  }
  return (
    <div className={cn("hatch relative overflow-hidden", className)} aria-hidden={!showPlaceholders}>
      {/* Oversized wordmark crop as a graphic fallback */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset("/images/logo-light.png")}
        alt=""
        className="pointer-events-none absolute -bottom-[6%] -left-[4%] w-[150%] max-w-none select-none opacity-[0.045]"
      />
      {showPlaceholders && (
        <div className="absolute inset-x-4 bottom-4 border border-dashed border-lime/50 bg-ink/80 p-3 text-xs leading-relaxed text-mute">
          <span className="mb-1 block font-semibold tracking-wide text-lime">PHOTO NEEDED</span>
          {img?.brief}
        </div>
      )}
    </div>
  );
}
