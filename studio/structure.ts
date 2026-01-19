import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import {
  Files,
  Info,
  ListCollapse,
  Menu,
  PhoneCall,
  Quote,
  Settings,
  User,
  Users,
} from "lucide-react";
import type {
  StructureBuilder,
  StructureResolverContext,
} from "sanity/structure";
import { defaultDocumentNode } from "./defaultDocumentNode";

export const structure = (
  S: StructureBuilder,
  context: StructureResolverContext
) =>
  S.list()
    .title("Content")
    .items([
      orderableDocumentListDeskItem({
        type: "page",
        title: "Pages",
        icon: Files,
        S,
        context,
      }),
      S.listItem()
        .title("Contact")
        .icon(PhoneCall)
        .child(
          (
            defaultDocumentNode(S, { ...context, schemaType: "contact" }) ||
            S.document()
          )
            .id("contact")
            .schemaType("contact")
            .documentId("contact")
        ),
      S.listItem()
        .title("Blog")
        .icon(Files)
        .child(
          S.list()
            .title("Blog")
            .items([
              S.listItem()
                .title("Blog Landing")
                .icon(Files)
                .child(
                  (
                    defaultDocumentNode(S, {
                      ...context,
                      schemaType: "post-index",
                    }) || S.document()
                  )
                    .id("post-index")
                    .schemaType("post-index")
                    .documentId("post-index")
                ),
              S.divider(),
              S.listItem()
                .title("Blog Posts")
                .schemaType("post")
                .child(
                  S.documentTypeList("post")
                    .title("Blog Posts")
                    .defaultOrdering([
                      { field: "_createdAt", direction: "desc" },
                    ])
                ),
            ])
        ),
      S.divider({ id: "references", title: "References", type: "divider" }),
      S.listItem()
        .title("Categories")
        .schemaType("category")
        .child(
          S.documentTypeList("category")
            .title("Category")
            .defaultOrdering([{ field: "title", direction: "asc" }])
        ),
      orderableDocumentListDeskItem({
        type: "author",
        title: "Authors",
        icon: User,
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "faq",
        title: "FAQs",
        icon: ListCollapse,
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "testimonial",
        title: "Testimonials",
        icon: Quote,
        S,
        context,
      }),
      orderableDocumentListDeskItem({
        type: "team",
        title: "Team",
        icon: Users,
        S,
        context,
      }),
      S.divider({ id: "global", title: "Global", type: "divider" }),
      S.listItem()
        .title("Banner")
        .icon(Info)
        .child(
          S.editor().id("banner").schemaType("banner").documentId("banner")
        ),
      S.listItem()
        .title("Header")
        .icon(Menu)
        .child(
          S.editor().id("header").schemaType("header").documentId("header")
        ),
      S.listItem()
        .title("Footer")
        .icon(Menu)
        .child(
          S.editor().id("footer").schemaType("footer").documentId("footer")
        ),
      S.listItem()
        .title("Settings")
        .icon(Settings)
        .child(
          S.editor()
            .id("settings")
            .schemaType("settings")
            .documentId("settings")
        ),
    ]);
