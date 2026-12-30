import { SITE_URL } from "../libs/site.js";

export const dynamic = "force-static";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
