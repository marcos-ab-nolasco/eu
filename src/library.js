export const base = import.meta.env.BASE_URL;
export const routes = {
  pt: ["", "textos/", "sobre/"],
  en: ["en/", "en/writing/", "en/about/"],
};
export const posts = Object.entries(
  import.meta.glob("./posts/*/*.md", { eager: true }),
)
  .map(([path, module]) => {
    const [, , lang, file] = path.split("/");
    const slug = file.slice(0, -3);
    const { title, date, tags = [] } = module.frontmatter;
    const published = new Date(date);
    if (
      !routes[lang] ||
      !title ||
      !date ||
      isNaN(+published) ||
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
      day: published.toISOString().slice(0, 10),
      route: routes[lang][1] + slug + "/",
      Content: module.Content,
    };
  })
  .sort((a, b) => b.published - a.published);
export function archive(lang) {
  return posts.filter(
    (p) =>
      p.lang === lang ||
      !posts.some((other) => other.lang === lang && other.slug === p.slug),
  );
}
