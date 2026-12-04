import { Phone } from "lucide-react";
import { photoCredits } from "@/lib/credits";
import { business, doctor, navItems, phones, telHref, waHref } from "@/lib/site";
import { Sprig } from "./Botanical";
import { WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="leaf-texture relative overflow-hidden bg-forest-900 text-ivory">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-sage/60 to-transparent" />
      <Sprig className="pointer-events-none absolute -bottom-10 -left-6 h-[26rem] w-auto text-sage/15" />
      <Sprig className="pointer-events-none absolute -right-6 -top-10 h-[22rem] w-auto rotate-180 text-sage/10" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <Logo variant="sage" size={72} className="h-16 w-16" />
              <div>
                <p className="si-display text-2xl font-bold">{business.nameSi}</p>
                <p className="eyebrow mt-1 text-[0.6rem] text-sage">{business.nameEn}</p>
              </div>
            </div>
            <p className="mt-6 text-ivory/75">{business.locationSi}</p>
            <div className="mt-6 border-l-2 border-sage/60 pl-4 text-sm leading-7 text-ivory/80">
              <p className="font-semibold text-ivory">{doctor.nameSi}</p>
              <p>{doctor.qualificationSi}</p>
              <p>{doctor.registrationSi}</p>
            </div>
          </div>

          <nav aria-label="පාදක මෙනුව" className="lg:col-span-3">
            <h2 className="eyebrow text-[0.62rem] text-sage">Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="link-underline text-ivory/80 transition-colors hover:text-sage">
                    {n.si}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow text-[0.62rem] text-sage">දුරකථන · Telephone</h2>
            <ul className="mt-5 space-y-3">
              {phones.map((p) => (
                <li key={p.tel} className="flex items-center justify-between gap-4 border-b border-ivory/10 pb-3">
                  <a href={telHref(p)} className="en-sans inline-flex items-center gap-3 text-lg tracking-wide transition-colors hover:text-sage">
                    <Phone className="h-4 w-4 text-sage" aria-hidden="true" />
                    {p.display}
                  </a>
                  <a
                    href={waHref(p)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-10 w-10 place-items-center rounded-full border border-sage/40 text-sage transition-colors hover:bg-sage hover:text-forest"
                    aria-label={`WhatsApp ${p.display}`}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-start sm:justify-between">
          <p>
            © {year} {business.nameSi} · {business.nameEn}. සියලු හිමිකම් ඇවිරිණි.
          </p>
          <details className="group max-w-xl sm:text-right">
            <summary className="cursor-pointer list-none text-ivory/60 transition-colors hover:text-sage [&::-webkit-details-marker]:hidden">
              <span lang="en" className="en-sans">Photo credits</span> ▾
            </summary>
            <ul lang="en" className="en-sans mt-4 space-y-1.5 text-left leading-relaxed text-ivory/50">
              {photoCredits.map((c) => (
                <li key={c.file}>
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline decoration-ivory/20 underline-offset-2 hover:text-sage">
                    {c.title.replace(/\.(jpe?g|png)$/i, "")}
                  </a>{" "}
                  – {c.author},{" "}
                  <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-sage">
                    {c.license}
                  </a>
                  , via Wikimedia Commons
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
