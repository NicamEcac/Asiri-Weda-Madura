import Image from "next/image";
import { ArrowDown, MapPin } from "lucide-react";
import { business, photos } from "@/lib/site";
import { Rings, Sprig } from "./Botanical";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="grain relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest text-ivory">
      {/* Background photograph */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          fill
          priority
          sizes="100vw"
          className="hero-zoom object-cover object-center"
        />
      </div>
      {/* Forest-green grading for legibility */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(105deg,rgba(12,29,12,0.94)_0%,rgba(19,42,19,0.82)_45%,rgba(19,42,19,0.45)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-forest-900/90 to-transparent" />

      {/* Decorative botanicals */}
      <Rings className="pointer-events-none absolute -right-40 top-1/2 -z-10 hidden h-[44rem] w-[44rem] -translate-y-1/2 text-sage/30 lg:block" />
      <div className="pointer-events-none absolute bottom-0 right-[6%] -z-10 hidden h-[70vh] md:block">
        <Sprig className="sway h-full w-auto text-sage/45" strokeWidth={1} animated />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-36 sm:px-6 sm:pb-24 lg:px-10 lg:pb-28">
        <div className="max-w-3xl">
          <p className="hero-rise eyebrow flex items-center gap-3 text-sage" style={{ ["--d" as string]: "100ms" }}>
            <span className="h-px w-10 bg-sage" aria-hidden="true" />
            <span>
              {business.nameEn}
              <span className="hidden sm:inline"> · {business.taglineEn}</span>
            </span>
          </p>

          <h1
            id="hero-title"
            className="hero-rise si-display mt-6 text-[3.25rem] font-extrabold leading-[1.15] text-ivory sm:text-7xl lg:text-[6.5rem]"
            style={{ ["--d" as string]: "250ms" }}
          >
            {business.nameSi}
          </h1>

          <p className="hero-rise si-display mt-7 max-w-2xl text-xl font-normal !leading-[1.7] text-ivory/90 sm:text-2xl" style={{ ["--d" as string]: "450ms" }}>
            සාම්ප්‍රදායික ආයුර්වේද වෛද්‍ය ප්‍රතිකාර සහ සුවතා සේවාවන් සමඟින් ඔබේ සෞඛ්‍යයට විශ්වාසනීය සත්කාරයක්.
          </p>
          <p
            lang="en"
            className="hero-rise en-display mt-4 max-w-xl text-base italic text-mist/80 sm:text-lg"
            style={{ ["--d" as string]: "600ms" }}
          >
            Traditional Ayurvedic healthcare and wellness services in Kanadarawa, Medawachchiya.
          </p>

          <p className="hero-rise mt-6 inline-flex items-center gap-2 rounded-full border border-sage/40 bg-forest/40 px-4 py-1.5 text-sm text-ivory/90 backdrop-blur-sm" style={{ ["--d" as string]: "700ms" }}>
            <MapPin className="h-4 w-4 text-sage" aria-hidden="true" />
            {business.locationSi}
          </p>

          <div className="hero-rise mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ ["--d" as string]: "850ms" }}>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-sage px-8 py-4 text-base font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:bg-sage-soft hover:shadow-[0_14px_30px_-12px_rgba(145,168,92,0.7)]"
            >
              අප අමතන්න
            </a>
            <a
              href="#treatments"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-ivory/40 px-8 py-4 text-base font-medium text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-sage hover:text-sage"
            >
              සේවාවන් බලන්න
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero-rise absolute bottom-8 right-4 hidden items-center gap-3 text-xs text-ivory/70 transition-colors hover:text-sage sm:flex sm:right-6 lg:right-10"
        style={{ ["--d" as string]: "1100ms" }}
      >
        <span className="eyebrow text-[0.65rem]">Scroll</span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-ivory/30">
          <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
