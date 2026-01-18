import { groq } from "next-sanity";
import { metaQuery } from "./shared/meta";
import { blocksQuery } from "./shared/blocks";

export const PAGE_QUERY = groq`
  *[_type == "page" && slug.current == $slug][0]{
    ${blocksQuery},
    ${metaQuery},
  }
`;

export const PAGES_SLUGS_QUERY = groq`*[_type == "page" && defined(slug)]{slug}`;
