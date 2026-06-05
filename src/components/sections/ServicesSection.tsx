import SectionTitle from "@/components/ui/SectionTitle";
import ServiceCard from "./ServiceCard";
import { services } from "@/data/services";

export default function ServicesSection() {
  return (
    <section id="servicos" className="bg-marfim py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Soluções para limpeza, conservação e gestão da rotina"
          subtitle="Escolha o serviço ideal para o seu ambiente ou solicite uma proposta personalizada."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
