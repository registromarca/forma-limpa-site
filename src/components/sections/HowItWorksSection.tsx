import SectionTitle from "@/components/ui/SectionTitle";

const steps = [
  {
    number: 1,
    title: "Você conta o que precisa",
    description:
      "O cliente informa o tipo de ambiente, localização, tamanho aproximado, serviço desejado e frequência.",
  },
  {
    number: 2,
    title: "Entendemos a rotina do espaço",
    description:
      "A Forma Limpa avalia se a necessidade é pontual, recorrente, residencial, comercial, condominial ou operacional.",
  },
  {
    number: 3,
    title: "Indicamos o melhor formato",
    description:
      "Com base nas informações, sugerimos o serviço, frequência, equipe e escopo mais adequados.",
  },
  {
    number: 4,
    title: "Enviamos a proposta",
    description:
      "O cliente recebe uma proposta personalizada, com as informações necessárias para contratação.",
  },
  {
    number: 5,
    title: "Organizamos a execução",
    description:
      "Após o aceite, alinhamos data, horário, prioridades, observações e orientações do atendimento.",
  },
  {
    number: 6,
    title: "Cuidamos do ambiente",
    description:
      "A equipe realiza o serviço com zelo, atenção aos detalhes e compromisso com o padrão combinado.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-marfim py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Como funciona o atendimento"
          subtitle="Um processo simples para entender sua necessidade e indicar a melhor solução."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.number} className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-verde-floresta flex items-center justify-center text-marfim font-bold text-sm">
                {step.number}
              </div>
              <div>
                <h3 className="font-bold text-grafite mb-1">{step.title}</h3>
                <p className="text-grafite/70 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
