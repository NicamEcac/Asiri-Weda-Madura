import { Divider } from "./Botanical";

type Props = {
  eyebrow: string;
  title: string;
  id?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  children?: React.ReactNode;
};

export function SectionHeading({ eyebrow, title, id, tone = "light", align = "left", children }: Props) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} data-reveal>
      <p className={`eyebrow ${dark ? "text-sage" : "text-sage-deep"}`}>{eyebrow}</p>
      <h2 id={id} className={`si-display mt-4 text-[2.25rem] font-bold sm:text-5xl lg:text-[3.5rem] ${dark ? "text-ivory" : "text-forest"}`}>
        {title}
      </h2>
      <Divider className={`mt-6 h-5 w-40 ${dark ? "text-sage" : "text-sage"} ${align === "center" ? "mx-auto" : ""}`} />
      {children && <div className={`mt-6 text-[1.05rem] ${dark ? "text-ivory/80" : "text-ink/80"}`}>{children}</div>}
    </div>
  );
}
