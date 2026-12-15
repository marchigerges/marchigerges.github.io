import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { SectionHeading } from "@/components/SectionHeading";
import { FeaturedTestimonial, TestimonialCard, getTestimonials } from "@/components/Testimonials";
import { TrustStrip } from "@/components/TrustStrip";
import { contact, founder, primaryCta, site, social } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ description: site.description, path: "/" });

const struggles = [
  { lead: "You start strong,", rest: "then a big week at work and it all falls over again." },
  { lead: "The weight keeps creeping on,", rest: "despite the diets and the fresh starts." },
  { lead: "Every source says something different,", rest: "so you're never sure you're doing the right thing." },
  { lead: "Work and family come first,", rest: "and there's never an hour left for the gym." },
  { lead: "You'd happily put the work in,", rest: "if someone showed you where to start." },
];

const principles = [
  {
    title: "Personalisation",
    body: "Training and nutrition guidance built around your goals, your lifestyle and what your body can do right now. Not a template with your name on it.",
  },
  {
    title: "Accountability",
    body: "Weekly check-ins, progress tracking and form feedback. Someone notices when you're on track, and when you're not.",
  },
  {
    title: "Sustainability",
    body: "Practical changes you can keep making for years. No extreme diets, no punishing routines you'll abandon by March.",
  },
];

export default function Home() {
  const { items: quotes, placeholder } = getTestimonials();
  const [featured, ...rest] = quotes;

  const sameAs = social.map((s) => s.href).filter(Boolean);
  const org = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/logo-light.png`,
    image: `${site.url}/og.png`,
    description: site.description,
    founder: { "@type": "Person", name: founder.name, jobTitle: founder.role },
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <>
      <JsonLd data={org} />

      {/* HERO */}
      <section className="relative isolate flex min-h-[640px] items-end overflow-hidden pt-[72px] lg:min-h-[min(100svh,980px)] lg:pt-20">
        <ImageSlot id="hero" priority position="60% 35%" className="absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />

        <div className="container-x grid w-full gap-10 pb-14 pt-24 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-9">
            <p className="eyebrow mb-7 flex items-center gap-3 text-bone/80">
              <span aria-hidden className="h-px w-8 bg-lime" />
              Personalised fitness coaching for men
            </p>
            <h1 className="display-xl max-w-[12ch]">
              Stronger body. Better habits. <span className="text-lime">Lasting results.</span>
            </h1>
            <p className="lede mt-8 max-w-xl text-bone/80">
              Personalised fitness coaching for busy men who want to take control of their health, build consistency and
              achieve results that last.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href={primaryCta.href}>Book your free consultation</Button>
              <Button href="/coaching/" variant="secondary" icon={false}>
                Explore our coaching
              </Button>
            </div>
          </div>
          <aside className="hidden self-end border-l border-line-2 pl-6 lg:col-span-3 lg:block">
            <p className="font-display text-sm font-semibold">Coached by {founder.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-mute">
              Physiotherapist, exercise scientist and strength and conditioning coach.
            </p>
          </aside>
        </div>
      </section>

      <TrustStrip />

      {/* THE PROBLEM */}
      <section aria-labelledby="problem-title" className="py-24 lg:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-5">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="text-lime">01</span>
              <span aria-hidden className="h-px w-8 bg-line-2" />
              Sound familiar?
            </p>
            <h2 id="problem-title" className="display-lg">
              It&rsquo;s not that you don&rsquo;t care. It&rsquo;s that life keeps getting in the way.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-line">
              {struggles.map((s) => (
                <li key={s.lead} className="reveal border-b border-line py-6 text-xl leading-snug tracking-[-0.01em] sm:text-2xl">
                  <span className="font-display font-semibold">{s.lead}</span>{" "}
                  <span className="text-mute">{s.rest}</span>
                </li>
              ))}
            </ul>
            <p className="reveal mt-10 max-w-lg text-lg leading-relaxed">
              None of that is a willpower problem. It&rsquo;s what happens without a plan built for your life, and someone
              in your corner keeping it on track.
            </p>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section aria-labelledby="approach-title" className="border-t border-line bg-ink-2 py-24 lg:py-36">
        <div className="container-x">
          <SectionHeading
            index="02"
            eyebrow="The Men in Motion approach"
            title={<span id="approach-title">Three principles behind every programme.</span>}
            className="reveal"
          />
          <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
            <ImageSlot
              id="approach"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="reveal aspect-[4/5] max-h-[560px] lg:sticky lg:top-28 lg:col-span-5 lg:max-h-none lg:self-start"
            />
            <ol className="lg:col-span-6 lg:col-start-7">
              {principles.map((p, i) => (
                <li
                  key={p.title}
                  className="reveal grid grid-cols-[auto_1fr] gap-x-6 border-t border-line py-10 first:border-t-0 first:pt-0 sm:gap-x-10 lg:py-14"
                >
                  <span
                    aria-hidden
                    className="font-display text-5xl font-bold leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_var(--color-lime)] sm:text-7xl"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="display-md">{p.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-mute">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* MEET YOUR COACH */}
      <section aria-labelledby="coach-title" className="py-24 lg:py-36">
        <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="reveal relative lg:col-span-5">
            <ImageSlot id="founder" sizes="(min-width: 1024px) 40vw, 100vw" position="50% 20%" className="aspect-[4/5]" />
            <div className="absolute -bottom-px left-0 bg-ink py-4 pr-6">
              <p className="font-display text-lg font-semibold">{founder.name}</p>
              <p className="text-sm text-mute">{founder.role}</p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading
              index="03"
              eyebrow="Meet your coach"
              title={<span id="coach-title">Expert guidance. Personal approach.</span>}
              className="reveal"
            />
            <div className="reveal mt-8 space-y-5 text-lg leading-relaxed text-mute">
              <p>
                Men in Motion is Dawit Solomon&rsquo;s coaching practice for busy men. It offers the kind of coaching
                usually reserved for athletes: individual, evidence-based and properly supervised.
              </p>
              <p>
                His background spans exercise science, physiotherapy and strength and conditioning. That means your
                programme is designed by someone who understands how bodies adapt to training, with clinical training in
                injury and rehabilitation behind it.
              </p>
            </div>
            <dl className="reveal mt-10 grid grid-cols-1 border-t border-line sm:grid-cols-2">
              {founder.qualifications.map((q, i) => (
                <div
                  key={q.title}
                  className={[
                    "border-b border-line py-5",
                    i % 2 === 1 ? "sm:border-l sm:pl-6" : "sm:pr-6",
                  ].join(" ")}
                >
                  <dt className="font-display font-semibold leading-snug">{q.title}</dt>
                  <dd className="mt-1 text-sm text-mute">{q.detail}</dd>
                </div>
              ))}
            </dl>
            <Button href="/about/" variant="secondary" className="reveal mt-10">
              Meet Dawit
            </Button>
          </div>
        </div>
      </section>

      {/* CLIENT RESULTS: renders only with real testimonials (or labelled placeholders in preview) */}
      {featured && (
        <section aria-labelledby="results-title" className="border-t border-line bg-ink-2 py-24 lg:py-36">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeading
                index="04"
                eyebrow="Client results"
                title={<span id="results-title">In their own words.</span>}
                className="reveal"
              />
              <Button href="/client-results/" variant="text" className="reveal self-start lg:self-auto">
                Read more client stories
              </Button>
            </div>
            <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-10">
              <div className="reveal lg:col-span-7">
                <FeaturedTestimonial t={featured} placeholder={placeholder} />
              </div>
              {rest.length > 0 && (
                <div className="grid gap-10 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
                  {rest.slice(0, 2).map((t, i) => (
                    <div key={i} className="reveal">
                      <TestimonialCard t={t} placeholder={placeholder} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section aria-labelledby="process-title" className="border-t border-line py-24 lg:py-36">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              index={featured ? "05" : "04"}
              eyebrow="How it works"
              title={<span id="process-title">From first conversation to lasting progress.</span>}
              lede="Six clear steps. It starts with a free, no-obligation chat about where you are and where you want to be."
              className="reveal"
            />
            <Button href="/our-process/" variant="secondary" className="reveal shrink-0 self-start lg:self-auto">
              See how it works
            </Button>
          </div>
          <div className="mt-16 lg:mt-24">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
