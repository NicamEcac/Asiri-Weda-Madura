import Image from "next/image";
import { Ear, FileCheck2, FlaskConical, Leaf as LeafIcon, MessageCircleHeart, Flame } from "lucide-react";
import { photos, services } from "@/lib/site";
import { Sprig } from "./Botanical";
import { SectionHeading } from "./SectionHeading";

const [s1, s2, s3, s4, s5, s6] = services;

const minor = [
  { s: s3, Icon: FileCheck2 },
  { s: s4, Icon: Ear },
  { s: s5, Icon: FlaskConical },
];

export function Services() {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="treatments-title" eyebrow="Treatments & Services" title="අපගේ සේවාවන්" />
          <p className="max-w-md text-[1.02rem] leading-[1.9] text-ink/75 lg:pb-3" data-reveal>
            සාම්ප්‍රදායික ආයුර්වේද දැනුම පදනම් කරගත් ප්‍රතිකාර හා සේවාවන් එකම ස්ථානයකින්.
          </p>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_auto] lg:gap-6">
          {/* 01 — feature card */}
          <article
            className="img-zoom group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-forest p-7 text-ivory sm:p-10 lg:col-span-7 lg:row-span-2 lg:min-h-[40rem]"
            data-reveal
          >
            <Image src={photos.spoons.src} alt={photos.spoons.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="-z-20 object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/70 to-forest/10" />
            <span className="en-display absolute right-8 top-6 text-[6rem] italic leading-none text-ivory/15 sm:text-[8rem]" aria-hidden="true">
              {s1.no}
            </span>
            <LeafIcon className="mb-5 h-8 w-8 text-sage" aria-hidden="true" />
            <p lang="en" className="eyebrow text-sage">{s1.en}</p>
            <h3 className="si-display mt-3 max-w-lg text-3xl font-bold sm:text-[2.6rem]">{s1.si}</h3>
          </article>

          {/* 02 — traditional treatments */}
          <article
            className="img-zoom relative overflow-hidden rounded-[2rem] bg-forest text-ivory lg:col-span-5"
            data-reveal
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            <div className="relative h-48 overflow-hidden sm:h-56">
              <Image src={photos.oil.src} alt={photos.oil.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest to-transparent" />
            </div>
            <div className="relative px-7 pb-8 pt-2 sm:px-9">
              <div className="flex items-center justify-between">
                <p lang="en" className="eyebrow text-sage">{s2.en}</p>
                <span className="en-display text-3xl italic text-ivory/25">{s2.no}</span>
              </div>
              <h3 className="si-display mt-3 text-2xl font-bold sm:text-[1.9rem]">{s2.si}</h3>
              <Flame className="absolute bottom-8 right-8 h-6 w-6 text-sage/60" aria-hidden="true" />
            </div>
          </article>

          {/* 06 — free consultation */}
          <article
            className="relative overflow-hidden rounded-[2rem] bg-mist p-7 sm:p-9 lg:col-span-5"
            data-reveal
            style={{ ["--reveal-delay" as string]: "220ms" }}
          >
            <Sprig className="pointer-events-none absolute -bottom-6 right-4 h-56 w-auto rotate-12 text-sage-deep/25" />
            <div className="flex items-center justify-between">
              <p lang="en" className="eyebrow text-sage-deep">{s6.en}</p>
              <span className="en-display text-3xl italic text-forest/25">{s6.no}</span>
            </div>
            <p className="si-display mt-4 text-5xl font-extrabold text-forest sm:text-6xl">නොමිලේ</p>
            <h3 className="si-display mt-3 max-w-xs text-2xl font-bold text-forest">{s6.si}</h3>
            <MessageCircleHeart className="mt-6 h-7 w-7 text-sage-deep" aria-hidden="true" />
          </article>
        </div>

        {/* 03 / 04 / 05 — editorial list */}
        <ul className="mt-6 grid gap-5 sm:grid-cols-3 lg:gap-6">
          {minor.map(({ s, Icon }, i) => (
            <li
              key={s.no}
              className="group relative flex flex-col rounded-[1.75rem] border border-mist bg-ivory p-7 transition-all duration-500 hover:-translate-y-1 hover:border-sage hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(19,42,19,0.45)]"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-sage transition-colors duration-500 group-hover:bg-sage group-hover:text-forest">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="en-display text-3xl italic text-forest/20">{s.no}</span>
              </div>
              <p lang="en" className="eyebrow mt-8 text-[0.68rem] text-sage-deep">{s.en}</p>
              <h3 className="si-display mt-2 text-[1.45rem] font-bold leading-snug text-forest">{s.si}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
