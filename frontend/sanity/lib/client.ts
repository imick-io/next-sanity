import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId, useCdn } from "./env";

// Disable stega for specific field names that commonly need cleaning
const FIELDS_TO_DISABLE_STEGA = new Set([
  "buttonVariant",
  "element",
  "gridColumns",
  "iconVariant",
  "layoutVariant",
  "sectionWidth",
  "size",
  "stackAlign",
  "tag",
  "weight",
]);

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn,
  perspective: "published",
  stega: {
    studioUrl: process.env.NEXT_PUBLIC_STUDIO_URL,
    filter: (props) => {
      if (FIELDS_TO_DISABLE_STEGA.has(props.sourcePath.at(-1) as string)) {
        return false;
      }
      return props.filterDefault(props);
    },
  },
});
