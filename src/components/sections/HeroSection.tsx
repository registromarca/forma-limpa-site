import Image from "next/image";
import Button from "@/components/ui/Button";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const badges = [
  "Atendimento sob medida",
  "Pontuais e recorrentes",
  "Residências, empresas e condomínios",
  "Orçamento pelo WhatsApp",
];

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="bg-verde-floresta pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden"
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-marfim blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-camel blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl">
          {/* Logo mobile — visível apenas quando header some na rolagem */}
          <div className="mb-8 flex justify-start">
            <Image
              src="/logos/FL-lockup-horizontal-escuro.svg"
              alt="Forma Limpa"
              width={200}
              height={54}
              className="h-12 w-auto opacity-90"
              priority
            />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-marfim leading-tight">
            Gestão, zelo e conservação para ambientes sempre bem cuidados
          </h1>

          <p className="mt-6 text-lg md:text-xl text-marfim/80 leading-relaxed max-w-2xl">
            A Forma Limpa oferece soluções profissionais de limpeza, organização,
            conservação e apoio à rotina para residências, empresas, condomínios e
            espaços comerciais.
          </p>

          <p className="mt-3 text-base text-marfim/60">
            Atendimentos pontuais ou recorrentes, com planejamento,
            responsabilidade e cuidado em cada detalhe.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#orcamento" size="lg" variant="secondary">
              Solicitar orçamento
            </Button>
            <Button href="#servicos" size="lg" variant="ghost">
              Conhecer serviços
            </Button>
          </div>

          {/* Badges */}
          <div className="mt-12 flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 border border-marfim/30 text-marfim/80 text-sm px-3.5 py-1.5 rounded-full"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-camel flex-shrink-0" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
