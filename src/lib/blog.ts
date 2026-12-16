export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  content: string;
}

interface Frontmatter {
  title?: string;
  date?: string;
  tags?: string;
  excerpt?: string;
  slug?: string;
}

const FRONTMATTER_PATTERN = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;

function parseFrontmatter(raw: string): { data: Frontmatter; content: string } {
  const match = raw.match(FRONTMATTER_PATTERN);
  if (!match) {
    return { data: {}, content: raw };
  }

  const [, frontmatterBlock, content] = match;
  const data: Frontmatter = {};

  for (const line of frontmatterBlock.split("\n")) {
    const colonIndex = line.indexOf(":");
    if (colonIndex === -1) continue;

    const key = line.slice(0, colonIndex).trim();
    let value = line.slice(colonIndex + 1).trim();

    // Strip surrounding quotes, e.g. title: "My Post"
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    (data as Record<string, string>)[key] = value;
  }

  return { data, content: content.trim() };
}

function parseTags(raw?: string): string[] {
  if (!raw) return [];
  // Supports: tags: [linux, devops] or tags: linux, devops
  const cleaned = raw.replace(/^\[/, "").replace(/\]$/, "");
  return cleaned
    .split(",")
    .map((tag) => tag.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function slugFromPath(path: string): string {
  const fileName = path.split("/").pop() ?? path;
  return fileName.replace(/\.md$/, "");
}

const postModules = import.meta.glob("/src/content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const posts: BlogPost[] = Object.entries(postModules).map(([path, raw]) => {
  const { data, content } = parseFrontmatter(raw);
  return {
    slug: data.slug || slugFromPath(path),
    title: data.title || slugFromPath(path),
    date: data.date || "",
    tags: parseTags(data.tags),
    excerpt: data.excerpt || "",
    content,
  };
});

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}
