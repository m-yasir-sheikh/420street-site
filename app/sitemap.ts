import type { MetadataRoute } from "next";

import { PATHS, SITE_URL, localePath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    (["en", "th"] as const).map((lang) => ({
      url: `${SITE_URL}${localePath(path, lang)}`,
      alternates: {
        languages: {
          en: `${SITE_URL}${localePath(path, "en")}`,
          th: `${SITE_URL}${localePath(path, "th")}`,
          "x-default": `${SITE_URL}${localePath(path, "en")}`,
        },
      },
    }))
  );
}
