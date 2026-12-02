import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/profile";

// Required for `output: "export"`: prerender this route at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
