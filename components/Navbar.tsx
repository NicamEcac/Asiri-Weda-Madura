"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { business, navItems, primaryPhone, telHref } from "@/lib/site";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section highlighting
  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Lock scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        solid ? "bg-forest/95 py-2 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md" : "bg-gradient-to-b from-forest-900/70 to-transparent py-4"
      }`}
    >
      <nav aria-label="ප්‍රධාන මෙනුව" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo variant="sage" size={48} priority className="h-11 w-11 transition-transform duration-500 group-hover:rotate-[-6deg] sm:h-12 sm:w-12" />
          <span className="leading-tight">
            <span className="si-display block text-lg font-bold text-ivory sm:text-xl">{business.nameSi}</span>
            <span className="eyebrow block whitespace-nowrap text-[0.55rem] tracking-[0.16em] text-sage sm:text-[0.6rem] sm:tracking-[0.22em]">{business.nameEn}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {navItems.map((n) => {
            const isActive = active === n.id;
            return (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-[0.95rem] transition-colors duration-300 ${
                    isActive ? "text-sage" : "text-ivory/85 hover:text-sage"
                  }`}
                >
                  {n.si}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-sage transition-transform duration-500 ${isActive ? "scale-x-100" : "scale-x-0"}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={telHref(primaryPhone)}
            className="inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2.5 text-sm font-semibold text-forest transition-all duration-300 hover:bg-sage-soft hover:shadow-[0_0_0_4px_rgba(145,168,92,0.25)]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline en-sans">Call Now</span>
            <span className="sr-only sm:hidden">අමතන්න {primaryPhone.display}</span>
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-sage hover:text-sage xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "මෙනුව වසන්න" : "මෙනුව විවෘත කරන්න"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`leaf-texture absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-forest transition-[opacity,visibility] duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 pb-10 pt-6">
          {navItems.map((n, i) => (
            <li
              key={n.id}
              className={`border-b border-ivory/10 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
            >
              <a
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-baseline justify-between py-4 ${active === n.id ? "text-sage" : "text-ivory"}`}
              >
                <span className="si-display text-2xl font-bold">{n.si}</span>
                <span className="eyebrow text-[0.65rem] text-sage/80">{n.en}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
