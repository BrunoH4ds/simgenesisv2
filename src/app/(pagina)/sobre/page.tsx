import InfoSection from "@/components/Optional/Info";
import StepsSection from "@/components/Optional/Step";

export default function SobrePage() {
  return (
    <div className="flex flex-col gap-10 max-w-7xl mx-auto px-6 py-10">
      <StepsSection
        title="Como funciona?"
        steps={[
          {
            number: "1",
            title: "Selecione a quantidade",
            text: "Escolha quantos Sims deseja gerar por vez, com um limite máximo de 10 por geração.",
          },
          {
            number: "2",
            title: "Acesse os resultados",
            text: "Visualize os Sims gerados com traços, humores, gênero e características únicas.",
          },
          {
            number: "3",
            title: "Crie no jogo",
            text: "Abra o The Sims e utilize os resultados para criar seus Sims e famílias dentro do jogo.",
          },
        ]}
      />
      <InfoSection
        background
        items={[
          {
            imageSrc: "/Projeto.png",
            imageAlt: "Projeto SimGenesis",
            title: "Sobre o SimGenesis",
            description:
              "O SimGenesis é um gerador de Sims para The Sims que cria automaticamente pessoas, crianças e animais com traços, humores e características aleatórias, permitindo a criação de histórias únicas sem interferir na aparência dos personagens.",
          },
          {
            imageSrc: "/images/julia-dev.jpg",
            imageAlt: "Julia Baptista - Criadora do SimGenesis",
            title: "Julia Baptista — Idealizadora do projeto",
            description:
              "Julia é a criadora da ideia original do SimGenesis e desenvolveu a primeira versão do projeto em Python, estabelecendo a base lógica de geração aleatória de Sims e suas características.",
            reverse: true,
            extraContent: (
              <div className="flex gap-5">
                <a
                  href="https://github.com/JuliaBaptistaAlmeida"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold px-6 py-3 rounded-lg transition-colors backdrop-blur-sm bg-zinc-900/80 text-slate-50 hover:bg-zinc-900 cursor-pointer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/juliabaptistaalmeida/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold px-6 py-3 rounded-lg transition-colors backdrop-blur-sm bg-blue-700/80 text-slate-50 hover:bg-blue-700 cursor-pointer"
                >
                  Linkdin
                </a>
              </div>
            ),
          },
          {
            imageSrc: "/images/bruno-dev.jpg",
            imageAlt: "Bruno Henrique - Desenvolvedor Web",
            title: "Bruno Henrique — Desenvolvedor da versão web",
            description:
              "Bruno é responsável pelo desenvolvimento da segunda versão do SimGenesis, trazendo o projeto para a web com uma interface moderna, acessível e preparada para evolução contínua.",
            extraContent: (
              <div className="flex gap-5">
                <a
                  href="https://github.com/BrunoH4ds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold px-6 py-3 rounded-lg transition-colors backdrop-blur-sm bg-zinc-900/80 text-slate-50 hover:bg-zinc-900 cursor-pointer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/bruno-hads/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold px-6 py-3 rounded-lg transition-colors backdrop-blur-sm bg-blue-700/80 text-slate-50 hover:bg-blue-700 cursor-pointer"
                >
                  Linkdin
                </a>
                <a
                  href="https://www.instagram.com/bruno_h4ds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold px-6 py-3 rounded-lg transition-colors backdrop-blur-sm bg-pink-600/90 text-slate-50 hover:bg-pink-600 cursor-pointer"
                >
                  Instagram
                </a>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
