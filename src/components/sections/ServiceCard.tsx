import type { Service } from "@/types/service";
import { buildWhatsAppUrl } from "@/config/contact";

type ServiceCardProps = {
  service: Service;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const message = `Olá! Vim pelo site da Forma Limpa e tenho interesse no serviço: ${service.title}. Gostaria de solicitar um orçamento.`;
  const url = buildWhatsAppUrl(message);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-grafite/5 flex flex-col hover:shadow-md transition-shadow group">
      <h3 className="font-bold text-grafite text-lg mb-2 group-hover:text-verde-floresta transition-colors">
        {service.title}
      </h3>
      <p className="text-grafite/70 text-sm leading-relaxed mb-4">
        {service.description}
      </p>

      <div className="mb-4">
        <p className="text-xs font-semibold text-grafite/50 uppercase tracking-wide mb-2">
          Pode incluir
        </p>
        <ul className="space-y-1">
          {service.includes.slice(0, 3).map((item) => (
            <li key={item} className="text-sm text-grafite/70 flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-camel flex-shrink-0 mt-1.5" />
              {item}
            </li>
          ))}
          {service.includes.length > 3 && (
            <li className="text-sm text-grafite/50 pl-3.5">
              + {service.includes.length - 3} item{service.includes.length - 3 > 1 ? "s" : ""}
            </li>
          )}
        </ul>
      </div>

      <div className="mt-auto">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center w-full gap-2 bg-verde-floresta text-marfim rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-[#0a2e2d] transition-colors"
        >
          {service.ctaLabel}
        </a>
      </div>
    </div>
  );
}
