import Blocks from "@/components/blocks";
import { fetchSanityPostIndex } from "@/sanity/lib/fetch";
import { generatePageMetadata } from "@/sanity/lib/metadata";
import { notFound } from "next/navigation";
import SectionHeader from "@/components/blocks/section-header";

export async function generateMetadata() {
  const page = await fetchSanityPostIndex();

  return generatePageMetadata({ page, slug: "blog", type: "post-index" });
}

export default async function PostIndexPage() {
  const page = await fetchSanityPostIndex();

  if (!page) {
    return notFound();
  }

  return (
    <>
      {page?.sectionHeader && (
        <SectionHeader {...page?.sectionHeader} _key="section-header" />
      )}
    </>
  );
}
