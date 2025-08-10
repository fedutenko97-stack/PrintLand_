/** Content contracts (sync with CMS when ready) */
export type Locale = "uk" | "en";

export interface Seo {
  title: string;
  description: string;
  image?: string;
}

export interface BlogPost {
  _id: string;
  slug: string;
  locale: Locale;
  title: string;
  excerpt: string;
  body: string;
  cover?: string;
  seo?: Seo;
  publishedAt: string;
}

export interface Product {
  _id: string;
  slug: string;
  locale: Locale;
  name: string;
  description: string;
  images: string[];
  priceFrom: number;
  seo?: Seo;
}
