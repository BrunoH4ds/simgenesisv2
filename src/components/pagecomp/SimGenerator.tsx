"use client";

import { useState } from "react";
import Image from "next/image";
import {
  generos,
  criaturas,
  idades,
  tracosPorIdade,
  tracosAdultos,
  pets,
  sexoPet,
  idadesPet,
  tracosPet,
} from "@/database/simdata";

import { randomItem, randomMany } from "@/utils/random";
import type { Character } from "@/types/Character";
import SimCarousel from "./Simcarousel";

interface GeneratorProps {
  idade?: string;
  imageSrc?: string;
  imageAlt?: string;

  enablePeople?: boolean;
  enablePets?: boolean;
}

export default function SimGenerator({
  idade = "",
  imageSrc,
  imageAlt = "",
  enablePeople = true,
  enablePets = true,
}: GeneratorProps) {
  const [quantidade, setQuantidade] = useState(1);
  const [personagens, setPersonagens] = useState<Character[]>([]);

  function gerar() {
    console.log("gerando");
    if (!enablePeople) {
      setPersonagens([]);
      return;
    }

    const novos: Character[] = [];

    for (let i = 0; i < quantidade; i++) {
      const idadeFinal = idade || randomItem(idades);

      const listaTracos =
        tracosPorIdade[idadeFinal]?.length > 0
          ? tracosPorIdade[idadeFinal]
          : tracosAdultos;

      // ===== SIM =====
      novos.push({
        genero: randomItem(generos),
        criatura: randomItem(criaturas),
        idade: idadeFinal,
        tracos: randomMany(listaTracos, 3),
      });

      // ===== PET (ITEM SEPARADO) =====
      if (enablePets && Math.random() > 0.5) {
        const tipo = randomItem(pets);

        novos.push({
          tipoPet: tipo,
          sexoPet: randomItem(sexoPet),
          idadePet: randomItem(idadesPet),
          tracosPet: randomMany(tracosPet[tipo], 3),
        });
      }
    }

    setPersonagens(novos);
  }

  return (
    <div className="flex flex-col gap-10">
      {/* CONTROLES */}
      <div className="flex flex-col md:flex-row gap-5">
        <div className="flex flex-col items-center bg-secondary border border-border rounded-xl p-10 md:min-w-[320px] gap-6">
          <span className="text-sm uppercase tracking-widest text-slate-100/90">
            Quantidade
          </span>

          <input
            type="number"
            min={1}
            max={10}
            value={quantidade}
            onChange={(e) =>
              setQuantidade(Math.min(10, Math.max(1, Number(e.target.value))))
            }
            className="w-40 text-center text-7xl font-bold bg-transparent text-slate-50 outline-none border-b-2 border-slate-100/30 focus:border-primary"
          />
          <p className="text-sm text-slate-100/90">
            Máximo de 10 Sims por geração
          </p>
          <button
            onClick={gerar}
            className="w-full rounded-xl bg-primary px-6 py-3 font-semibold text-slate-50 hover:opacity-90 transition"
          >
            Gerar
          </button>
        </div>

        {imageSrc && (
          <div className="relative w-full min-h-80 md:h-auto">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              className="object-cover rounded-xl brightness-75"
            />
          </div>
        )}
      </div>

      {/* RESULTADOS */}
      {enablePeople && personagens.length > 0 && (
        <div className=" transition-opacity duration-300">
          {personagens.length > 0 && <SimCarousel characters={personagens} />}
        </div>
      )}
    </div>
  );
}
