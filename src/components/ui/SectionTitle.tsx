type SectionTitleProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionTitleProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";
  const titleColor = light ? "text-marfim" : "text-grafite";
  const subtitleColor = light ? "text-marfim/80" : "text-grafite/70";
  const barColor = light ? "bg-camel" : "bg-camel";

  return (
    <div className={`${alignClass} mb-12`}>
      <div
        className={`inline-block h-1 w-12 rounded-full ${barColor} mb-4`}
      />
      <h2
        className={`text-3xl md:text-4xl font-bold ${titleColor} leading-tight`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg ${subtitleColor} max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
