import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Forma Limpa Gestão | Limpeza, Zelo e Conservação de Ambientes",
  description:
    "Soluções profissionais de limpeza, conservação, organização, zeladoria e gestão de rotina para residências, empresas, condomínios e espaços comerciais.",
  keywords: [
    "limpeza residencial",
    "limpeza comercial",
    "limpeza pós-obra",
    "conservação de ambientes",
    "gestão de limpeza",
    "zeladoria",
    "limpeza para condomínios",
    "limpeza para empresas",
    "organização de ambientes",
    "terceirização de limpeza",
    "limpeza recorrente",
    "limpeza programada",
    "apoio operacional",
  ],
  openGraph: {
    title: "Forma Limpa Gestão | Limpeza, Zelo e Conservação de Ambientes",
    description:
      "Soluções profissionais de limpeza, conservação e gestão de rotina para residências, empresas, condomínios e espaços comerciais.",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
