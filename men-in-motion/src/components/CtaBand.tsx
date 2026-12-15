import { primaryCta } from "@/content/site";
import { Button } from "./Button";

const nextSteps = [
  { title: "Choose a time", body: "Pick a slot or send your availability." },
  { title: "Have a conversation", body: "Talk through your goals, routine and history with Dawit." },
  { title: "Decide with clarity", body: "Get a recommended approach. No pressure to commit." },
];

export function CtaBand({
  title = "Your next chapter starts here.",
  body = "You don't need another quick fix. You need a plan that works around your life. Let's work out what that looks like for you.",
  label = "Book your free introductory consultation",
}: {
  title?: string;
  body?: string;
  label?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line bg-ink-2">
      <div className="container-x grid gap-14 py-24 lg:grid-cols-12 lg:gap-10 lg:py-32">
        <div className="reveal lg:col-span-7">
          <h2 id="cta-title" className="display-lg max-w-[14ch]">
            {title}
          </h2>
          <p className="lede mt-6 max-w-xl">{body}</p>
          <Button href={primaryCta.href} className="mt-10 w-full sm:w-auto">
            {label}
          </Button>
        </div>
        <div className="reveal lg:col-span-4 lg:col-start-9 lg:self-end">
          <p className="eyebrow mb-6">What happens next</p>
          <ol className="divide-y divide-line border-y border-line">
            {nextSteps.map((s, i) => (
              <li key={s.title} className="flex gap-5 py-5">
                <span className="font-display text-sm font-semibold text-lime">0{i + 1}</span>
                <div>
                  <p className="font-display font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm text-mute">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
