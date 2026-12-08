import Link from "next/link";
import Image from "next/image";
import { caseStudies, caseStudyOrder, type CaseStudy } from "@/lib/data/case-studies";

/** One project: the image edge to edge, then a caption row (index, client, title, lead result). */
function Tile({ study, n, wide }: { study: CaseStudy; n: number; wide?: boolean }) {
  const src = study.cover ?? study.image;
  const result = study.results[0];
  return (
    <Link href={`/work/${study.slug}`} className={`group block bg-white ${wide ? "md:col-span-2" : ""}`}>
      <div
        className={`relative overflow-hidden bg-neutral-100 ${
          wide ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]" : "aspect-[4/3]"
        }`}
      >
        {src && (
          <Image
            src={src}
            alt=""
            fill
            priority={n === 1}
            sizes={wide ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
            className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="grid grid-cols-1 gap-6 px-6 pb-10 pt-6 sm:grid-cols-[1fr_auto] md:px-12 md:pb-14">
        <div className="max-w-2xl">
          <h2
            className={`text-balance font-sans font-semibold leading-[1.05] tracking-[-0.035em] text-neutral-950 underline-offset-[6px] decoration-2 group-hover:underline ${
              wide ? "text-[clamp(1.75rem,3.5vw,3rem)]" : "text-[clamp(1.5rem,2.2vw,2rem)]"
            }`}
          >
            {study.cardTitle ?? study.title}
          </h2>
          <p className="mt-3 text-sm text-neutral-500">{study.categories.join(", ")}</p>
        </div>
        {result && (
          <div className="sm:max-w-[12rem] sm:text-right">
            <p className="whitespace-nowrap text-[clamp(2rem,3vw,2.75rem)] font-light leading-none tracking-[-0.05em] tabular-nums text-neutral-950">
              {result.metric}
            </p>
            <p className="mt-2 text-xs leading-snug text-neutral-500">{result.description}</p>
          </div>
        )}
      </div>
    </Link>
  );
}

/** Edge-to-edge grid of projects, hairline rules between them. The first spans both columns. */
export function CaseIndex() {
  const studies = caseStudyOrder
    .map((slug) => caseStudies.find((s) => s.slug === slug))
    .filter((s): s is CaseStudy => Boolean(s));
  return (
    <div className="grid grid-cols-1 gap-px border-y border-neutral-950 bg-neutral-950 md:grid-cols-2">
      {studies.map((study, i) => (
        <Tile key={study.slug} study={study} n={i + 1} wide={i === 0} />
      ))}
    </div>
  );
}
