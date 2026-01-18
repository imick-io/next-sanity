import { PAGE_QUERYResult } from "@/sanity.types";
import SectionHeader from "@/components/blocks/section-header";
import Hero1 from "@/components/blocks/hero/hero1";
import Logos1 from "@/components/blocks/logo/logos1";
import FAQ1 from "@/components/blocks/faq/faq1";
import Feature1 from "@/components/blocks/feature/feature1";
import Blog1 from "@/components/blocks/blog/blog1";
import Pricing1 from "@/components/blocks/pricing/pricing1";
import Team1 from "@/components/blocks/team/team1";
import Compare1 from "@/components/blocks/compare/compare1";
import Gallery1 from "@/components/blocks/gallery/gallery1";
import Timeline1 from "@/components/blocks/timelines/timeline1";

type Block = NonNullable<NonNullable<PAGE_QUERYResult>["blocks"]>[number];

const componentMap: {
  [K in Block[["_type"]]]: React.ComponentType<Extract<Block, { _type: K }>>;
} = {
  "section-header": SectionHeader,
  "hero-1": Hero1,
  "faq-1": FAQ1,
  "logos-1": Logos1,
  "feature-1": Feature1,
  "blog-1": Blog1,
  "pricing-1": Pricing1,
  "team-1": Team1,
  "compare-1": Compare1,
  "gallery-1": Gallery1,
  "timeline-1": Timeline1,
};

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks?.map((block) => {
        const Component = componentMap[block._type];
        if (!Component) {
          // Fallback for development/debugging of new component types
          console.warn(
            `No component implemented for block type: ${block._type}`
          );
          return <div data-type={block._type} key={block._key} />;
        }
        return <Component {...(block as any)} key={block._key} />;
      })}
    </>
  );
}
