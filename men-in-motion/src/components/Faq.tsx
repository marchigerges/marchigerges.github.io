import { Plus } from "lucide-react";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 font-display text-lg font-semibold tracking-tight hover:text-lime [&::-webkit-details-marker]:hidden sm:text-xl">
            {f.q}
            <Plus aria-hidden className="mt-1 size-5 shrink-0 text-lime transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pb-7 leading-relaxed text-mute">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
