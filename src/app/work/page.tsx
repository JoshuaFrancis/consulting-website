import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { CaseIndex } from "@/components/work/case-index";
import { WorkCta } from "@/components/work/work-cta";
import { caseStudies, caseStudyOrder } from "@/lib/data/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Credibility-first websites and products, designed and built end-to-end for premium brands, with measurable outcomes.",
  alternates: { canonical: "https://joshuafrancis.ca/work" },
};

const caseStudyListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Case Studies",
  itemListElement: caseStudyOrder.map((slug, index) => {
    const study = caseStudies.find((s) => s.slug === slug);
    return {
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Article",
        headline: study?.title,
        description: study?.summary,
        url: `https://joshuafrancis.ca/work/${slug}`,
        author: { "@type": "Person", name: "Joshua Francis" },
      },
    };
  }),
};

export default function WorkPage() {
  return (
    <div className="bg-white text-neutral-950">
      <JsonLd data={caseStudyListSchema} />

      <header className="mx-auto w-full max-w-[90rem] px-6 pb-12 pt-32 md:px-12 md:pb-16 md:pt-40">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="font-sans text-[clamp(3.5rem,10vw,9rem)] font-bold leading-[0.84] tracking-[-0.06em] lg:col-span-8">
            Selected work
          </h1>
          <div className="text-neutral-600 lg:col-span-4 lg:text-right">
            <p className="leading-relaxed">
              Websites and products I designed and built end-to-end, and what changed for the
              business afterwards.
            </p>
          </div>
        </div>
      </header>

      <CaseIndex />

      <WorkCta />
    </div>
  );
}
