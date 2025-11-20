import SectionContainer from "@/components/ui/section-container";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { POSTS_QUERYResult } from "@/sanity.types";
import Pagination from "@/components/pagination";

export default async function AllPosts7({
  posts,
  currentPage,
  totalPages,
  createPageUrl,
}: {
  posts: POSTS_QUERYResult;
  currentPage: number;
  totalPages: number;
  createPageUrl: (pageNum: number) => string;
}) {
  return (
    <SectionContainer
      padding={{
        _type: "section-padding",
        top: true,
        bottom: true,
      }}
    >
      {posts && posts?.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8 lg:grid-cols-3">
          {posts.map((post) => (
            <Card
              key={post._id}
              className="grid grid-rows-[auto_auto_1fr_auto] pt-0 overflow-hidden"
            >
              <div className="aspect-video w-full">
                {post.image && post.image.asset?._id && (
                  <Image
                    src={urlFor(post.image).url()}
                    alt={post.image.alt || ""}
                    placeholder={
                      post.image?.asset?.metadata?.lqip ? "blur" : undefined
                    }
                    blurDataURL={post.image?.asset?.metadata?.lqip || ""}
                    className="h-full w-full object-cover object-center"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    width={post.image.asset?.metadata?.dimensions?.width || 700}
                    height={
                      post.image.asset?.metadata?.dimensions?.height || 400
                    }
                    quality={100}
                  />
                )}
              </div>
              <CardHeader>
                <h3 className="text-lg font-semibold hover:underline md:text-xl">
                  <Link key={post._id} href={`/blog/${post.slug?.current}`}>
                    {post.title}
                  </Link>
                </h3>
              </CardHeader>
              {post.excerpt && (
                <CardContent>
                  <p className="text-muted-foreground">{post.excerpt}</p>
                </CardContent>
              )}
              <CardFooter>
                <Link
                  key={post._id}
                  href={`/blog/${post.slug?.current}`}
                  className="flex items-center text-foreground hover:underline"
                >
                  Read more
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        createPageUrl={createPageUrl}
        className="mt-8"
      />
    </SectionContainer>
  );
}
