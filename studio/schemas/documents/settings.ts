import { defineField, defineType } from "sanity";
import { Settings } from "lucide-react";

export default defineType({
  name: "settings",
  title: "Settings",
  type: "document",
  icon: Settings,
  groups: [
    {
      name: "general",
      title: "General",
    },
    {
      name: "redirects",
    },
    {
      name: "rewrites",
    },
  ],
  fields: [
    defineField({
      name: "logo",
      type: "image",
      options: { hotspot: true },
      group: "general",
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative text",
        }),
        defineField({
          name: "width",
          type: "number",
          title: "Width",
          description:
            "The width of the logo. Default is dimensions of the image.",
        }),
        defineField({
          name: "height",
          type: "number",
          title: "Height",
          description:
            "The height of the logo. Default is dimensions of the image.",
        }),
      ],
    }),
    defineField({
      name: "siteName",
      type: "string",
      group: "general",
      description: "The name of your site",
      validation: (Rule) => Rule.required().error("Site name is required"),
    }),
    defineField({
      name: "description",
      type: "string",
      group: "general",
      description: "The description of your site. Used in the footer.",
    }),
    defineField({
      name: "copyright",
      type: "block-content",
      group: "general",
      description: "The copyright text to display in the footer",
    }),
    defineField({
      name: "redirects",
      type: "array",
      group: "redirects",
      description:
        "Redirect from one URL to another by changing the URL in the users browser",
      of: [{ type: "redirect" }],
    }),
    defineField({
      name: "rewrites",
      type: "array",
      group: "rewrites",
      description:
        "Rewrites act as a URL proxy and mask the destination path, making it appear the user hasn't changed their location on the site. Suitable for file rewrites. For example, /some-file.pdf -> https://cdn.sanity.io/files/some-file.pdf",
      of: [{ type: "rewrite" }],
    }),
  ],
  preview: {
    select: {
      title: "siteName",
      media: "logo",
    },
    prepare({ title, media }) {
      return {
        title: title || "Site Settings",
        media,
      };
    },
  },
});
