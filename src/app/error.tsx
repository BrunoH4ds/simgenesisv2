"use client";

import { IconAlertTriangle } from "@tabler/icons-react";

export default function Error({ error }: { error: Error }) {
  console.error(error);

  return (
    <div className="flex flex-col gap-5 md:flex-row md:gap-20 items-center justify-center h-screen px-4 text-center transition-all duration-300">
      <IconAlertTriangle
        size={200}
        stroke={0.8}
        className="text-primary mb-4"
      />
      <div className="flex flex-col">
        <h2 className="text-3xl font-bold mb-2 text-error">
          Oops! Algo deu errado.
        </h2>

        <p className="max-w-md mb-6 text-slate-100/90">
          {error.message || "Erro desconhecido"}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="px-5 py-2 bg-primary rounded-lg hover:bg-primary-hover text-slate-50 transition cursor-pointer"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}
