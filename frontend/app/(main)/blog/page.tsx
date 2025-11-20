import { fetchSanityPostIndex } from "@/sanity/lib/fetch";
import { generatePageMetadata } from "@/sanity/lib/metadata";
import { notFound } from "next/navigation";
import { fetchSanityPosts, fetchSanityPostsCount } from "@/sanity/lib/fetch";
import SectionHeader from "@/components/blocks/section-header";
import AllPosts4 from "@/components/blocks/blog/blog4/all-posts";
import AllPosts7 from "@/components/blocks/blog/blog7/all-posts";
import AllPosts13 from "@/components/blocks/blog/blog13/all-posts";
import AllPosts14 from "@/components/blocks/blog/blog14/all-posts";
import AllPosts16 from "@/components/blocks/blog/blog16/all-posts";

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

  const currentPage = pageParams ? parseInt((await pageParams).page || "1") : 1;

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
    if (pageNum > 1) params.set("page", pageNum.toString());
    return `/blog${params.toString() ? `?${params.toString()}` : ""}`;
  };

  return (
    <>
      {page?.sectionHeader && (
        <SectionHeader {...page?.sectionHeader} _key="section-header" />
      )}
      {page?.layoutVariant === "blog-4" && (
        <AllPosts4
          posts={posts}
          currentPage={currentPage}
          totalPages={totalPages}
          createPageUrl={createPageUrl}
        />
      )}
      {page?.layoutVariant === "blog-7" && (
        <AllPosts7
          posts={posts}
          currentPage={currentPage}
          totalPages={totalPages}
          createPageUrl={createPageUrl}
        />
      )}
      {page?.layoutVariant === "blog-13" && (
        <AllPosts13
          posts={posts}
          currentPage={currentPage}
          totalPages={totalPages}
          createPageUrl={createPageUrl}
        />
      )}
      {page?.layoutVariant === "blog-14" && (
        <AllPosts14
          posts={posts}
          currentPage={currentPage}
          totalPages={totalPages}
          createPageUrl={createPageUrl}
        />
      )}
      {page?.layoutVariant === "blog-16" && (
        <AllPosts16
          posts={posts}
          currentPage={currentPage}
          totalPages={totalPages}
          createPageUrl={createPageUrl}
        />
      )}
    </>
  );
}
