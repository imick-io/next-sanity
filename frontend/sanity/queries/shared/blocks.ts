import { groq } from "next-sanity";

import { sectionHeaderQuery } from "../section-header";

import { hero1Query } from "../hero/hero1";
import { faq1Query } from "../faq/faq1";
import { logos1Query } from "../logos/logos1";
import { feature1Query } from "../feature/feature1";
import { blog1Query } from "../blog/blog1";
import { pricing1Query } from "../pricing/pricing1";
import { team1Query } from "../team/team1";
import { compare1Query } from "../compare/compare1";
import { gallery1Query } from "../gallery/gallery1";
import { timeline1Query } from "../timelines/timeline1";

export const blocksQuery = groq`
  blocks[]{
    ${sectionHeaderQuery},
    ${hero1Query},
    ${faq1Query},
    ${logos1Query},
    ${feature1Query},
    ${blog1Query},
    ${pricing1Query},
    ${team1Query},
    ${compare1Query},
    ${gallery1Query},
    ${timeline1Query},
  }
`;
