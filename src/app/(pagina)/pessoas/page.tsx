import SectionHeader from "@/components/pagecomp/SectionHeader";
import SimGenerator from "@/components/pagecomp/SimGenerator";

export default function PessoasPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <SectionHeader
        title={
          <>
            Gerador de <span className="text-primary">Pessoas</span>
          </>
        }
        description="Gere Sims aleatórios com diferentes gêneros, traços de personalidade, aspirações e humores. Tudo pronto para criar histórias únicas."
      />

      <SimGenerator imageSrc="/familly.png" imageAlt="Familia" />
    </section>
  );
}
