import Image from "next/image";
import { business, photos } from "@/lib/site";
import { Leaf } from "./Botanical";
import { SectionHeading } from "./SectionHeading";

const pillars = [
  { si: "ආයුර්වේද සෞඛ්‍ය සත්කාර", en: "Ayurvedic healthcare" },
  { si: "සාම්ප්‍රදායික ප්‍රතිකාර ක්‍රම", en: "Traditional practices" },
  { si: "ඖෂධීය පැළෑටි හා ඖෂධ", en: "Herbal medicine" },
  { si: "වෛද්‍ය උපදේශන", en: "Medical consultation" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <Leaf className="pointer-events-none absolute -left-16 top-24 hidden h-96 w-auto -rotate-12 text-sage/20 lg:block" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Text column */}
        <div className="lg:col-span-6 lg:pr-6">
          <SectionHeading id="about-title" eyebrow="About Us" title="අප ගැන" />

          <p className="si-display mt-8 text-[1.7rem] font-normal text-forest sm:text-[2rem]" data-reveal>
            ආසිරි වෙද මැදුර වෙත සාදරයෙන් පිළිගනිමු.
          </p>

          <div className="mt-6 space-y-5 text-[1.05rem] leading-[1.95] text-ink/85" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p>
              {business.locationSi} ප්‍රදේශයේ පිහිටි <strong className="font-semibold text-forest">{business.nameSi}</strong>, සාම්ප්‍රදායික
              ආයුර්වේද ක්‍රමවේද අනුව රෝගීන්ට සත්කාර සපයන ආයුර්වේද වෛද්‍ය මධ්‍යස්ථානයකි.
            </p>
            <p>
              සියළුම රෝග ආබාධ සඳහා ආයුර්වේද ප්‍රතිකාර, තැවීම, පත්තු දැමීම හා පංචකර්ම වැනි සාම්ප්‍රදායික ප්‍රතිකාර මෙන්ම නොමිලේ වෛද්‍ය
              උපදේශන සේවාවක් ද අප වෙතින් ලබා ගත හැකිය. නිෂ්පාදිත ආයුර්වේද ඖෂධ ද අප මධ්‍යස්ථානයෙන් මිලදී ගත හැකිය.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-mist bg-mist sm:grid-cols-2" data-reveal style={{ ["--reveal-delay" as string]: "200ms" }}>
            {pillars.map((p, i) => (
              <li key={p.en} className="flex items-start gap-4 bg-ivory p-5">
                <span className="en-display mt-0.5 text-sm italic text-sage-deep">0{i + 1}</span>
                <span>
                  <span className="block font-semibold text-forest">{p.si}</span>
                  <span lang="en" className="en-sans mt-0.5 block text-xs tracking-wide text-ink/60">{p.en}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image composition */}
        <div className="relative lg:col-span-6">
          <div className="relative ml-auto aspect-[4/5] w-[88%] overflow-hidden rounded-[2rem] rounded-tl-[8rem] shadow-[0_40px_80px_-30px_rgba(19,42,19,0.5)]" data-reveal="image">
            <Image src={photos.about.src} alt={photos.about.alt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          </div>
          <div
            className="absolute -bottom-10 left-0 aspect-square w-[44%] overflow-hidden rounded-[1.5rem] border-[6px] border-ivory shadow-xl sm:-bottom-12"
            data-reveal="image"
            style={{ ["--reveal-delay" as string]: "250ms" }}
          >
            <Image src={photos.gotuKolaSky.src} alt={photos.gotuKolaSky.alt} fill sizes="(min-width: 1024px) 22vw, 44vw" className="object-cover" />
          </div>
          <div className="absolute -top-6 left-[6%] hidden rounded-2xl bg-forest px-6 py-5 text-ivory shadow-xl sm:block" data-reveal style={{ ["--reveal-delay" as string]: "400ms" }}>
            <p className="eyebrow text-[0.6rem] text-sage">Kanadarawa</p>
            <p className="si-display mt-1 text-xl font-bold">{business.locationSi}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
