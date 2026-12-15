import Link from "next/link";
import { contact, nav, primaryCta, site, social } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  const socials = social.filter((s) => s.href);
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        <div className="md:col-span-5">
          <Logo className="h-7 w-auto" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-mute">{site.shortDescription}</p>
          <Link
            href={primaryCta.href}
            className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-lime underline decoration-lime/40 underline-offset-[6px] hover:decoration-lime"
          >
            {primaryCta.label}
          </Link>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="eyebrow mb-5">Explore</h2>
          <ul className="space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-bone/90 hover:text-lime">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={primaryCta.href} className="text-bone/90 hover:text-lime">
                Book a consultation
              </Link>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="eyebrow mb-5">Contact</h2>
          <ul className="space-y-3 text-bone/90">
            {contact.phone && contact.phoneHref && (
              <li>
                <a href={contact.phoneHref} className="hover:text-lime">
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.email && (
              <li>
                <a href={`mailto:${contact.email}`} className="hover:text-lime">
                  {contact.email}
                </a>
              </li>
            )}
            {contact.location && <li className="text-mute">{contact.location}</li>}
            <li className="text-mute">Virtual and in-person coaching</li>
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href!} target="_blank" rel="noopener noreferrer" className="text-sm text-mute hover:text-lime">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-mute-2 sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Personalised fitness coaching by Dawit Solomon.</p>
        </div>
      </div>
    </footer>
  );
}
