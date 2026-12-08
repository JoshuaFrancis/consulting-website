"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseReport } from "@/lib/data/case-studies";

/* rAF count-up that runs once when `play` flips true. Holds final value when reduced. */
function useCountUp(to: number, play: boolean, from = 0, duration = 1400, reduced = false) {
  const [val, setVal] = useState(reduced ? to : from);
  useEffect(() => {
    if (!play) return;
    if (reduced) {
      setVal(to);
      return;
    }
    let raf = 0;
    let startTs = 0;
    const step = (ts: number) => {
      if (!startTs) startTs = ts;
      const t = Math.min(1, (ts - startTs) / duration);
      setVal(from + (to - from) * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, play, from, duration, reduced]);
  return val;
}

function Score({ label, before, after, unit = "", play, reduced }: { label: string; before: number; after: number; unit?: string; play: boolean; reduced: boolean }) {
  const value = useCountUp(after, play, before, 1400, reduced);
  return (
    <div className="border-t border-neutral-950 pt-4">
      <p className="text-sm text-neutral-600">{label}</p>
      <p className="mt-4 flex items-baseline gap-4 tabular-nums">
        <span className="text-2xl text-neutral-400 line-through decoration-1">
          {before}
          {unit}
        </span>
        <span className="text-[clamp(3.5rem,6vw,5rem)] font-light leading-none tracking-[-0.05em] text-neutral-950">
          {Math.round(value)}
          {unit}
        </span>
      </p>
    </div>
  );
}

/** Measured before/after: big scores, then a plain table of the timings. */
export function PerformanceReport({ report }: { report: CaseReport }) {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setPlay(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setPlay(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const word = report.improvementWord ?? "faster";
  const fmt = (n: number, unit: string) => `${n % 1 === 0 ? n : n.toFixed(1)}${unit}`;

  return (
    <div ref={ref}>
      <p className="max-w-[40rem] text-[1.0625rem] leading-[1.75] text-neutral-600">
        {report.subtitle ?? "Google PageSpeed, measured on the same pages before and after the rebuild."}
      </p>
      <div className={`mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2`}>
        {report.gauges.map((g) => (
          <Score key={g.label} {...g} unit={report.gaugeUnit} play={play} reduced={reduced} />
        ))}
      </div>
      <table className="mt-14 w-full text-[0.9375rem]">
        <thead>
          <tr className="border-b border-neutral-950 text-left text-sm text-neutral-500">
            <th scope="col" className="py-3 pr-4 font-normal">Measure</th>
            <th scope="col" className="py-3 pl-4 text-right font-normal">Before</th>
            <th scope="col" className="py-3 pl-4 text-right font-normal">After</th>
            <th scope="col" className="hidden py-3 pl-4 text-right font-normal sm:table-cell">Change</th>
          </tr>
        </thead>
        <tbody>
          {report.bars.map((b) => {
            const ratio = b.before / b.after;
            return (
              <tr key={b.label} className="border-b border-neutral-200">
                <td className="py-4 pr-4 text-neutral-950">{b.label}</td>
                <td className="whitespace-nowrap py-4 pl-4 text-right tabular-nums text-neutral-400 line-through decoration-1">
                  {fmt(b.before, b.unit)}
                </td>
                <td className="whitespace-nowrap py-4 pl-4 text-right font-semibold tabular-nums text-neutral-950">
                  {fmt(b.after, b.unit)}
                </td>
                <td className="hidden whitespace-nowrap py-4 pl-4 text-right tabular-nums text-neutral-950 sm:table-cell">
                  {ratio >= 10 ? Math.round(ratio) : ratio.toFixed(1)}× {word}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
