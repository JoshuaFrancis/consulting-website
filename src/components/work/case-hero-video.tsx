"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed background film for a case study hero.
 * The poster is the film's own first frame, so the film appears with no fade
 * the moment its first frame is drawn. It loads only after the page has.
 * Landscape screens get the 16:9 cut, portrait screens the 9:16 cut.
 * No AV1: Macs before M3 and most phones decode it on the CPU, which stutters.
 * The film pauses whenever the hero is off screen.
 */
export function CaseHeroVideo({
  base,
  poster,
  posterMobile,
}: {
  /** Path without extension, e.g. "/case-ntv-hero". */
  base: string;
  /** Path without extension; .webp and .jpg are expected. */
  poster: string;
  posterMobile: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    let t = 0;
    const start = () => {
      t = window.setTimeout(() => {
        v.preload = "auto";
        v.load();
        v.play().catch(() => {});
        const el = v as HTMLVideoElement & {
          requestVideoFrameCallback?: (cb: () => void) => number;
        };
        if (el.requestVideoFrameCallback) el.requestVideoFrameCallback(() => setPlaying(true));
        else el.addEventListener("playing", () => setPlaying(true), { once: true });
      }, 200);
    };
    const io = new IntersectionObserver(([e]) => {
      if (v.preload !== "auto") return;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(t);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <picture>
        <source media="(orientation: landscape)" type="image/webp" srcSet={`${poster}.webp`} />
        <source media="(orientation: landscape)" srcSet={`${poster}.jpg`} />
        <source type="image/webp" srcSet={`${posterMobile}.webp`} />
        <img
          src={`${posterMobile}.jpg`}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover ${playing ? "opacity-100" : "opacity-0"}`}
      >
        <source media="(orientation: landscape)" src={`${base}.hevc.mp4`} type='video/mp4; codecs="hvc1"' />
        <source media="(orientation: landscape)" src={`${base}.mp4`} type="video/mp4" />
        <source src={`${base}-mobile.hevc.mp4`} type='video/mp4; codecs="hvc1"' />
        <source src={`${base}-mobile.mp4`} type="video/mp4" />
      </video>
    </>
  );
}
