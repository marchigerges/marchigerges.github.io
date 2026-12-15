import { BookingPanel } from "@/components/BookingPanel";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book Your Free Consultation",
  description: "Book a free, no-obligation introductory consultation with Dawit Solomon to talk through your goals and coaching options.",
  path: "/book/",
});

const involves = [
  "A conversation about your goals, lifestyle and challenges",
  "Your training, diet and injury history",
  "A recommended coaching approach and honest answers on options and costs",
];

export default function BookPage() {
  return (
    <section className="pt-[72px] lg:pt-20">
      <div className="container-x grid gap-14 py-14 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-lime" />
            Free introductory consultation
          </p>
          <h1 className="display-lg">Let&rsquo;s talk about where you want to be.</h1>
          <p className="lede mt-6">Free, no obligation and no hard sell.</p>
          <h2 className="eyebrow mt-12 mb-4">What it involves</h2>
          <ul className="space-y-3 border-t border-line pt-5 text-mute">
            {involves.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-lime" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <BookingPanel />
        </div>
      </div>
    </section>
  );
}
