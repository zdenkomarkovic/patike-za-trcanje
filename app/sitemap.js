import { client } from "@/sanity/lib/client";
import { SITE_CONFIG } from "./constants/site";

export const revalidate = 3600;

export default async function sitemap() {
  const items = await client.fetch(`
    *[_type in ["product", "category"] && defined(slug.current) && !(_id in path("drafts.**"))] {
      _type,
      _updatedAt,
      "slug": slug.current
    }
  `);

  const staticPages = ["", "/kontakt", "/vodic-za-trkace", "/politika-privatnosti"];

  return [
    ...staticPages.map((path) => ({ url: `${SITE_CONFIG.url}${path}` })),
    ...items.map((item) => ({
      url: `${SITE_CONFIG.url}/${item._type === "product" ? "proizvodi" : "kategorije"}/${encodeURIComponent(item.slug)}`,
      lastModified: item._updatedAt,
    })),
  ];
}
