import fs from "node:fs/promises";
import path from "node:path";
import { BlogPost, Product, Locale } from "@printland/contracts";

const base = path.join(process.cwd(), "apps/site/content");

export async function getPageBySlug<T = any>(slug: string, locale: Locale): Promise<T | null> {
  const p = path.join(base, locale, "pages", slug + ".json");
  try { return JSON.parse(await fs.readFile(p, "utf8")); } catch { return null; }
}
export async function getPostBySlug(slug: string, locale: Locale): Promise<BlogPost | null> {
  const p = path.join(base, locale, "posts", slug + ".json");
  try { return JSON.parse(await fs.readFile(p, "utf8")); } catch { return null; }
}
export async function getProductBySlug(slug: string, locale: Locale): Promise<Product | null> {
  const p = path.join(base, locale, "products", slug + ".json");
  try { return JSON.parse(await fs.readFile(p, "utf8")); } catch { return null; }
}
export async function getPosts(_: { page?: number; pageSize?: number }, locale: Locale) {
  const dir = path.join(base, locale, "posts");
  try {
    const files = await fs.readdir(dir);
    const posts = await Promise.all(files.map(f => fs.readFile(path.join(dir, f), "utf8").then(JSON.parse)));
    return posts.sort((a:any,b:any)=>+new Date(b.publishedAt)-+new Date(a.publishedAt));
  } catch { return []; }
}
