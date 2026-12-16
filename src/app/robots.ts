import type { MetadataRoute } from "next";

// Remove the site-wide disallow when the site launches.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
