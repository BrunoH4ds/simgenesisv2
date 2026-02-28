"use client";

import Link from "next/link";
import Image from "next/image";
import { IconCaretDownFilled } from "@tabler/icons-react";

interface HeroButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface HeroProps {
  title: React.ReactNode;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  buttons?: HeroButton[];
  showScrollIndicator?: boolean;
  minHeight?: string;
}

export default function Hero({
  title,
  description,
  imageSrc,
  imageAlt = "",
  buttons = [],
  showScrollIndicator = false,
  minHeight = "calc(100vh - 97px)",
}: HeroProps) {
  return (
    <section
      className="relative flex items-center justify-center text-center overflow-hidden"
      style={{ minHeight }}
    >
      {/* Imagem de fundo */}
      {imageSrc && (
        <div className="absolute max-w-full max-h-full inset-0 z-10">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      {/* Overlay (fica ACIMA da imagem) */}
      <div className="absolute inset-0 bg-black/50 z-20" />

      {/* Conteúdo */}
      <div className="relative z-30 max-w-6xl px-6 flex flex-col md:flex-row gap-12 items-center">
        <div className="text-center md:text-left space-y-6 md:w-3/5">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-50 drop-shadow">
            {title}
          </h1>

          <p className="text-lg text-slate-100/90">{description}</p>

          <div className="flex gap-4 mt-6 justify-center md:justify-start">
            {buttons.map((btn, index) => (
              <Link key={index} href={btn.href}>
                <button
                  className={`
              font-semibold px-6 py-3 rounded-lg transition-colors backdrop-blur-sm
              ${
                btn.variant === "secondary"
                  ? "border border-white/30 bg-white/10 hover:bg-white/20 text-slate-100 cursor-pointer"
                  : "bg-primary/90 text-slate-900 hover:bg-primary cursor-pointer"
              }
            `}
                >
                  {btn.label}
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      {showScrollIndicator && (
        <div className="absolute bottom-6 left-0 w-full flex justify-center pointer-events-none z-10">
          <IconCaretDownFilled size={42} className="animate-bounce" />
        </div>
      )}
    </section>
  );
}
