import SectionHeader from "@/components/pagecomp/SectionHeader";
import SimGenerator from "@/components/pagecomp/SimGenerator";

export default function AnimaisPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <SectionHeader
        title={
          <>
            Gerador de <span className="text-primary">Animais</span>
          </>
        }
        description="Gere pets aleatórios com temperamento, energia, comportamento e humor,
        prontos para fazer parte da sua família Sim."
      />

      <SimGenerator imageSrc="/familly.png" imageAlt="Familia" enablePeople={false}/>
    </section>
  );
}
