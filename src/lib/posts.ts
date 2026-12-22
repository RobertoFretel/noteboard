import { Glob } from "bun";
import { basename, join } from "path";
import { parseFrontmatter } from "./frontmatter";

export interface PageLink {
  slug: string;
  title: string;
  url: string;
}

export interface Post extends PageLink {
  markdown: string;
  date?: string;
}

export function toSlug(input: string): string {
  return input
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const dateFormatter = new Intl.DateTimeFormat("it-IT", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatDate(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return dateFormatter.format(parsed);
}

export async function loadPosts(contentDir: string): Promise<Post[]> {
  const glob = new Glob("*.md");
  const posts: Post[] = [];
  const usedSlugs = new Set<string>();

  for await (const file of glob.scan({ cwd: contentDir })) {
    const fullPath = join(contentDir, file);
    const raw = await Bun.file(fullPath).text();
    const { meta, body } = parseFrontmatter(raw);

    if (meta.draft != null && meta.draft.toLowerCase() === "true") continue;

    const rawName = basename(file, ".md");
    const baseSlug = toSlug(meta.slug ?? rawName) || "post";
    let slug = baseSlug;
    let counter = 2;
    while (usedSlugs.has(slug)) {
      slug = `${baseSlug}-${counter++}`;
    }
    usedSlugs.add(slug);

    posts.push({
      slug,
      title: meta.title ?? rawName,
      url: `/${slug}/`,
      markdown: body,
      date: meta.date,
    });
  }

  posts.sort((a, b) => {
    if (a.date != null && b.date != null) return b.date.localeCompare(a.date);
    if (a.date != null && b.date == null) return -1;
    if (a.date == null && b.date != null) return 1;
    return a.title.localeCompare(b.title, "it");
  });

  return posts;
}

export function toPageLinks(posts: Post[]): PageLink[] {
  return posts.map(({ slug, title, url }) => ({ slug, title, url }));
}