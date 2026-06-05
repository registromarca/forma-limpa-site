import SectionTitle from "@/components/ui/SectionTitle";

export default function AboutSection() {
  return (
    <section id="sobre" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionTitle
              title="Mais do que limpeza, cuidado profissional com ambientes"
              align="left"
            />
            <div className="space-y-4 text-grafite/80 leading-relaxed">
              <p>
                A <strong className="text-grafite">Forma Limpa Gestão, Zelo e Conservação</strong> nasceu
                para oferecer soluções práticas, organizadas e confiáveis para quem precisa manter
                ambientes limpos, funcionais e bem cuidados.
              </p>
              <p>
                Nosso trabalho vai além da execução da limpeza. Atuamos com planejamento, zelo,
                responsabilidade e atenção aos detalhes, ajudando residências, empresas e
                condomínios a terem uma rotina mais leve, organizada e segura.
              </p>
              <p>
                Cada atendimento é pensado de acordo com o perfil do espaço, a frequência
                necessária e as prioridades do cliente.
              </p>
            </div>
          </div>

          <div className="bg-marfim rounded-3xl p-8 md:p-10 border border-grafite/5">
            <blockquote className="text-grafite">
              <div className="text-camel text-5xl font-serif leading-none mb-4">"</div>
              <p className="text-xl md:text-2xl font-semibold leading-snug text-verde-floresta">
                Limpar é importante. Conservar, organizar e cuidar da rotina é o que transforma a
                experiência do ambiente.
              </p>
              <footer className="mt-6">
                <div className="h-0.5 w-12 bg-camel rounded mb-4" />
                <p className="text-grafite/60 text-sm">Forma Limpa Gestão, Zelo e Conservação</p>
              </footer>
            </blockquote>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Residências", value: "✓" },
                { label: "Empresas", value: "✓" },
                { label: "Condomínios", value: "✓" },
                { label: "Eventos", value: "✓" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-grafite/80 text-sm"
                >
                  <span className="w-5 h-5 rounded-full bg-verde-floresta/10 flex items-center justify-center text-verde-floresta text-xs font-bold flex-shrink-0">
                    {item.value}
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
