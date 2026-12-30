import React from "react";
import Image from "next/image";

interface BrayonLogoProps {
  /** Visual size preset suited for navbar, mobile drawer, footer, or admin headers */
  size?: "sm" | "md" | "lg";
  /** Preload icon image (use true in header Navbar) */
  priority?: boolean;
  /** Optional variant for light backgrounds */
  variant?: "dark" | "light";
  className?: string;
}

const SIZE_MAP = {
  sm: {
    icon: 30,
    gap: "gap-2",
    wordmark: "text-[16px]",
    sub: "text-[6.5px]",
    subMt: "mt-[2px]",
  },
  md: {
    icon: 38,
    gap: "gap-2",
    wordmark: "text-[20px]",
    sub: "text-[7.5px]",
    subMt: "mt-[3px]",
  },
  lg: {
    icon: 44,
    gap: "gap-2.5",
    wordmark: "text-[23px]",
    sub: "text-[8.5px]",
    subMt: "mt-[3px]",
  },
} as const;

const SUB_LETTERS = "TECHNOLOGIES".split("");

export function BrayonLogo({
  size = "md",
  priority = false,
  variant = "dark",
  className = "",
}: BrayonLogoProps) {
  const s = SIZE_MAP[size];
  const primaryText = variant === "dark" ? "text-white" : "text-[#0A1128]";
  const subText = variant === "dark" ? "text-slate-300/85" : "text-slate-600";

  return (
    <span
      className={`inline-flex items-center ${s.gap} select-none whitespace-nowrap ${className}`}
    >
      {/* Official BRAYON Ribbon-B brand mark (256x256 square, transparent) */}
      <Image
        src="/brayon-icon-square.png"
        alt=""
        width={s.icon}
        height={s.icon}
        priority={priority}
        className="shrink-0 object-contain"
        aria-hidden="true"
      />

      {/* Crisp aligned wordmark matching official brayon-logo-showcase.png */}
      <span className="inline-flex flex-col justify-center leading-none">
        <span
          className={`font-sans font-extrabold ${s.wordmark} tracking-[0.07em] leading-none ${primaryText}`}
        >
          BR
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-sky-400 to-blue-600">
            A
          </span>
          YON
        </span>
        <span
          className={`${s.subMt} w-full flex items-center justify-between ${s.sub} font-medium leading-none uppercase ${subText}`}
          aria-hidden="true"
        >
          {SUB_LETTERS.map((ch, idx) => (
            <span key={idx}>{ch}</span>
          ))}
        </span>
      </span>
      <span className="sr-only">BRAYON Technologies</span>
    </span>
  );
}

export default BrayonLogo;
