export const base = import.meta.env.BASE_URL;
export const routes = {
  pt: { home: "", writing: "textos/", about: "sobre/" },
  en: { home: "en/", writing: "en/writing/", about: "en/about/" },
};
export const posts = Object.entries(
  import.meta.glob("./posts/*/*.md", { eager: true }),
)
  .map(([path, module]) => {
    const [, , lang, file] = path.split("/");
    const slug = file.slice(0, -3);
    const { title, date, archiveOrder, tags = [] } = module.frontmatter;
    const published = date == null ? undefined : new Date(date);
    if (
      !routes[lang] ||
      !title ||
      (!published && archiveOrder == null) ||
      (archiveOrder != null && !Number.isInteger(archiveOrder)) ||
      (published && isNaN(+published)) ||
      !Array.isArray(tags) ||
      !/^[a-z0-9-]+$/.test(slug)
    )
      throw Error(path);
    return {
      lang,
      slug,
      title,
      tags,
      published,
      archiveOrder,
      day: published?.toISOString().slice(0, 10),
      route: routes[lang].writing + slug + "/",
      Content: module.Content,
    };
  })
  // Keep the original LinkedIn sequence after new, dated posts.
  .sort((a, b) => {
    if (a.archiveOrder == null && b.archiveOrder == null)
      return b.published - a.published;
    return (a.archiveOrder ?? 0) - (b.archiveOrder ?? 0);
  });
export function archive(lang) {
  return posts.filter(
    (p) =>
      p.lang === lang ||
      !posts.some((other) => other.lang === lang && other.slug === p.slug),
  );
}
