import SectionTitle from "@/components/ui/SectionTitle";
import { audiences } from "@/data/audiences";
import { buildWhatsAppUrl } from "@/config/contact";

const iconMap: Record<string, string> = {
  home: "🏠",
  building: "🏢",
  building2: "🏗️",
  calendar: "🎉",
};

export default function AudiencesSection() {
  return (
    <section id="publicos" className="bg-verde-floresta py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Atendimento para diferentes tipos de ambientes"
          subtitle="Soluções personalizadas de acordo com o perfil do seu espaço."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiences.map((audience) => {
            const message = `Olá! Vim pelo site da Forma Limpa. Tenho interesse nas soluções ${audience.title}. Gostaria de solicitar um orçamento.`;
            const url = buildWhatsAppUrl(message);

            return (
              <div
                key={audience.id}
                className="bg-white/10 backdrop-blur-sm border border-marfim/20 rounded-2xl p-6 hover:bg-white/15 transition-colors flex flex-col"
              >
                <div className="text-4xl mb-4">{iconMap[audience.icon] ?? "✨"}</div>
                <h3 className="font-bold text-marfim text-lg mb-2">{audience.title}</h3>
                <p className="text-marfim/70 text-sm leading-relaxed mb-4">
                  {audience.description}
                </p>
                <ul className="space-y-1 mb-6 flex-1">
                  {audience.services.map((s) => (
                    <li key={s} className="text-marfim/60 text-xs flex items-start gap-1.5">
                      <span className="text-camel flex-shrink-0 mt-0.5">›</span>
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-marfim/40 text-marfim text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-marfim hover:text-verde-floresta transition-colors mt-auto"
                >
                  {audience.ctaLabel}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
