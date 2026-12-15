const items = [
  { title: "Master of Physiotherapy", body: "Coaching informed by clinical training" },
  { title: "Strength and conditioning", body: "Level 1 coach for high-level athletes" },
  { title: "Built for you", body: "Personalised training and nutrition, never a template" },
  { title: "Weekly check-ins", body: "Progress tracked, programme adjusted" },
];

export function TrustStrip() {
  return (
    <section aria-label="Why clients trust Men in Motion" className="border-y border-line bg-ink">
      <ul className="container-x grid grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <li
            key={it.title}
            className={[
              "py-7 pr-4 lg:py-9 lg:pl-8 lg:pr-6",
              i % 2 === 1 ? "border-l border-line pl-5" : "",
              i >= 2 ? "border-t border-line lg:border-t-0" : "",
              i > 0 ? "lg:border-l lg:border-line" : "lg:pl-0",
            ].join(" ")}
          >
            <p className="flex items-center gap-2.5 font-display text-[0.95rem] font-semibold sm:text-base">
              <span aria-hidden className="size-1.5 shrink-0 bg-lime" />
              {it.title}
            </p>
            <p className="mt-2 text-sm leading-snug text-mute">{it.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
