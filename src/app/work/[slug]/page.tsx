import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/shared/json-ld";
import { PerformanceReport } from "@/components/work/performance-report";
import { BeforeAfterSlider } from "@/components/work/before-after-slider";
import { TileVideo } from "@/components/work/tile-video";
import { CaseHeroVideo } from "@/components/work/case-hero-video";
import { BookButton } from "@/components/booking/book-button";
import { WorkCta, INK_BUTTON } from "@/components/work/work-cta";
import {
  caseStudies,
  publishedCaseStudies,
  type ApproachBlock,
  type CaseStudy,
} from "@/lib/data/case-studies";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Drafts are reachable by URL in local dev only, so they can be worked on. */
const findStudy = (slug: string) =>
  (process.env.NODE_ENV === "production" ? publishedCaseStudies : caseStudies).find((s) => s.slug === slug);

export async function generateStaticParams() {
  return publishedCaseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = findStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `https://joshuafrancis.ca/work/${slug}` },
  };
}

const WRAP = "mx-auto w-full max-w-[90rem] px-6 md:px-12";
const CHAPTER_TITLE = "font-sans text-3xl font-semibold tracking-[-0.03em] md:text-[2.5rem]";

const hostOf = (url?: string) =>
  url ? url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "") : null;
/** "Synthminds · on Uplimit" → "Synthminds" for the display name. */
const shortClient = (s: CaseStudy) => s.client.split(" · ")[0];
const toBlocks = (v: string | string[]): ApproachBlock[] =>
  (Array.isArray(v) ? v : [v]).map((text) => ({ kind: "text", text }));

/* ─── Narrative blocks ──────────────────────────────────── */

function Blocks({ blocks, alt }: { blocks: ApproachBlock[]; alt: string }) {
  const lead = blocks.findIndex((b) => b.kind === "text");
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "heading":
            return (
              <h3 key={i} className={`font-sans text-lg font-semibold text-neutral-950 ${i === 0 ? "" : "pt-8"}`}>
                {block.label}
              </h3>
            );
          case "text":
            return (
              <p
                key={i}
                className={`max-w-[40rem] text-pretty ${
                  i === lead
                    ? "text-xl leading-[1.6] text-neutral-950"
                    : "text-[1.0625rem] leading-[1.75] text-neutral-600"
                }`}
              >
                {block.text}
              </p>
            );
          case "list":
            return (
              <div key={i} className="max-w-[40rem]">
                {block.label && <p className="mb-2 text-sm font-semibold text-neutral-950">{block.label}</p>}
                <ol className="border-b border-neutral-200">
                  {block.items.map((item, j) => (
                    <li key={j} className="grid grid-cols-[2rem_1fr] border-t border-neutral-200 py-3.5">
                      <span className="tabular-nums text-neutral-400">{block.ordered ? j + 1 : "–"}</span>
                      <span className="text-[1.0625rem] leading-relaxed text-neutral-800">{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          case "table":
            return (
              <table key={i} className="w-full max-w-[40rem] text-[0.9375rem]">
                <thead>
                  <tr className="border-b border-neutral-950 text-sm text-neutral-500">
                    {block.columns.map((col, j) => (
                      <th key={col} scope="col" className={`py-3 font-normal ${j ? "pl-4 text-right" : "text-left"}`}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map(([label, ...cells]) => (
                    <tr key={label} className="border-b border-neutral-200">
                      <th scope="row" className="py-4 text-left font-normal text-neutral-950">{label}</th>
                      {cells.map((cell, j) => (
                        <td
                          key={j}
                          className={`py-4 pl-4 text-right tabular-nums ${
                            j === cells.length - 1 ? "font-semibold text-neutral-950" : "text-neutral-500"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            );
          case "beforeAfter":
            return (
              <div key={i} className="py-6">
                <BeforeAfterSlider before={block.before} after={block.after} title={block.title} />
              </div>
            );
          case "video":
            return (
              <figure key={i} className="py-6">
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-950">
                  <TileVideo src={block.src} poster={block.poster} label={block.caption ?? alt} />
                </div>
                {block.caption && <figcaption className="mt-3 text-sm text-neutral-500">{block.caption}</figcaption>}
              </figure>
            );
          case "image":
            return (
              <figure key={i} className="py-6">
                <div
                  className={`relative ${block.wide ? "aspect-[16/9]" : "aspect-[16/10]"} overflow-hidden ${
                    block.gradient
                      ? "bg-[linear-gradient(165deg,#f6fcff_0%,#dceff9_48%,#b7dcef_100%)]"
                      : "bg-neutral-100"
                  }`}
                >
                  {block.src ? (
                    <Image
                      src={block.src}
                      alt={block.caption ?? alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className={block.contain || block.gradient ? "object-contain p-12 md:p-20" : "object-cover object-top"}
                    />
                  ) : (
                    <span className="absolute inset-0 grid place-items-center text-sm text-neutral-400">Image to come</span>
                  )}
                </div>
                {block.caption && <figcaption className="mt-3 text-sm text-neutral-500">{block.caption}</figcaption>}
              </figure>
            );
        }
      })}
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────── */

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = findStudy(slug);
  if (!study) notFound();

  const host = hostOf(study.url);
  const cover = study.cover ?? study.image;

  const chapters = [
    { id: "starting-point", title: "The starting point", blocks: study.challengeBlocks ?? toBlocks(study.challenge) },
    { id: "solution", title: "The solution", blocks: study.approachBlocks ?? toBlocks(study.approach) },
    ...(study.resultBlocks ? [{ id: "result", title: study.resultTitle ?? "The result", blocks: study.resultBlocks }] : []),
  ];
  const contents = [
    ...chapters.map(({ id, title }) => ({ id, title })),
    ...(study.report ? [{ id: "measured", title: "Measured" }] : []),
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.summary,
    url: `https://joshuafrancis.ca/work/${slug}`,
    dateModified: new Date().toISOString(),
    ...(study.datePublished && { datePublished: study.datePublished }),
    author: { "@type": "Person", name: "Joshua Francis", url: "https://joshuafrancis.ca" },
    publisher: { "@type": "Person", name: "Joshua Francis" },
    ...(study.image && { image: `https://joshuafrancis.ca${study.image}` }),
    about: study.categories.map((name) => ({ "@type": "Thing", name })),
    mentions: { "@type": "Organization", name: study.client },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://joshuafrancis.ca" },
      { "@type": "ListItem", position: 2, name: "Work", item: "https://joshuafrancis.ca/work" },
      { "@type": "ListItem", position: 3, name: study.client, item: `https://joshuafrancis.ca/work/${slug}` },
    ],
  };

  const credits: { label: string; value: React.ReactNode }[] = [
    { label: "Client", value: study.client },
    { label: "Services", value: study.categories.join(", ") },
    { label: "Timeline", value: study.timeline },
    ...(study.url && host
      ? [
          {
            label: "Live",
            value: (
              <a
                href={study.url}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
              >
                {host}
                <ArrowUpRight className="ml-0.5 inline h-3.5 w-3.5 align-[-2px]" />
              </a>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="bg-white text-neutral-950">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* ─── Split hero: the work left, the credits right ─── */}
      <section className="pt-16">
        <div className="grid grid-cols-1 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
          <div
            className={`relative overflow-hidden lg:min-h-0 ${
              study.coverContain ? "aspect-[1290/820] bg-black lg:aspect-auto" : "min-h-[56svh] bg-neutral-900"
            }`}
          >
            {study.fullHero ? (
              <CaseHeroVideo
                base={study.fullHero.video}
                poster={study.fullHero.poster}
                posterMobile={study.fullHero.posterMobile}
              />
            ) : (
              cover && (
                <Image
                  src={cover}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={study.coverContain ? "object-contain" : "object-cover"}
                />
              )
            )}
          </div>

          <div className="flex flex-col justify-between gap-12 px-6 py-8 md:px-12 lg:py-10">
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 self-start text-sm text-neutral-500 transition-colors hover:text-neutral-950"
            >
              <ArrowLeft className="h-4 w-4" />
              All work
            </Link>

            <div>
              <p
                aria-hidden="true"
                className="text-[clamp(3rem,6.2vw,6.25rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em] text-neutral-950"
              >
                {shortClient(study)}
              </p>
              <h1 className="mt-8 max-w-xl text-balance font-sans text-xl font-medium leading-snug tracking-[-0.01em] text-neutral-950 md:text-2xl">
                {study.title}
              </h1>
            </div>

            <dl className="border-t border-neutral-950 text-sm">
              {credits.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-neutral-200 py-2.5">
                  <dt className="font-semibold">{label}</dt>
                  <dd className="text-neutral-600">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ─── Statement + the numbers ─── */}
      <section className="border-t border-neutral-950">
        <div className={`${WRAP} grid grid-cols-1 gap-14 py-20 md:py-28 lg:grid-cols-12`}>
          <div className={study.results.length ? "lg:col-span-5" : "lg:col-span-8"}>
            <p className="text-pretty text-2xl leading-[1.35] tracking-[-0.015em] md:text-[1.75rem]">{study.summary}</p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <BookButton className={INK_BUTTON}>Book a call</BookButton>
              {study.url && (
                <a
                  href={study.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium underline decoration-neutral-300 underline-offset-[6px] hover:decoration-neutral-950"
                >
                  Visit the live site
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
          {study.results.length > 0 && (
            <ul className="lg:col-span-7">
              {study.results.map((r) => (
                <li
                  key={r.description}
                  className="grid grid-cols-[1.2fr_1fr] items-center gap-6 border-b border-neutral-200 py-6 first:pt-0 last:border-b-0"
                >
                  <span className="text-right text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-none tracking-[-0.05em] tabular-nums">
                    {r.metric}
                  </span>
                  <span className="max-w-[15rem] text-sm leading-snug text-neutral-600">{r.description}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ─── The story, with a sticky sidebar ─── */}
      <section className="border-t border-neutral-200">
        <div className={`${WRAP} grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12`}>
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 text-sm">
              <nav aria-label="On this page" className="border-t border-neutral-950 pt-5">
                <ul className="space-y-2.5">
                  {contents.map((c) => (
                    <li key={c.id}>
                      <a href={`#${c.id}`} className="text-neutral-500 transition-colors hover:text-neutral-950">
                        {c.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-8 border-t border-neutral-200 pt-5">
                <p className="text-neutral-600">Want this for your site?</p>
                <BookButton className={`${INK_BUTTON} mt-4`}>Book a call</BookButton>
              </div>
            </div>
          </aside>

          <article className="min-w-0 lg:col-span-8 lg:col-start-5">
            {chapters.map((ch, i) => (
              <div key={ch.id}>
                <section id={ch.id} className={`scroll-mt-28 ${i > 0 ? "mt-24" : ""}`}>
                  <h2 className={CHAPTER_TITLE}>{ch.title}</h2>
                  <div className="mt-8">
                    <Blocks blocks={ch.blocks} alt={study.title} />
                  </div>
                </section>
                {i === 0 && study.pullQuote && (
                  <blockquote className="mt-20 text-balance border-y border-neutral-950 py-10 text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                    {study.pullQuote}
                  </blockquote>
                )}
              </div>
            ))}
            {study.report && (
              <section id="measured" className="mt-24 scroll-mt-28">
                <h2 className={CHAPTER_TITLE}>Measured</h2>
                <div className="mt-8">
                  <PerformanceReport report={study.report} />
                </div>
              </section>
            )}
          </article>
        </div>
      </section>

      {/* ─── Testimonial band ─── */}
      {study.testimonial && (
        <section className="bg-neutral-950 text-white">
          <div className={`${WRAP} grid grid-cols-1 items-end gap-12 py-20 md:py-28 lg:grid-cols-12`}>
            {study.testimonial.image && (
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden bg-neutral-800 lg:col-span-4 lg:max-w-none">
                <Image
                  src={study.testimonial.image}
                  alt={study.testimonial.author}
                  fill
                  sizes="(max-width: 1024px) 384px, 30vw"
                  className="object-cover"
                />
              </div>
            )}
            <figure className={study.testimonial.image ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-10"}>
              <blockquote className="text-pretty text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.3] tracking-[-0.02em]">
                &ldquo;{study.testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-10 border-t border-white/20 pt-5 text-sm">
                {study.testimonial.href ? (
                  <a
                    href={study.testimonial.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {study.testimonial.author}
                  </a>
                ) : (
                  <span className="font-semibold">{study.testimonial.author}</span>
                )}
                <span className="mt-1 block max-w-lg text-white/55">{study.testimonial.role}</span>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      <WorkCta />

    </div>
  );
}
