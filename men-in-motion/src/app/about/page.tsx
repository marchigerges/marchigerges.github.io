import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { founder, primaryCta, site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Dawit Solomon",
  description:
    "Meet Dawit Solomon, founder and head coach of Men in Motion. Master of Physiotherapy, Bachelor of Sport and Exercise Science and Level 1 Strength and Conditioning Coach.",
  path: "/about/",
});

const beliefs = [
  {
    title: "Evidence over trends",
    body: "Training and nutrition decisions are grounded in exercise science, not whatever is popular this month.",
  },
  {
    title: "The individual comes first",
    body: "Two men with the same goal rarely need the same plan. Age, history, schedule and injuries all shape the programme.",
  },
  {
    title: "Consistency beats intensity",
    body: "A plan you follow for a year beats a perfect plan you quit in a month. Coaching is designed to be sustainable.",
  },
];

export default function AboutPage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.role,
    worksFor: { "@type": "Organization", name: site.name, url: site.url },
    hasCredential: founder.qualifications.map((q) => ({ "@type": "EducationalOccupationalCredential", name: q.title })),
  };

  return (
    <>
      <JsonLd data={person} />

      {/* Hero */}
      <section className="border-b border-line pt-[72px] lg:pt-20">
        <div className="container-x grid gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <ImageSlot
            id="founder"
            priority
            position="50% 20%"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="order-2 aspect-[4/5] lg:order-1 lg:col-span-5"
          />
          <div className="order-1 flex flex-col justify-end lg:order-2 lg:col-span-6 lg:col-start-7">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-lime" />
              {founder.role}
            </p>
            <h1 className="display-xl">Dawit Solomon</h1>
            <p className="lede mt-8 max-w-xl">
              Physiotherapist, exercise scientist and strength and conditioning coach. Dawit brings clinical and athletic
              training to everyday men who want to get fitter, healthier and stronger, and stay that way.
            </p>
            <p className="mt-8 font-display text-sm font-semibold text-lime">{founder.experience}</p>
          </div>
        </div>
      </section>

      {/* Background */}
      <section aria-labelledby="background-title" className="py-24 lg:py-32">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Background</p>
          <div className="lg:col-span-7">
            <h2 id="background-title" className="reveal display-md">
              Training that understands the whole body, not just the workout.
            </h2>
            <div className="reveal mt-8 space-y-5 text-lg leading-relaxed text-mute">
              {founder.story.length > 0 ? (
                founder.story.map((p, i) => <p key={i}>{p}</p>)
              ) : (
                <>
                  <p>
                    Dawit&rsquo;s education started with a Bachelor of Sport and Exercise Science: how the body responds
                    and adapts to training. He went on to complete a Master of Physiotherapy, adding clinical training in
                    assessment, injury and rehabilitation.
                  </p>
                  <p>
                    Alongside that, he is a Level 1 Strength and Conditioning Coach for high-level athletes and holds
                    Certificates III and IV in Fitness. He has spent five years coaching the general population.
                  </p>
                  <p>
                    Men in Motion brings those disciplines together for men with busy lives: coaching that is as
                    considered as an athlete&rsquo;s, built for someone juggling work, family and everything else.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section aria-labelledby="quals-title" className="border-t border-line bg-ink-2 py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading eyebrow="Qualifications" title={<span id="quals-title">Qualified to coach. Trained to understand.</span>} className="reveal" />
          <ul className="mt-16 grid border-t border-line md:grid-cols-2">
            {founder.qualifications.map((q, i) => (
              <li
                key={q.title}
                className={[
                  "reveal flex gap-6 border-b border-line py-8",
                  i % 2 === 1 ? "md:border-l md:pl-10" : "md:pr-10",
                ].join(" ")}
              >
                <span className="font-display text-sm font-semibold text-lime">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{q.title}</h3>
                  <p className="mt-2 text-mute">{q.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="py-24 lg:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Coaching philosophy" title={<span id="philosophy-title">How Dawit coaches.</span>} className="reveal" />
            <ImageSlot id="founderAction" sizes="(min-width: 1024px) 38vw, 100vw" className="reveal mt-12 aspect-[4/3]" />
          </div>
          <ol className="lg:col-span-6 lg:col-start-7 lg:pt-4">
            {beliefs.map((b, i) => (
              <li key={b.title} className="reveal border-t border-line py-10 first:border-t-0 first:pt-0">
                <p className="font-display text-sm font-semibold text-lime">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="display-md mt-3">{b.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-mute">{b.body}</p>
              </li>
            ))}
            <li className="reveal border-t border-line pt-10">
              <Button href={primaryCta.href}>Book a free consultation with Dawit</Button>
            </li>
          </ol>
        </div>
      </section>

      <CtaBand title="Talk to Dawit about your goals." body="Your free introductory consultation is a chance to ask questions, talk through your situation and see whether coaching is right for you." />
    </>
  );
}
