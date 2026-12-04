import { ExternalLink, MapPin, Phone, Stethoscope } from "lucide-react";
import { business, doctor, mapEmbed, mapLink, phones, telHref, waHref } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading id="contact-title" eyebrow="Contact" title="අප හා සම්බන්ධ වන්න">
          <p>ඔබට පහසු දුරකථන අංකය තෝරා අප අමතන්න, නැතහොත් WhatsApp හරහා පණිවිඩයක් එවන්න.</p>
        </SectionHeading>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Details + numbers */}
          <div className="rounded-[2rem] bg-forest p-7 text-ivory sm:p-10 lg:col-span-7" data-reveal>
            <dl className="grid gap-6 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-[0.62rem] text-sage">Medical Centre</dt>
                <dd className="si-display mt-2 text-2xl font-bold">{business.nameSi}</dd>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
                <div>
                  <dt className="eyebrow text-[0.62rem] text-sage">Location</dt>
                  <dd className="mt-2 text-lg font-semibold">{business.locationSi}</dd>
                </div>
              </div>
              <div className="flex gap-3 sm:col-span-2">
                <Stethoscope className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
                <div>
                  <dt className="eyebrow text-[0.62rem] text-sage">Doctor</dt>
                  <dd className="mt-2 text-lg font-semibold">{doctor.nameSi}</dd>
                </div>
              </div>
            </dl>

            <h3 className="eyebrow mt-10 border-t border-ivory/10 pt-8 text-[0.62rem] text-sage">Telephone · WhatsApp</h3>
            <ul className="mt-5 space-y-3">
              {phones.map((p) => (
                <li key={p.tel} className="flex flex-col gap-3 rounded-2xl border border-ivory/10 bg-forest-800/70 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-3 sm:pl-5">
                  <a href={telHref(p)} className="en-sans flex items-center gap-3 px-2 text-xl font-semibold tracking-wide transition-colors hover:text-sage sm:px-0 sm:text-2xl">
                    <Phone className="h-5 w-5 text-sage" aria-hidden="true" />
                    {p.display}
                  </a>
                  <div className="grid grid-cols-2 gap-2 sm:flex">
                    <a
                      href={telHref(p)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-sage px-5 text-sm font-semibold text-forest transition-colors hover:bg-sage-soft"
                      aria-label={`${p.display} අමතන්න`}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      අමතන්න
                    </a>
                    <a
                      href={waHref(p)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-sage/60 px-5 text-sm font-semibold text-ivory transition-colors hover:bg-sage hover:text-forest"
                      aria-label={`${p.display} WhatsApp හරහා පණිවිඩයක් යවන්න`}
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div className="flex flex-col overflow-hidden rounded-[2rem] border border-mist bg-white lg:col-span-5" data-reveal style={{ ["--reveal-delay" as string]: "150ms" }}>
            <div className="relative min-h-[20rem] flex-1 bg-mist">
              <iframe
                src={mapEmbed}
                title="කනදරාව, මැදවච්චිය – සිතියම"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
              />
            </div>
            <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink/70">
                <span className="font-semibold text-forest">{business.locationSi}</span>
                <span lang="en" className="en-sans block text-xs text-ink/55">{business.locationEn}</span>
              </p>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-forest-700"
              >
                Google Maps
                <ExternalLink className="h-4 w-4 text-sage" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
