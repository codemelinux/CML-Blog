import { defineField, defineType } from "sanity";

export const authorType = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required()
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "text",
      rows: 4
    }),
    defineField({
      name: "avatar",
      title: "Avatar",
      type: "image",
      options: { hotspot: true }
    }),
    defineField({
      name: "github",
      title: "GitHub URL",
      type: "url"
    }),
    defineField({
      name: "linkedin",
      title: "LinkedIn URL",
      type: "url"
    }),
    defineField({
      name: "x",
      title: "X URL",
      type: "url"
    })
  ]
});
