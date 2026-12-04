import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { photos } from "@/lib/site";
import { Leaf } from "./Botanical";
import { SectionHeading } from "./SectionHeading";

const tiles = [
  { photo: photos.turmericMortar, cls: "col-span-2 row-span-2 sm:col-span-1 lg:col-span-4 lg:row-span-2", sizes: "(min-width: 1024px) 33vw, 100vw" },
  { photo: photos.cinnamon, cls: "col-span-1 lg:col-span-5", sizes: "(min-width: 1024px) 42vw, 50vw" },
  { photo: photos.aloe, cls: "col-span-1 lg:col-span-3", sizes: "(min-width: 1024px) 25vw, 50vw" },
  { photo: photos.turmericRoots, cls: "col-span-2 lg:col-span-8", sizes: "(min-width: 1024px) 66vw, 100vw" },
];

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <Leaf className="pointer-events-none absolute -right-10 -top-6 h-80 w-auto rotate-[24deg] text-sage/20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="products-title" eyebrow="Ayurvedic Products" title="ආයුර්වේද ඖෂධ" />
          </div>
          <div className="lg:col-span-5 lg:pb-3" data-reveal>
            <p className="text-[1.05rem] leading-[1.95] text-ink/80">
              ආසිරි වෙද මැදුරේදී නිෂ්පාදිත ආයුර්වේද ඖෂධ අලෙවි කෙරේ. ලබා ගත හැකි ඖෂධ පිළිබඳ විස්තර සඳහා අප අමතන්න.
            </p>
          </div>
        </div>

        <div className="mt-14 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-12 lg:gap-5">
          {tiles.map(({ photo, cls, sizes }, i) => (
            <figure
              key={photo.src}
              className={`img-zoom relative overflow-hidden rounded-[1.5rem] bg-mist ${cls}`}
              data-reveal="image"
              style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
            >
              <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/35 to-transparent opacity-0 transition-opacity duration-700 hover:opacity-100" />
            </figure>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-mist pt-10 sm:flex-row sm:items-center" data-reveal>
          <p className="text-sm text-ink/60">* ඡායාරූප නිදර්ශනය සඳහා පමණි.</p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-forest px-8 py-4 font-semibold text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-700 hover:shadow-[0_18px_40px_-18px_rgba(19,42,19,0.8)]"
          >
            වැඩි විස්තර සඳහා අමතන්න
            <ArrowRight className="h-4 w-4 text-sage transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
