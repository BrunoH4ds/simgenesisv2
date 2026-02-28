interface SectionHeaderProps {
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  maxWidth?: "sm" | "md" | "lg" | "xl";
  titleSize?: "sm" | "md" | "lg";
}

export default function SectionHeader({
  title,
  description,
  align = "left",
  maxWidth = "md",
  titleSize = "lg",
}: SectionHeaderProps) {
  const alignClass =
    align === "center" ? "text-center items-center" : "text-left";

  const widthClass = {
    sm: "max-w-xl",
    md: "max-w-2xl",
    lg: "max-w-3xl",
    xl: "max-w-4xl",
  };

  const titleClass = {
    sm: "text-2xl md:text-3xl",
    md: "text-3xl md:text-4xl",
    lg: "text-4xl md:text-5xl",
  };

  return (
    <div className={`flex flex-col ${alignClass} ${widthClass[maxWidth]} mb-10`}>
      <h1 className={`${titleClass[titleSize]} font-bold text-slate-50 mb-4`}>
        {title}
      </h1>

      {description && (
        <p className="text-slate-100/90 text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
