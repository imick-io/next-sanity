import type { SchemaTypeDefinition } from "sanity";
// Featured Blog Posts
import blog1 from "./schemas/blocks/blog/blog1";
// Compare
import compare1 from "./schemas/blocks/compare/compare1";
import faq1 from "./schemas/blocks/faq/faq1";
// Feature 1
import feature1 from "./schemas/blocks/feature/feature1";
import featureContent from "./schemas/blocks/feature/feature1/feature-content";
import featureImage from "./schemas/blocks/feature/feature1/feature-image";
// Gallery
import gallery1 from "./schemas/blocks/gallery/gallery1";
import hero1 from "./schemas/blocks/hero/hero1";
import logos1 from "./schemas/blocks/logos/logos1";
// Pricing
import pricing1 from "./schemas/blocks/pricing/pricing1";
// Schema UI objects
import sectionHeader from "./schemas/blocks/section-header";
// Schema UI shared objects
import blockContent from "./schemas/blocks/shared/block-content";
import { buttonVariant } from "./schemas/blocks/shared/button-variant";
import link from "./schemas/blocks/shared/link";
import linkGroup from "./schemas/blocks/shared/link-group";
import linkIcon from "./schemas/blocks/shared/link-icon";
import redirect from "./schemas/blocks/shared/redirect";
import rewrite from "./schemas/blocks/shared/rewrite";
import sectionPadding from "./schemas/blocks/shared/section-padding";
// Team
import team1 from "./schemas/blocks/team/team1";
// Timeline
import timeline1 from "./schemas/blocks/timelines/timeline1";
import author from "./schemas/documents/author";
import banner from "./schemas/documents/banner";
import category from "./schemas/documents/category";
import contact from "./schemas/documents/contact";
import faq from "./schemas/documents/faq";
import footer from "./schemas/documents/footer";
import header from "./schemas/documents/header";
// documents
import page from "./schemas/documents/page";
import post from "./schemas/documents/post";
import postIndex from "./schemas/documents/post-index";
import settings from "./schemas/documents/settings";
import team from "./schemas/documents/team";
import testimonial from "./schemas/documents/testimonial";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // documents
    page,
    post,
    postIndex,
    author,
    category,
    faq,
    testimonial,
    header,
    footer,
    settings,
    contact,
    team,
    banner,
    // shared objects
    blockContent,
    link,
    linkIcon,
    linkGroup,
    buttonVariant,
    sectionPadding,
    redirect,
    rewrite,
    // blocks
    sectionHeader,
    hero1,
    faq1,
    logos1,
    // Feature 1
    feature1,
    featureContent,
    featureImage,
    // Featured Blog Posts
    blog1,
    // Pricing
    pricing1,
    // Team
    team1,
    // Compare
    compare1,
    // Gallery
    gallery1,
    // Timeline
    timeline1,
  ],
};
