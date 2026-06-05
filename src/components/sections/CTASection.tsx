import Button from "@/components/ui/Button";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function CTASection() {
  return (
    <section className="bg-verde-floresta py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block h-1 w-12 rounded-full bg-camel mb-6" />
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-marfim leading-tight">
          Seu ambiente pode estar mais limpo, organizado e bem cuidado sem complicação
        </h2>
        <p className="mt-6 text-lg text-marfim/80 leading-relaxed">
          Se você precisa de ajuda para manter sua casa, empresa, condomínio ou espaço
          comercial em ordem, a Forma Limpa pode montar uma solução sob medida para sua rotina.
        </p>
        <p className="mt-2 text-marfim/60">
          Atendemos demandas pontuais e recorrentes, sempre com foco em cuidado, organização,
          conservação e tranquilidade.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="#orcamento" size="lg" variant="secondary">
            Solicitar orçamento agora
          </Button>
          <WhatsAppButton
            label="Falar no WhatsApp"
            className="text-base px-8 py-4 rounded-xl"
          />
        </div>

        <p className="mt-6 text-marfim/50 text-sm">
          O atendimento começa pelo WhatsApp. Conte sua necessidade e receba uma orientação
          sobre o melhor serviço para o seu caso.
        </p>
      </div>
    </section>
  );
}
