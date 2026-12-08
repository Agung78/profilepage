import { MetadataRoute } from "next";
import { SITE_URL, caseStudies } from "@/lib/content";
import { CONTENT_UPDATED } from "@/lib/site-meta";
export const dynamic = "force-static";


export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/work/${study.slug}`,
      lastModified: new Date(CONTENT_UPDATED),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    {
      url: SITE_URL,
      lastModified: new Date(CONTENT_UPDATED),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
