import { TablerIcon } from "@tabler/icons-react";

interface BenefitItem {
  icon: TablerIcon;
  title: string;
  description: string;
}

interface BenefitsProps {
  title?: React.ReactNode;
  items: BenefitItem[];
  columns?: 2 | 3 | 4;
  bordered?: boolean;
  sectionBordered?: boolean;
}

export default function Benefits({
  title,
  items,
  columns = 4,
  bordered = true,
  sectionBordered = true,
}: BenefitsProps) {
  const gridCols = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 md:grid-cols-4",
  };

  return (
    <section
      className={`
        bg-secondary/60
        ${sectionBordered ? "border-y border-border py-16 px-6" : "py-16 px-6"}
      `}
    >
      {title && (
        <h2 className="text-4xl font-bold mb-12 text-slate-50">{title}</h2>
      )}

      <div className={`mx-auto grid gap-10 ${gridCols[columns]}`}>
        {items.map((item, index) => (
          <div
            key={index}
            className={`
              flex flex-col items-center gap-4
              bg-secondary
              rounded-xl
              p-6
              transition
              ${bordered ? "border border-border hover:shadow" : ""}
            `}
          >
            <item.icon size={48} className="text-primary" />

            <h3 className="font-semibold text-lg text-slate-50">
              {item.title}
            </h3>

            <p className="text-sm text-slate-100/90 text-center">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
