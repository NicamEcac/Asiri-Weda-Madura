import { business } from "@/lib/site";
import { Sprig } from "./Botanical";

/**
 * First-visit intro. Pure HTML + CSS: it fades itself out after ~2.5s, is skipped
 * on later visits in the same session (see boot script in layout) and is never
 * shown when the visitor prefers reduced motion. If the logo fails to load, the
 * text name below it still identifies the brand.
 */
export function IntroScreen() {
  return (
    <div
      className="intro leaf-texture fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest px-6 text-center"
      aria-hidden="true"
    >
      <Sprig className="absolute -left-6 bottom-0 h-[60vh] w-auto text-sage/25 sm:left-[8%]" animated />
      <Sprig className="absolute -right-6 top-0 h-[50vh] w-auto rotate-180 text-sage/20 sm:right-[8%]" animated />

      <div className="relative grid place-items-center">
        <svg viewBox="0 0 200 200" className="intro-ring absolute h-56 w-56 text-sage/40 sm:h-64 sm:w-64" fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="98" strokeDasharray="1 6" />
        </svg>
        <svg viewBox="0 0 200 200" className="absolute h-48 w-48 text-sage/25 sm:h-56 sm:w-56" fill="none" stroke="currentColor">
          <circle cx="100" cy="100" r="98" />
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element -- plain img so the intro never waits on the image optimiser */}
        <img
          src="/assets/logo/asiri-logo-sage.png"
          alt=""
          width={160}
          height={160}
          className="intro-logo relative h-32 w-32 sm:h-40 sm:w-40"
          fetchPriority="high"
        />
      </div>

      <p className="intro-name si-display mt-10 text-3xl font-bold text-ivory sm:text-4xl">{business.nameSi}</p>
      <p className="intro-sub eyebrow mt-3 text-sage">{business.nameEn}</p>

      <div className="mt-10 h-px w-40 overflow-hidden bg-sage/20">
        <div className="intro-bar h-full w-full bg-sage" />
      </div>
    </div>
  );
}
