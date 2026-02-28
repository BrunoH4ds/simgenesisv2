import Image from "next/image";

interface InfoItem {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  reverse?: boolean;
  extraContent?: React.ReactNode;
}

interface InfoSectionProps {
  items: InfoItem[];
  background?: boolean;
}

export default function InfoSection({
  items,
  background = false,
}: InfoSectionProps) {
  return (
    <section
      className={`
        ${background ? "bg-secondary border border-border" : ""}
        rounded-2xl
        px-6 py-14
        space-y-16
      `}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className={`
            flex flex-col
            ${item.reverse ? "lg:flex-row-reverse" : "lg:flex-row"}
            gap-12
            items-center
            max-w-6xl
            mx-auto
          `}
        >
          {/* Imagem */}
          <div className="relative w-full lg:w-[480px] h-[280px] lg:h-[380px] rounded-xl overflow-hidden shadow">
            <Image
              src={item.imageSrc}
              alt={item.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </div>

          {/* Texto */}
          <div className="flex flex-col lg:w-2/3 gap-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-50">
              {item.title}
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-slate-100/90 leading-relaxed">
              {item.description}
            </p>

            {item.extraContent && (
              <div className="mt-4">{item.extraContent}</div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
