"use client";

import { useState } from "react";
import SimCard from "./Simcard";
import type { Character } from "@/types/Character";
import { IconArrowBadgeLeftFilled, IconArrowBadgeRightFilled } from "@tabler/icons-react";

interface SimCarouselProps {
  characters: Character[];
}

export default function SimCarousel({ characters }: SimCarouselProps) {
  const [index, setIndex] = useState(0);

  if (!characters.length) return null;

  function next() {
    setIndex((prev) => (prev + 1) % characters.length);
  }

  function prev() {
    setIndex((prev) => (prev === 0 ? characters.length - 1 : prev - 1));
  }

  return (
    <div className="relative items-center gap-4">
      {/* CARD ATUAL */}
      <div className="w-full transition-all duration-300 ease-in-out">
        <SimCard sim={characters[index]} index={index} />
      </div>

      {/* CONTROLES */}
      <div className="flex gap-4">
        <button
          onClick={prev}
          className="absolute shadow-md left-2 top-1/2 transform -translate-y-1/2 bg-blue-800 text-white p-2 rounded-full hover:bg-blue-700 transition-all"
        >
          <IconArrowBadgeLeftFilled size={38}/>
        </button>

        <span className="text-sm text-slate-100/70">
          {index + 1} / {characters.length}
        </span>

        <button
          onClick={next}
          className="absolute z-50 shadow-md right-2 top-1/2 transform -translate-y-1/2 bg-blue-800 text-white p-2 rounded-full hover:bg-blue-700 transition-all"
        >
          <IconArrowBadgeRightFilled size={38}/>
        </button>
      </div>
    </div>
  );
}
