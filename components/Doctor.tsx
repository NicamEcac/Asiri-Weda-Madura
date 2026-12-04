import Image from "next/image";
import { BadgeCheck, GraduationCap, Phone } from "lucide-react";
import { business, doctor, primaryPhone, telHref } from "@/lib/site";
import { Rings, Sprig } from "./Botanical";
import { SectionHeading } from "./SectionHeading";

function Portrait() {
  if (doctor.photo) {
    return <Image src={doctor.photo} alt={`${doctor.nameSi} – ${business.nameEn}`} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover object-top" />;
  }
  // Clean placeholder until the real photograph is supplied (no generated likeness).
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-forest-800 text-center">
      <Rings className="absolute h-[85%] w-[85%] text-sage/40" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/logo/asiri-logo-sage.png" alt="" width={140} height={140} className="relative h-28 w-28 opacity-90 sm:h-36 sm:w-36" loading="lazy" />
      <p className="relative mt-6 px-6 text-sm text-ivory/55">වෛද්‍යතුමාගේ ඡායාරූපය ළඟදීම</p>
    </div>
  );
}

export function Doctor() {
  return (
    <section id="doctor" aria-labelledby="doctor-title" className="leaf-texture relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      <Sprig className="pointer-events-none absolute -right-10 top-10 h-[34rem] w-auto rotate-[200deg] text-sage/15" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2.5rem] border border-sage/30 sm:-inset-5" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] rounded-br-[7rem]" data-reveal="image">
            <Portrait />
          </div>
          <div className="absolute -bottom-6 -right-2 rounded-2xl bg-sage px-5 py-4 text-forest shadow-2xl sm:-right-6" data-reveal style={{ ["--reveal-delay" as string]: "300ms" }}>
            <p className="eyebrow text-[0.6rem] text-forest/70">Reg. No.</p>
            <p className="si-display text-lg font-bold">{doctor.registrationSi}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading id="doctor-title" eyebrow="Our Doctor" title="අපගේ වෛද්‍යතුමා" tone="dark" />

          <p className="si-display mt-10 text-[2rem] font-extrabold leading-tight text-ivory sm:text-5xl" data-reveal>
            {doctor.nameSi}
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2" data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <div className="flex items-start gap-4 rounded-2xl border border-ivory/10 bg-forest-800/60 p-5">
              <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
              <div>
                <dt className="eyebrow text-[0.6rem] text-sage">Qualification</dt>
                <dd className="mt-1 text-lg font-semibold">{doctor.qualificationSi}</dd>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-ivory/10 bg-forest-800/60 p-5">
              <BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
              <div>
                <dt className="eyebrow text-[0.6rem] text-sage">Registration</dt>
                <dd className="mt-1 text-lg font-semibold">{doctor.registrationSi}</dd>
              </div>
            </div>
          </dl>

          <p className="mt-8 max-w-xl text-[1.05rem] leading-[1.95] text-ivory/80" data-reveal style={{ ["--reveal-delay" as string]: "200ms" }}>
            {doctor.nameSi} මහතා {business.nameSi} හි රෝගීන් සඳහා ආයුර්වේද වෛද්‍ය උපදේශන හා ප්‍රතිකාර සේවාවන් සපයයි.
            ඔබේ සෞඛ්‍ය ගැටලු පිළිබඳව සාකච්ඡා කිරීමට අප හා සම්බන්ධ වන්න.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row" data-reveal style={{ ["--reveal-delay" as string]: "280ms" }}>
            <a
              href={telHref(primaryPhone)}
              className="inline-flex items-center justify-center gap-3 rounded-full bg-sage px-7 py-4 font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:bg-sage-soft"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              වෛද්‍යතුමා අමතන්න
            </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-ivory/30 px-7 py-4 font-medium transition-colors duration-300 hover:border-sage hover:text-sage">
              සියලු දුරකථන අංක
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
