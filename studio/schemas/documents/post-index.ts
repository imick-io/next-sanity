import { defineField, defineType } from "sanity";
import { FileText } from "lucide-react";
import meta from "../blocks/shared/meta";

export default defineType({
  name: "post-index",
  title: "Blog Landing",
  type: "document",
  icon: FileText,
  groups: [
    {
      name: "content",
      title: "Content",
    },
    {
      name: "seo",
      title: "SEO",
    },
    {
      name: "settings",
      title: "Settings",
    },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sectionHeader",
      title: "Section Header",
      type: "section-header",
      group: "content",
    }),
    defineField({
      name: "layoutVariant",
      title: "Posts Layout Variant",
      type: "string",
      group: "content",
      options: {
        list: ["blog-4", "blog-7", "blog-13", "blog-14", "blog-16"],
      },
      initialValue: "blog-4",
    }),
    meta,
  ],
});
