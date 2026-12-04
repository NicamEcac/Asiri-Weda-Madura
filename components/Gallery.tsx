"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Photo } from "@/lib/site";

export function GalleryGrid({ items }: { items: Photo[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (!dlg.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setIndex(null);
    window.addEventListener("keydown", onKey);
    dlg.addEventListener("close", onClose);
    return () => {
      window.removeEventListener("keydown", onKey);
      dlg.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = index === null ? null : items[index];

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3 lg:gap-5">
        {items.map((photo, i) => (
          <li key={photo.src} className="mb-3 break-inside-avoid sm:mb-4 lg:mb-5" data-reveal style={{ ["--reveal-delay" as string]: `${(i % 3) * 90}ms` }}>
            <button
              type="button"
              onClick={() => open(i)}
              className="img-zoom group relative block w-full overflow-hidden rounded-[1.25rem] bg-forest-800 sm:rounded-[1.5rem]"
              aria-label={`විශාල කර බලන්න: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                sizes="(min-width: 1024px) 31vw, 48vw"
                className="h-auto w-full"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-ivory/90 text-forest opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="ඡායාරූප දර්ශකය"
        className="m-0 h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 text-ivory"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="relative h-[72vh] w-full max-w-6xl">
              <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <p className="max-w-2xl text-center text-sm text-ivory/75" lang="en">
              {current.alt}
              <span className="ml-3 text-sage">
                {(index ?? 0) + 1} / {items.length}
              </span>
            </p>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors hover:border-sage hover:text-sage" aria-label="පෙර ඡායාරූපය">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={close} className="grid h-12 w-12 place-items-center rounded-full bg-sage text-forest transition-colors hover:bg-sage-soft" aria-label="වසන්න" autoFocus>
                <X className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-full border border-ivory/30 transition-colors hover:border-sage hover:text-sage" aria-label="ඊළඟ ඡායාරූපය">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
