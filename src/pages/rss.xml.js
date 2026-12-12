import rss from "@astrojs/rss";
import { posts, base } from "../library";
export function GET({ site }) {
  return rss({
    site: new URL(base, site),
    title: "Marcos Nolasco",
    description: "Textos · Writing",
    items: posts.map((p) => ({
      title: p.title,
      pubDate: p.published,
      link: base + p.route,
      categories: p.tags,
    })),
  });
}
