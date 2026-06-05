import type { Audience } from "@/types/audience";

export const audiences: Audience[] = [
  {
    id: "residencias",
    title: "Para residências",
    description:
      "Para quem deseja manter a casa limpa, organizada e mais leve no dia a dia, com serviços pontuais ou recorrentes.",
    services: [
      "Limpeza residencial",
      "Limpeza para mudança",
      "Organização de ambientes",
      "Limpeza pós-obra",
      "Limpeza para eventos em casa",
    ],
    ctaLabel: "Ver soluções residenciais",
    icon: "home",
  },
  {
    id: "empresas",
    title: "Para empresas",
    description:
      "Para negócios que precisam manter seus espaços limpos, bem apresentados e alinhados à imagem profissional da marca.",
    services: [
      "Limpeza comercial",
      "Conservação contínua",
      "Gestão da rotina",
      "Equipe terceirizada",
      "Apoio operacional",
    ],
    ctaLabel: "Ver soluções para empresas",
    icon: "building",
  },
  {
    id: "condominios",
    title: "Para condomínios",
    description:
      "Para áreas comuns que exigem zelo, frequência, conservação e atenção constante à experiência de moradores e visitantes.",
    services: [
      "Conservação de ambientes",
      "Zeladoria",
      "Limpeza de áreas comuns",
      "Gestão de rotina",
      "Equipe terceirizada",
    ],
    ctaLabel: "Ver soluções para condomínios",
    icon: "building2",
  },
  {
    id: "eventos",
    title: "Para eventos",
    description:
      "Para quem precisa preparar, manter ou entregar um espaço limpo antes, durante ou depois de uma ocasião importante.",
    services: [
      "Limpeza pré-evento",
      "Manutenção durante o evento",
      "Limpeza pós-evento",
      "Apoio em áreas comuns",
    ],
    ctaLabel: "Ver soluções para eventos",
    icon: "calendar",
  },
];
