import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { ImageSlot } from "@/components/ImageSlot";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { primaryCta, processSteps, type images } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Process",
  description:
    "How Men in Motion coaching works, in six steps: a free introductory consultation, a personalised plan, your assessment, your tools, your programme and weekly reviews.",
  path: "/our-process/",
});

const stepImages: Partial<Record<number, keyof typeof images>> = { 0: "consultation", 4: "coaching" };

const talkAbout = [
  "What you want to achieve, and why now",
  "Your work, family and weekly schedule",
  "Your training and diet history: what's worked and what hasn't",
  "Injuries, niggles or health considerations",
  "What you expect from a coach",
];

const leaveWith = [
  "A clearer picture of where to start",
  "A recommended coaching approach for your situation",
  "Honest answers about options and costs",
];

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title="Six steps from first conversation to lasting progress."
        lede="Nothing generic and nothing rushed. Each step exists so your coaching fits your goals, your body and your life before you train a single session."
      >
        <Button href={primaryCta.href}>{primaryCta.label}</Button>
      </PageHero>

      {/* The consultation, in detail */}
      <section aria-labelledby="consult-title" className="bg-ink-2 py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Where it starts"
              title={<span id="consult-title">Your free introductory consultation.</span>}
              lede="A relaxed, no-obligation conversation. It's how we understand what you need, and how you decide whether coaching is right for you."
              className="reveal"
            />
          </div>
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            <div className="reveal">
              <h3 className="font-display text-lg font-semibold">What we&rsquo;ll talk about</h3>
              <ul className="mt-5 space-y-3 border-t border-line pt-5 text-mute">
                {talkAbout.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-lime" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal">
              <h3 className="font-display text-lg font-semibold">What you&rsquo;ll leave with</h3>
              <ul className="mt-5 space-y-3 border-t border-line pt-5 text-mute">
                {leaveWith.map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-lime" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-l-2 border-lime pl-4 text-sm leading-relaxed">
                No hard sell. If coaching isn&rsquo;t the right fit for you right now, we&rsquo;ll say so.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section aria-labelledby="steps-title" className="py-24 lg:py-32">
        <div className="container-x">
          <h2 id="steps-title" className="sr-only">
            The six steps
          </h2>
          <ol>
            {processSteps.map((s, i) => {
              const img = stepImages[i];
              return (
                <li key={s.title} className="reveal grid gap-8 border-t border-line py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
                  <div className="lg:col-span-2">
                    <span
                      aria-hidden
                      className="block font-display text-6xl font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_var(--color-lime)] lg:text-8xl"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className={img ? "lg:col-span-5" : "lg:col-span-6"}>
                    <p className="eyebrow">Step {i + 1} of {processSteps.length}</p>
                    <h3 className="display-md mt-3">{s.title}</h3>
                    <p className="mt-5 text-lg leading-relaxed text-bone/90">{s.body}</p>
                    <p className="mt-4 leading-relaxed text-mute">{s.detail}</p>
                  </div>
                  {img && (
                    <ImageSlot
                      id={img}
                      sizes="(min-width: 1024px) 35vw, 100vw"
                      className="aspect-[4/3] lg:col-span-4 lg:col-start-9"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <CtaBand title="Step one is a conversation." body="Tell us where you are and where you want to be. We'll work out the rest together." />
    </>
  );
}
