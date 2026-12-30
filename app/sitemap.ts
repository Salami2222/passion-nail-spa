import type { MetadataRoute } from "next"
import { SITE_URL } from "@/data/business"
import { PORTFOLIO } from "@/data/portfolio"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, images: PORTFOLIO.map((set) => `${SITE_URL}${set.image}-414.webp`) }]
}
