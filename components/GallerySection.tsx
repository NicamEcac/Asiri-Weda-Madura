import { galleryPhotos } from "@/lib/site";
import { GalleryGrid } from "./Gallery";
import { SectionHeading } from "./SectionHeading";

export function GallerySection() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="leaf-texture relative bg-forest py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading id="gallery-title" eyebrow="Gallery" title="අපගේ ඡායාරූප එකතුව" tone="dark" />
          <p className="max-w-sm text-[1.02rem] leading-[1.9] text-ivory/70 lg:pb-3" data-reveal>
            ඖෂධීය පැළෑටි, ස්වාභාවික ද්‍රව්‍ය හා ශ්‍රී ලාංකේය සොබාදහමේ සුන්දරත්වය.
          </p>
        </div>
        <GalleryGrid items={galleryPhotos} />
      </div>
    </section>
  );
}
