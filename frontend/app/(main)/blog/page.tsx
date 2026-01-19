import { notFound } from "next/navigation";
import AllPosts1 from "@/components/blocks/blog/blog1/all-posts";
import SectionHeader from "@/components/blocks/section-header";
import Pagination from "@/components/pagination";
import {
  fetchSanityPostIndex,
  fetchSanityPosts,
  fetchSanityPostsCount,
} from "@/sanity/lib/fetch";
import { generatePageMetadata } from "@/sanity/lib/metadata";

export async function generateMetadata() {
  const page = await fetchSanityPostIndex();

  return generatePageMetadata({ page, slug: "blog", type: "post-index" });
}

export default async function PostIndexPage(props: {
  searchParams: Promise<{
    page?: string;
  }>;
}) {
  const page = await fetchSanityPostIndex();
  const pageParams = Promise.resolve((await props.searchParams) || {});

  if (!page) {
    return notFound();
  }

  const POSTS_PER_PAGE = 6;

  const currentPage = pageParams
    ? Number.parseInt((await pageParams).page || "1", 10)
    : 1;

  const [posts, totalPosts] = await Promise.all([
    fetchSanityPosts({
      page: currentPage,
      limit: POSTS_PER_PAGE,
    }),
    fetchSanityPostsCount(),
  ]);

  const totalPages = Math.ceil(totalPosts / POSTS_PER_PAGE);

  const createPageUrl = (pageNum: number) => {
    const params = new URLSearchParams();
    if (pageNum > 1) {
      params.set("page", pageNum.toString());
    }
    return `/blog${params.toString() ? `?${params.toString()}` : ""}`;
  };

  return (
    <>
      {page?.sectionHeader && (
        <SectionHeader {...page?.sectionHeader} _key="section-header" />
      )}
      <AllPosts1 posts={posts} />
      <Pagination
        createPageUrl={createPageUrl}
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </>
  );
}
