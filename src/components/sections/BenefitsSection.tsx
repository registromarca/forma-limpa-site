import SectionTitle from "@/components/ui/SectionTitle";
import { benefits } from "@/data/benefits";

const iconMap: Record<string, string> = {
  target: "🎯",
  "check-circle": "✅",
  shield: "🛡️",
  clipboard: "📋",
  sparkles: "✨",
  "calendar-check": "📅",
};

export default function BenefitsSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Por que escolher a Forma Limpa?"
          subtitle="Porque cuidar de um ambiente exige mais do que execução. Exige confiança, padrão e responsabilidade."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="group p-6 rounded-2xl border border-grafite/8 hover:border-verde-floresta/30 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-verde-floresta/8 flex items-center justify-center text-2xl mb-4 group-hover:bg-verde-floresta/15 transition-colors">
                {iconMap[benefit.icon] ?? "⭐"}
              </div>
              <h3 className="font-bold text-grafite text-base mb-2">{benefit.title}</h3>
              <p className="text-grafite/70 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
