import type { MetadataRoute } from "next";

const live = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

export default function robots(): MetadataRoute.Robots {
  return { rules: live ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" } };
}
