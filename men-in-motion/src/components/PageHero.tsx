import { ImageSlot } from "./ImageSlot";
import type { images } from "@/content/site";

/** Inner-page hero: editorial type left, image right. */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  image?: keyof typeof images;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative border-b border-line pt-[72px] lg:pt-20">
      <div className="container-x grid gap-12 pb-16 pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-24">
        <div className={image ? "lg:col-span-7" : "lg:col-span-10"}>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-lime" />
            {eyebrow}
          </p>
          <h1 className="display-xl">{title}</h1>
          <div className="lede mt-8 max-w-2xl">{lede}</div>
          {children && <div className="mt-10">{children}</div>}
        </div>
        {image && (
          <ImageSlot
            id={image}
            priority
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[420px]"
          />
        )}
      </div>
    </section>
  );
}
