import Benefits from "@/components/home/benefit";
import CTASection from "@/components/home/Cta";
import Hero from "@/components/home/hero";
import {
  IconUsers,
  IconBabyCarriage,
  IconPaw,
  IconAdjustments,
} from "@tabler/icons-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* HERO */}
      <Hero
        title={
          <>
            Gere Sims Aleatórios por{" "}
            <span className="text-primary">Categoria</span>
          </>
        }
        description="Crie Sims e famílias do The Sims de forma totalmente aleatória. 
        Escolha entre abas como Pessoas, Crianças e Animais para gerar traços, humor, 
        gênero e comportamentos únicos — tudo isso sem alterar a aparência."
        imageSrc="/familly.png"
        imageAlt="Família do The Sims"
        showScrollIndicator
        buttons={[
          { label: "Começar Geração", href: "/familias" },
          {
            label: "Como Funciona",
            href: "/sobre",
            variant: "secondary",
          },
        ]}
      />

      {/* BENEFÍCIOS / FEATURES */}
      <Benefits
        title={
          <>
            Como funciona o <span className="text-primary">gerador</span>?
          </>
        }
        items={[
          {
            icon: IconUsers,
            title: "Pessoas",
            description:
              "Gere Sims adultos com traços, gênero, humor e comportamentos totalmente aleatórios.",
          },
          {
            icon: IconBabyCarriage,
            title: "Crianças",
            description:
              "Crie crianças com traços e humores próprios, ideais para histórias familiares.",
          },
          {
            icon: IconPaw,
            title: "Animais",
            description:
              "Gere animais com personalidades e comportamentos únicos.",
          },
          {
            icon: IconAdjustments,
            title: "Aparência Preservada",
            description:
              "O gerador não altera aparência, apenas características internas dos Sims.",
          },
        ]}
      />

      {/* CTA */}
      <CTASection
        title={
          <>
            Escolha uma aba e{" "}
            <span className="text-primary">comece a gerar</span>
          </>
        }
        description="Selecione Pessoas, Crianças ou Animais e crie combinações únicas para suas histórias no The Sims."
        buttonLabel="Abrir Gerador"
        buttonHref="/familias"
      />
    </div>
  );
}
