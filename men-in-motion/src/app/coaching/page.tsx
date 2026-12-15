import { Button } from "@/components/Button";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { FeatureRow } from "@/components/FeatureRow";
import { ImageSlot } from "@/components/ImageSlot";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { faqs, primaryCta, tools } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Personalised Fitness Coaching",
  description:
    "One-to-one fitness coaching for busy men: personalised training programmes, nutrition guidance, weekly check-ins and form feedback, virtually or in person.",
  path: "/coaching/",
});

const features = [
  {
    title: "Training programmes built for you",
    value: (
      <>
        <p>
          Your programme starts from your assessment, not a library of templates. It accounts for your goals, your
          training history, the time you really have and anything your body needs to work around.
        </p>
        <p>As you get fitter, it changes with you, so you keep progressing instead of repeating the same plan.</p>
      </>
    ),
    includes: ["Initial fitness appraisal", "Body measurements", "Personalised programme", "Ongoing programme updates"],
  },
  {
    title: "Nutrition guidance you can live with",
    value: (
      <>
        <p>
          Most nutrition advice fails because it ignores how you actually eat. We start with what you&rsquo;re eating now,
          tracked in Cronometer, and make changes from there.
        </p>
        <p>No banned foods or crash diets: just clear, practical adjustments, with supplement guidance where it helps.</p>
      </>
    ),
    includes: ["Dietary monitoring", "Practical nutrition guidance", "Supplement guidance", "Adjustments based on real data"],
  },
  {
    title: "Accountability that keeps you going",
    value: (
      <>
        <p>
          Motivation fades. Structure doesn&rsquo;t. Weekly check-ins keep your progress visible and give you a reason to
          show up on the weeks you&rsquo;d rather not.
        </p>
        <p>When something isn&rsquo;t working, it gets picked up and fixed early, rather than after three lost months.</p>
      </>
    ),
    includes: ["Weekly progress check-ins", "Progress tracking", "Coaching support", "Programme adjustments"],
  },
  {
    title: "Know every exercise is done right",
    value: (
      <>
        <p>
          Every exercise in your programme comes with a demonstration video, so you know what good technique looks like
          before you pick up a weight.
        </p>
        <p>Your coach reviews your form and gives feedback, so you train safely and get more from every session.</p>
      </>
    ),
    includes: ["Exercise demonstration videos", "Exercise form feedback", "Clear session instructions", "Coaching resources"],
  },
  {
    title: "Virtual, in person, or both",
    value: (
      <>
        <p>
          Coaching works around your schedule. Train on your own with your programme in your pocket and weekly virtual
          check-ins, or work with Dawit face to face in personal training sessions.
        </p>
        <p>We&rsquo;ll recommend the right format during your consultation.</p>
      </>
    ),
    includes: ["Virtual coaching", "In-person personal training", "Coaching support", "Format chosen around you"],
  },
];

export default function CoachingPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <JsonLd data={faqLd} />
      <PageHero
        eyebrow="Coaching"
        title="Coaching built around you, not a template."
        lede="Men in Motion isn't a workout subscription. It's one-to-one coaching: a programme designed for your body and your week, nutrition guidance based on how you really eat, and a coach who checks in every week."
        image="coaching"
      >
        <Button href={primaryCta.href}>{primaryCta.label}</Button>
      </PageHero>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="py-24 lg:py-32">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">Our philosophy</p>
          <div className="lg:col-span-8">
            <h2 id="philosophy-title" className="reveal display-md text-bone">
              Lasting results come from training you can keep doing, guided by someone who knows the science and knows{" "}
              <span className="text-lime">you</span>.
            </h2>
            <p className="reveal lede mt-8 max-w-2xl">
              Every part of coaching is evidence-based and personalised. You won&rsquo;t be handed an extreme plan that
              works for six weeks. You&rsquo;ll build habits that still work in six years.
            </p>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section aria-labelledby="included-title" className="pb-12 lg:pb-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="What coaching includes"
            title={<span id="included-title">Everything you need. Nothing you don&rsquo;t.</span>}
            className="reveal mb-6 lg:mb-10"
          />
          {features.map((f, i) => (
            <FeatureRow key={f.title} index={String(i + 1).padStart(2, "0")} {...f} />
          ))}
        </div>
      </section>

      {/* Tools */}
      <section aria-labelledby="tools-title" className="border-t border-line bg-ink-2 py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Your coaching tools"
            title={<span id="tools-title">Your programme and nutrition, in your pocket.</span>}
            lede="Two dedicated apps keep everything in one place, so your coach sees the same information you do."
            className="reveal"
          />
          <div className="mt-16 grid gap-px border border-line bg-line md:grid-cols-2">
            {tools.map((t) => (
              <div key={t.name} className="reveal bg-ink-2 p-8 sm:p-12">
                <p className="eyebrow">{t.role}</p>
                <h3 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">{t.name}</h3>
                <p className="mt-6 max-w-md leading-relaxed text-mute">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="container-x py-24 lg:py-32">
        <ImageSlot id="founderAction" sizes="100vw" className="aspect-[16/9] lg:aspect-[21/9]" />
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="pb-24 lg:pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" size="md" title={<span id="faq-title">Before you book.</span>} />
            <p className="mt-6 text-mute">Anything else? Ask during your free consultation.</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <CtaBand title="See what coaching could look like for you." />
    </>
  );
}
