import Image from "next/image";

type Props = {
  variant?: "sage" | "ivory";
  size?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
};

/** Official Asiri Weda Medura mark (generated from /assets/asiri logo.png). */
export function Logo({ variant = "sage", size = 48, className, priority, alt = "ආසිරි වෙද මැදුර ලාංඡනය – Asiri Weda Medura logo" }: Props) {
  return (
    <Image
      src={`/assets/logo/asiri-logo-${variant}.png`}
      width={size}
      height={size}
      alt={alt}
      priority={priority}
      className={className}
      sizes={`${size}px`}
    />
  );
}
