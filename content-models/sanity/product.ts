import { defineType, defineField } from "sanity";
export default defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "name" } }),
    defineField({ name: "locale", type: "string", options: { list: ["uk","en"] } }),
    defineField({ name: "name", type: "string" }),
    defineField({ name: "description", type: "text" }),
    defineField({ name: "images", type: "array", of: [{ type: "image" }] }),
    defineField({ name: "priceFrom", type: "number" }),
    defineField({ name: "seo", type: "object", fields: [
      { name: "title", type: "string" }, { name: "description", type: "text" }, { name: "image", type: "url" }
    ]}),
  ]
});
