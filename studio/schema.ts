import { type SchemaTypeDefinition } from "sanity";
// documents
import page from "./schemas/documents/page";
import post from "./schemas/documents/post";
import postIndex from "./schemas/documents/post-index";
import author from "./schemas/documents/author";
import category from "./schemas/documents/category";
import faq from "./schemas/documents/faq";
import testimonial from "./schemas/documents/testimonial";
import header from "./schemas/documents/header";
import footer from "./schemas/documents/footer";
import settings from "./schemas/documents/settings";
import contact from "./schemas/documents/contact";
import team from "./schemas/documents/team";
import banner from "./schemas/documents/banner";

// Schema UI shared objects
import blockContent from "./schemas/blocks/shared/block-content";
import link from "./schemas/blocks/shared/link";
import linkIcon from "./schemas/blocks/shared/link-icon";
import linkGroup from "./schemas/blocks/shared/link-group";
import { buttonVariant } from "./schemas/blocks/shared/button-variant";
import sectionPadding from "./schemas/blocks/shared/section-padding";
import redirect from "./schemas/blocks/shared/redirect";
import rewrite from "./schemas/blocks/shared/rewrite";
// Schema UI objects
import sectionHeader from "./schemas/blocks/section-header";
import hero1 from "./schemas/blocks/hero/hero1";
import faq1 from "./schemas/blocks/faq/faq1";
import logos1 from "./schemas/blocks/logos/logos1";
// Feature 1
import feature1 from "./schemas/blocks/feature/feature1";
import featureContent from "./schemas/blocks/feature/feature1/feature-content";
import featureImage from "./schemas/blocks/feature/feature1/feature-image";
// Featured Blog Posts
import blog1 from "./schemas/blocks/blog/blog1";
// Pricing
import pricing1 from "./schemas/blocks/pricing/pricing1";
// Team
import team1 from "./schemas/blocks/team/team1";
// Compare
import compare1 from "./schemas/blocks/compare/compare1";
// Gallery
import gallery1 from "./schemas/blocks/gallery/gallery1";
// Timeline
import timeline1 from "./schemas/blocks/timelines/timeline1";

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
