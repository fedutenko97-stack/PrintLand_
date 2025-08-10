import { defineType, defineField } from "sanity";
export default defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "locale", type: "string", options: { list: ["uk","en"] } }),
    defineField({ name: "title", type: "string" }),
    defineField({ name: "excerpt", type: "text" }),
    defineField({ name: "body", type: "text" }),
    defineField({ name: "cover", type: "url" }),
    defineField({ name: "seo", type: "object", fields: [
      { name: "title", type: "string" }, { name: "description", type: "text" }, { name: "image", type: "url" }
    ]}),
    defineField({ name: "publishedAt", type: "datetime" }),
  ]
});
