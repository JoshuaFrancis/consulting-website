import { BookButton } from "@/components/booking/book-button";

/** Square ink button used across the case-study pages. */
export const INK_BUTTON =
  "rounded-none bg-neutral-950 px-6 py-3 text-white shadow-none hover:bg-neutral-800";

/** Closing ask for /work and every case study: one huge line and one button. */
export function WorkCta() {
  return (
    <section className="border-t border-neutral-950 bg-white">
      <div className="mx-auto w-full max-w-[90rem] px-6 py-20 md:px-12 md:py-28">
        <p className="max-w-5xl text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-neutral-950">
          Want results like these? Let&apos;s talk about your site.
        </p>
        <div className="mt-10 flex flex-col gap-6 border-t border-neutral-200 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-md text-neutral-600">
            A free 30-minute call. I&apos;ll tell you straight what I&apos;d do and whether I can
            help, no pitch deck.
          </p>
          <BookButton className={INK_BUTTON}>Book a call</BookButton>
        </div>
      </div>
    </section>
  );
}
