import type { Metadata } from "next";
import { site } from "@/content/site";

/** Per-page metadata with canonical URL and a complete Open Graph block (Next replaces, not merges, openGraph). */
export function pageMeta({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      title: title ? `${title} | ${site.name}` : "Men in Motion | Personalised Fitness Coaching for Busy Men",
      description,
      url: path,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Men in Motion: personalised fitness coaching" }],
    },
  };
}
