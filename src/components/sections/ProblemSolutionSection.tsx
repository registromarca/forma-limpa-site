import SectionTitle from "@/components/ui/SectionTitle";

const problems = [
  {
    icon: "⏱️",
    title: "Falta de tempo",
    description:
      "Para quem precisa manter tudo em ordem, mas não consegue cuidar da rotina sozinho.",
  },
  {
    icon: "📋",
    title: "Falta de padrão",
    description:
      "Para ambientes que até são limpos, mas não mantêm frequência, checklist ou qualidade constante.",
  },
  {
    icon: "🤝",
    title: "Falta de confiança",
    description:
      "Para quem busca profissionais responsáveis, atendimento organizado e comunicação clara.",
  },
  {
    icon: "🏢",
    title: "Alta circulação",
    description:
      "Para empresas, condomínios e espaços comerciais que precisam estar sempre apresentáveis.",
  },
];

export default function ProblemSolutionSection() {
  return (
    <section className="bg-marfim py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Seu ambiente precisa de cuidado, rotina e confiança?"
          subtitle="Manter um espaço limpo e bem conservado exige tempo, organização e atenção aos detalhes. A Forma Limpa resolve esse problema com serviços planejados de limpeza, conservação e apoio operacional."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-grafite/5 hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-grafite text-lg mb-2">{item.title}</h3>
              <p className="text-grafite/70 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-grafite/80 text-lg font-medium max-w-2xl mx-auto">
            A Forma Limpa organiza a rotina de cuidado para que você tenha mais{" "}
            <span className="text-verde-floresta font-semibold">tranquilidade</span> e{" "}
            <span className="text-verde-floresta font-semibold">menos preocupação</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
