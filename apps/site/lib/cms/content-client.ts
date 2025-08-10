import type { Locale, BlogPost, Product } from "@printland/contracts";
import * as local from "./local-db";

const USE_LOCAL = process.env.CMS_USE_LOCAL !== "false";

export class ContentClient {
  static async getPageBySlug<T = any>(slug: string, locale: Locale) {
    if (USE_LOCAL) return local.getPageBySlug<T>(slug, locale);
    // TODO: implement remote CMS (Sanity/Strapi) fetch here
    return null;
  }
  static async getPosts(pagination: { page?: number; pageSize?: number }, locale: Locale) {
    if (USE_LOCAL) return local.getPosts(pagination, locale);
    return [];
  }
  static async getPostBySlug(slug: string, locale: Locale): Promise<BlogPost | null> {
    if (USE_LOCAL) return local.getPostBySlug(slug, locale);
    return null;
  }
  static async getProductBySlug(slug: string, locale: Locale): Promise<Product | null> {
    if (USE_LOCAL) return local.getProductBySlug(slug, locale);
    return null;
  }
}
