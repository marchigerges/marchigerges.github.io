import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { FeaturedTestimonial, TestimonialCard, getTestimonials } from "@/components/Testimonials";
import { primaryCta } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Client Results",
  description: "Real experiences from Men in Motion clients, in their own words.",
  path: "/client-results/",
});

export default function ResultsPage() {
  const { items, placeholder } = getTestimonials();
  const [featured, ...rest] = items;
  const firstBatch = rest.slice(0, 4);
  const secondBatch = rest.slice(4);

  return (
    <>
      <PageHero
        eyebrow="Client results"
        title="Real clients. Their words."
        lede="Every quote here comes from a Men in Motion client. No stock photos, no invented stories."
      />

      {featured ? (
        <>
          <section aria-label="Featured client story" className="py-24 lg:py-32">
            <div className="container-x grid lg:grid-cols-12">
              <div className="reveal lg:col-span-9">
                <FeaturedTestimonial t={featured} placeholder={placeholder} />
              </div>
            </div>
          </section>

          {firstBatch.length > 0 && (
            <section aria-label="More client experiences" className="pb-24 lg:pb-32">
              <ul className="container-x grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {firstBatch.map((t, i) => (
                  <li key={i} className="reveal">
                    <TestimonialCard t={t} placeholder={placeholder} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Mid-page CTA, placed beside social proof */}
          <section aria-label="Book a consultation" className="border-y border-line bg-ink-2">
            <div className="container-x flex flex-col items-start justify-between gap-8 py-12 md:flex-row md:items-center">
              <p className="display-md max-w-xl">Ready to write your own story?</p>
              <Button href={primaryCta.href}>{primaryCta.label}</Button>
            </div>
          </section>

          {secondBatch.length > 0 && (
            <section aria-label="Further client experiences" className="py-24 lg:py-32">
              <ul className="container-x grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {secondBatch.map((t, i) => (
                  <li key={i} className="reveal">
                    <TestimonialCard t={t} placeholder={placeholder} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <section className="py-24 lg:py-32">
          <div className="container-x max-w-2xl">
            <h2 className="display-md">Client stories are on their way.</h2>
            <p className="lede mt-6">
              We&rsquo;re gathering client stories for this page. In the meantime, ask Dawit about how clients in a
              similar situation to yours have approached their coaching during your free consultation.
            </p>
            <Button href={primaryCta.href} className="mt-10">
              {primaryCta.label}
            </Button>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
