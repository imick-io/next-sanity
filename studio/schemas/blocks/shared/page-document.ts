import { defineField, defineType } from "sanity";
import { Files, LucideIcon } from "lucide-react";
import { orderRankField } from "@sanity/orderable-document-list";
import meta from "./meta";

type Props = {
    name: string;
    title?: string;
    icon?: LucideIcon;
    extraFields?: ReturnType<typeof defineField>[];
};

export default function definePageDocument({
    name,
    title,
    icon,
    extraFields,
}: Props) {
    const baseFields = [
        defineField({ name: "title", type: "string", group: "content" }),
        defineField({
            name: "slug",
            title: "Slug",
            type: "slug",
            group: "settings",
            options: {
                source: "title",
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: "blocks",
            type: "array",
            group: "content",
            of: [
                { type: "section-header" },

                { type: "blog-1" },
                { type: "compare-1" },
                { type: "faq-1" },
                { type: "feature-1" },
                { type: "gallery-1" },
                { type: "hero-1" },
                { type: "logos-1" },
                { type: "pricing-1" },
                { type: "team-1" },
                { type: "timeline-1" },
            ],
            options: {
                insertMenu: {
                    groups: [
                        {
                            name: "section-header",
                            of: ["section-header"],
                        },
                        {
                            name: "blog",
                            of: ["blog-1"],
                        },
                        {
                            name: "compare",
                            of: [
                                "compare-1",
                            ],
                        },
                        {
                            name: "faq",
                            of: ["faq-1"],
                        },
                        {
                            name: "feature",
                            of: [
                                "feature-1",
                            ],
                        },
                        {
                            name: "gallery",
                            of: [
                                "gallery-1",
                            ],
                        },
                        {
                            name: "hero",
                            of: [
                                "hero-1",
                            ],
                        },
                        {
                            name: "logos",
                            of: ["logos-1"],
                        },
                        {
                            name: "pricing",
                            of: [
                                "pricing-1",
                            ],
                        },
                        {
                            name: "team",
                            of: [
                                "team-1",
                            ],
                        },
                        {
                            name: "timeline",
                            of: ["timeline-1"],
                        },
                    ],
                    views: [
                        {
                            name: "grid",
                            previewImageUrl: (block) => `/static/images/preview/${block}.jpg`,
                        },
                        { name: "list" },
                    ],
                },
            },
        }),
        meta,
        orderRankField({ type: "page" }),
    ];

    const fields = extraFields?.length
        ? [...baseFields, ...extraFields]
        : baseFields;

    return defineType({
        name,
        type: "document",
        title: title || "Page",
        icon: icon || Files,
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
        fields,
    });
}
