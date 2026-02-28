import Image from "next/image";
import type { Character } from "@/types/Character";

interface SimCardProps {
  sim: Character;
  index?: number;
}

export default function SimCard({ sim, index }: SimCardProps) {
  const imagem = sim.criatura
    ? `/images/sims/${sim.criatura.toLowerCase()}.png`
    : sim.tipoPet
      ? `/images/pets/${sim.tipoPet.toLowerCase()}.png`
      : "/images/default.png";

  const nome = sim.criatura || sim.tipoPet;
  const generoSexo = sim.genero || sim.sexoPet;
  const idadeFinal = sim.idade || sim.idadePet;
  const tracosFinais = sim.tracos?.length ? sim.tracos : sim.tracosPet;

  return (
    <div className="w-full min-h-[320px] rounded-xl border border-border bg-secondary shadow-md flex overflow-hidden p-5">
      {/* IMAGEM (1/3 da largura, 100% altura) */}
      <div className="relative w-1/3">
        <Image
          src={"/familly.png"}
          alt={nome ?? "Personagem"}
          fill
          className="object-cover"
        />
      </div>
      {/* CONTEÚDO */}
      <div className="flex-1 p-5 flex flex-col gap-3">
        <div className="flex justify-between gap-5">
          {/* NOME */}
          {(nome || generoSexo) && (
            <h3 className="text-2xl font-bold text-slate-50 leading-tight">
              {nome}
              {generoSexo && (
                <span className="text-slate-100/70"> • {generoSexo}</span>
              )}
            </h3>
          )}

          {/* INDEX */}
          {index !== undefined && (
            <span className="px-2 py-1 text-xl rounded-xl bg-primary/80 text-white font-medium">
              #{index + 1}
            </span>
          )}
        </div>
        {/* IDADE */}
        {idadeFinal && (
          <span className="w-fit px-3 py-1 text-sm rounded-md bg-primary/80 text-white font-semibold">
            {idadeFinal}
          </span>
        )}

        {/* TRAÇOS */}
        {tracosFinais?.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tracosFinais.map((traco, i) => (
              <span
                key={i}
                className="text-sm bg-secondary border border-border text-slate-50 px-3 py-1 rounded-full"
              >
                {traco}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
