import type { MetadataRoute } from "next";
import { site } from "@/content/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/coaching/", "/our-process/", "/about/", "/client-results/", "/book/"].map((p) => ({ url: `${site.url}${p}` }));
}
