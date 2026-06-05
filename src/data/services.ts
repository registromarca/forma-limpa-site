import type { Service } from "@/types/service";

export const services: Service[] = [
  {
    id: "limpeza-residencial",
    title: "Limpeza Residencial Programada",
    description:
      "Serviço ideal para casas e apartamentos que precisam de limpeza de manutenção, organização básica e cuidado recorrente.",
    includes: [
      "Limpeza de pisos e superfícies",
      "Banheiros, cozinha, quartos e áreas sociais",
      "Remoção de poeira",
      "Organização básica dos ambientes",
      "Higienização de áreas de uso diário",
    ],
    idealFor: ["Casas", "Apartamentos", "Famílias", "Pessoas com rotina corrida"],
    category: "residential",
    ctaLabel: "Quero limpeza residencial",
  },
  {
    id: "limpeza-comercial",
    title: "Limpeza Comercial e Corporativa",
    description:
      "Serviço para manter empresas, lojas, clínicas, escritórios e espaços comerciais limpos, organizados e bem apresentados.",
    includes: [
      "Limpeza de recepção e salas de atendimento",
      "Banheiros e copa",
      "Áreas comuns e mesas",
      "Manutenção da apresentação do ambiente",
    ],
    idealFor: ["Escritórios", "Clínicas", "Lojas", "Coworkings", "Studios"],
    category: "commercial",
    ctaLabel: "Quero limpeza comercial",
  },
  {
    id: "conservacao-continua",
    title: "Conservação Contínua de Ambientes",
    description:
      "Serviço recorrente para manter espaços sempre limpos, funcionais e organizados ao longo da semana.",
    includes: [
      "Rotina de limpeza de manutenção",
      "Organização de áreas comuns",
      "Verificação de banheiros e copas",
      "Apoio na conservação da aparência do ambiente",
    ],
    idealFor: ["Empresas", "Condomínios", "Clínicas", "Espaços com circulação frequente"],
    category: "condominium",
    ctaLabel: "Quero conservação contínua",
  },
  {
    id: "gestao-rotina",
    title: "Gestão de Rotina de Limpeza",
    description:
      "Serviço voltado para quem precisa de organização, checklist, frequência e acompanhamento da limpeza.",
    includes: [
      "Planejamento da rotina",
      "Definição de frequência e checklist por ambiente",
      "Controle de materiais e insumos",
      "Acompanhamento de qualidade",
    ],
    idealFor: ["Empresas", "Condomínios", "Escritórios", "Espaços comerciais"],
    category: "operational",
    ctaLabel: "Quero gestão da rotina",
  },
  {
    id: "limpeza-pos-obra",
    title: "Limpeza Pós-Obra",
    description:
      "Serviço para preparar imóveis recém-reformados ou recém-construídos para uso, entrega, venda ou locação.",
    includes: [
      "Remoção de poeira pós-obra",
      "Limpeza de pisos, banheiros e cozinha",
      "Remoção de sujeiras superficiais da reforma",
      "Preparação do ambiente para uso",
    ],
    idealFor: ["Casas reformadas", "Apartamentos novos", "Salas comerciais", "Imóveis para entrega"],
    category: "residential",
    ctaLabel: "Quero limpeza pós-obra",
  },
  {
    id: "limpeza-mudanca",
    title: "Limpeza para Mudança",
    description:
      "Serviço ideal para quem está entrando ou saindo de um imóvel e precisa deixá-lo limpo e pronto para uma nova etapa.",
    includes: [
      "Limpeza antes da entrada no imóvel",
      "Limpeza para entrega de imóvel alugado",
      "Limpeza de armários, pisos, banheiros e cozinha",
      "Organização inicial",
    ],
    idealFor: ["Mudança residencial", "Entrada em imóvel novo", "Saída de imóvel alugado"],
    category: "residential",
    ctaLabel: "Quero limpeza para mudança",
  },
  {
    id: "limpeza-eventos",
    title: "Limpeza para Eventos",
    description:
      "Apoio de limpeza antes, durante ou depois de eventos, garantindo que o espaço esteja adequado para receber convidados.",
    includes: [
      "Preparação do espaço antes do evento",
      "Manutenção durante o evento",
      "Limpeza pós-evento",
      "Banheiros, áreas comuns e salão",
    ],
    idealFor: ["Confraternizações", "Festas familiares", "Eventos corporativos", "Chácara ou área gourmet"],
    category: "event",
    ctaLabel: "Quero limpeza para evento",
  },
  {
    id: "zeladoria",
    title: "Zeladoria e Apoio Operacional",
    description:
      "Serviço de apoio para ambientes que precisam de cuidado, presença, organização e atenção à rotina.",
    includes: [
      "Apoio em áreas comuns",
      "Verificação de limpeza",
      "Organização de espaços",
      "Comunicação de necessidades de manutenção",
    ],
    idealFor: ["Condomínios", "Empresas", "Clínicas", "Locais com fluxo constante"],
    category: "condominium",
    ctaLabel: "Quero apoio operacional",
  },
  {
    id: "organizacao",
    title: "Organização Funcional de Ambientes",
    description:
      "Serviço complementar para deixar ambientes mais práticos, funcionais e agradáveis para a rotina.",
    includes: [
      "Organização de cozinha e despensa",
      "Organização de armários",
      "Organização de áreas de serviço",
      "Organização de quartos e ambientes de uso diário",
    ],
    idealFor: ["Casas", "Apartamentos", "Famílias", "Ambientes pequenos"],
    category: "residential",
    ctaLabel: "Quero organizar meu ambiente",
  },
  {
    id: "equipe-terceirizada",
    title: "Equipe Terceirizada de Limpeza",
    description:
      "Solução para empresas e condomínios que precisam de profissionais recorrentes, com rotina definida e acompanhamento.",
    includes: [
      "Profissional fixo ou recorrente",
      "Rotina de limpeza programada com checklists",
      "Gestão de frequência",
      "Acompanhamento da qualidade do serviço",
    ],
    idealFor: ["Empresas", "Condomínios", "Clínicas", "Lojas e espaços maiores"],
    category: "commercial",
    ctaLabel: "Quero equipe terceirizada",
  },
];
