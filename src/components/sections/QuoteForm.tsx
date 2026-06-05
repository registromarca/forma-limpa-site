"use client";

import { useState } from "react";
import { buildWhatsAppUrl } from "@/config/contact";
import type { QuoteFormData } from "@/types/form";
import SectionTitle from "@/components/ui/SectionTitle";

const initialForm: QuoteFormData = {
  name: "",
  whatsapp: "",
  email: "",
  location: "",
  clientType: "",
  service: "",
  frequency: "",
  spaceSize: "",
  contactTime: "",
  message: "",
};

const clientTypes = ["Residencial", "Empresa", "Condomínio", "Evento", "Outro"];
const serviceOptions = [
  "Limpeza residencial",
  "Limpeza comercial",
  "Conservação contínua",
  "Gestão de rotina de limpeza",
  "Limpeza pós-obra",
  "Limpeza para mudança",
  "Limpeza para eventos",
  "Zeladoria e apoio operacional",
  "Organização de ambientes",
  "Equipe terceirizada",
  "Ainda não sei",
];
const frequencyOptions = [
  "Pontual",
  "Semanal",
  "Quinzenal",
  "Mensal",
  "Recorrente",
  "Ainda não sei",
];

export default function QuoteForm() {
  const [form, setForm] = useState<QuoteFormData>(initialForm);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá, vim pelo site da Forma Limpa e gostaria de solicitar um orçamento.

Nome: ${form.name}
WhatsApp: ${form.whatsapp}
Cidade/bairro: ${form.location}
Tipo de cliente: ${form.clientType}
Serviço desejado: ${form.service}
Frequência: ${form.frequency}
Tamanho aproximado do espaço: ${form.spaceSize}
Melhor horário para contato: ${form.contactTime}${form.email ? `\nE-mail: ${form.email}` : ""}${form.message ? `\nMensagem: ${form.message}` : ""}`;

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  const labelClass = "block text-sm font-semibold text-grafite mb-1.5";
  const inputClass =
    "w-full rounded-xl border border-grafite/20 bg-marfim px-4 py-3 text-grafite text-sm placeholder-grafite/40 focus:outline-none focus:ring-2 focus:ring-verde-floresta/40 focus:border-verde-floresta transition-all";

  return (
    <section id="orcamento" className="bg-white py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Solicite seu orçamento"
          subtitle="Preencha as informações abaixo e fale com a Forma Limpa pelo WhatsApp."
        />

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className={labelClass}>
                Nome <span className="text-camel">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Seu nome completo"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="whatsapp" className={labelClass}>
                WhatsApp <span className="text-camel">*</span>
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                required
                value={form.whatsapp}
                onChange={handleChange}
                placeholder="(11) 99999-9999"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="email" className={labelClass}>
                E-mail <span className="text-grafite/40 font-normal">(opcional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="seu@email.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="location" className={labelClass}>
                Cidade e bairro <span className="text-camel">*</span>
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                value={form.location}
                onChange={handleChange}
                placeholder="Ex: São Paulo — Pinheiros"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="clientType" className={labelClass}>
                Tipo de cliente <span className="text-camel">*</span>
              </label>
              <select
                id="clientType"
                name="clientType"
                required
                value={form.clientType}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecione...</option>
                {clientTypes.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="service" className={labelClass}>
                Serviço desejado <span className="text-camel">*</span>
              </label>
              <select
                id="service"
                name="service"
                required
                value={form.service}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecione...</option>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="frequency" className={labelClass}>
                Frequência desejada
              </label>
              <select
                id="frequency"
                name="frequency"
                value={form.frequency}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Selecione...</option>
                {frequencyOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="spaceSize" className={labelClass}>
                Tamanho aproximado do espaço
              </label>
              <input
                id="spaceSize"
                name="spaceSize"
                type="text"
                value={form.spaceSize}
                onChange={handleChange}
                placeholder="Ex: 80m², 3 quartos..."
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contactTime" className={labelClass}>
              Melhor horário para contato
            </label>
            <input
              id="contactTime"
              name="contactTime"
              type="text"
              value={form.contactTime}
              onChange={handleChange}
              placeholder="Ex: Manhã, tarde, após 18h..."
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>
              Mensagem <span className="text-grafite/40 font-normal">(opcional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Conte mais sobre sua necessidade..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white rounded-xl px-6 py-4 text-base font-bold hover:bg-[#1dba58] transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Enviar solicitação pelo WhatsApp
          </button>

          <p className="text-center text-xs text-grafite/50">
            Ao enviar, você será direcionado para o WhatsApp da Forma Limpa com sua solicitação
            já preenchida.
          </p>
        </form>
      </div>
    </section>
  );
}
