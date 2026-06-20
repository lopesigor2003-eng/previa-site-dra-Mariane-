import React, { useState, useRef, ChangeEvent, FormEvent } from "react";
import { motion } from "motion/react";
import { MessageCircle, Instagram, Globe, Calendar, Clock, Sparkles, Send, ShieldAlert, CheckCircle } from "lucide-react";
import { contactConfig } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setErrorMsg("Por favor, preencha pelo menos o seu nome e telefone WhatsApp para que possamos entrar em contato.");
      return;
    }

    // Build perfect WhatsApp prefilled content with user's customized input!
    const text = `Olá, Dra. Mariane. Meu nome é ${formData.name}. Gostaria de agendar uma consulta online.\n\n📱 Telefone: ${formData.phone}\n📧 E-mail: ${formData.email || "Não informado"}\n💬 Mensagem: ${formData.message || "Não informado"}`;
    const encodedText = encodeURIComponent(text);
    const customLink = `https://wa.me/5555999161721?text=${encodedText}`;
    
    setSubmitted(true);
    setErrorMsg("");
    
    // Redirect with ref timeout
    setTimeout(() => {
      window.open(customLink, "_blank", "noopener,noreferrer");
    }, 1200);
  };

  // Styled representation of interactive Brazil states nodes
  const mapNodes = [
    { label: "Rio Grande do Sul", abbreviation: "RS (Formação UFRGS)", x: "47%", y: "83%", active: true },
    { label: "Santa Catarina", abbreviation: "SC", x: "49%", y: "77%", active: true },
    { label: "Paraná", abbreviation: "PR", x: "45%", y: "72%", active: true },
    { label: "São Paulo", abbreviation: "SP", x: "53%", y: "67%", active: true },
    { label: "Rio de Janeiro", abbreviation: "RJ", x: "62%", y: "66%", active: false },
    { label: "Minas Gerais", abbreviation: "MG", x: "56%", y: "58%", active: true },
    { label: "Distrito Federal", abbreviation: "DF", x: "48%", y: "48%", active: true },
    { label: "Bahia", abbreviation: "BA", x: "65%", y: "38%", active: true },
    { label: "Amazonas", abbreviation: "AM", x: "18%", y: "22%", active: false },
  ];

  return (
    <section
      id="agendamento"
      className="relative py-20 bg-brand-deep overflow-hidden border-t border-brand-brown"
    >
      {/* Visual neon ambient bubbles */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-brand-pink/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[450px] env-glow h-[450px] bg-brand-pink/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Geographic Coverage Brazil Map SVG & Direct contacts */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-brand-pink font-display text-sm font-semibold tracking-widest uppercase mb-2 block">
                Agendamento Imediato
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-beige mb-6">
                Consultas Médicas Online para Todo o Brasil
              </h2>
              <p className="text-brand-beige-muted text-base leading-relaxed">
                As barreiras geográficas deixaram de existir para o cuidado com a sua saúde. 
                Através de receitas digitais qualificadas (assinatura padrão ICP-Brasil), você pode comprar medicamentos e realizar exames em qualquer estado. 
                Consulte-se de onde preferir.
              </p>
            </div>

            {/* Futuristic Brazil visual node grid represented layout */}
            <div className="relative rounded-2xl bg-brand-brown/50 border border-brand-pink/15 p-6 glass-panel overflow-hidden">
              <div className="absolute top-4 left-6 flex items-center gap-2">
                <Globe className="h-4 w-4 text-brand-pink animate-spin" style={{ animationDuration: "12s" }} />
                <span className="text-[10px] font-bold tracking-widest text-brand-beige uppercase">
                  Rede de Abrangência Nacional (Telemedicina Ativa)
                </span>
              </div>

              {/* Styled interactive Map container */}
              <div className="h-72 w-full mt-6 relative flex items-center justify-center bg-brand-deep/60 rounded-xl border border-brand-brown overflow-hidden">
                {/* SVG representation of stylized Brazil map outline */}
                <svg
                  viewBox="0 0 500 500"
                  className="w-full h-full max-h-64 object-contain opacity-25 filter drop-shadow-[0_0_8px_rgba(247,37,133,0.15)]"
                  fill="none"
                  stroke="#efead8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M120,80 Q180,50 250,55 T370,110 T460,210 Q470,280 430,320 T360,420 Q320,470 280,480 Q250,470 220,440 T150,380 T110,320 T100,220 Z M100,220 Q80,180 120,80" />
                  <path d="M110,320 L130,300 L180,310 M220,440 L240,410 L220,380 M370,110 L350,150 L380,190" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
                </svg>

                {/* Plot active state nodes with neon pink indicators */}
                {mapNodes.map((node, idx) => (
                  <div
                    key={idx}
                    style={{ left: node.x, top: node.y }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group/node cursor-pointer z-20"
                  >
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-pink shadow-glow border border-brand-beige"></span>
                    </span>
                    
                    {/* Tooltip */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-5 bg-brand-brown border border-brand-pink/40 text-brand-beige text-[10px] font-semibold rounded px-2.5 py-1 whitespace-nowrap opacity-0 group-hover/node:opacity-100 transition-opacity duration-200 shadow-md">
                      {node.abbreviation}
                    </div>
                  </div>
                ))}
                
                {/* Global connections lines decorative helper */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-brand-deep/80 px-2.5 py-1 rounded border border-brand-pink/25">
                  <span className="h-2 w-2 rounded-full bg-brand-pink animate-pulse"></span>
                  <span className="text-[9px] text-brand-beige font-bold tracking-widest uppercase">
                    Assinatura Digital ICP-Brasil
                  </span>
                </div>
              </div>
            </div>

            {/* Direct quick icons targets - WhatsApp & Instagram cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp direct card */}
              <a
                href={contactConfig.whatsappLink}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-xl bg-brand-brown/55 border border-brand-pink/10 hover:border-brand-pink hover:bg-brand-brown transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center flex-shrink-0 text-brand-pink">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-brand-beige-muted text-xs tracking-wider uppercase block">WhatsApp Suporte</span>
                  <span className="text-brand-beige font-display font-bold text-sm tracking-wide">
                    {contactConfig.formattedPhone}
                  </span>
                </div>
              </a>

              {/* Instagram direct card */}
              <a
                href={contactConfig.instagramUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 rounded-xl bg-brand-brown/55 border border-brand-pink/10 hover:border-brand-pink hover:bg-brand-brown transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-xl bg-brand-pink/10 border border-brand-pink/20 flex items-center justify-center flex-shrink-0 text-brand-pink">
                  <Instagram className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-brand-beige-muted text-xs tracking-wider uppercase block">Siga no Instagram</span>
                  <span className="text-brand-beige font-display font-medium text-xs tracking-wider block hover:text-brand-pink transition-colors">
                    @dramarianeboeiraresta
                  </span>
                </div>
              </a>
            </div>

          </div>

          {/* Right Column: Custom interactive scheduling prefill form */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-brand-brown/70 border border-brand-pink/15 p-8 sm:p-10 rounded-2xl glass-panel shadow-2xl relative">
              <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1 rounded-full bg-brand-pink text-white text-xs font-semibold tracking-wider uppercase shadow-glow">
                Consultas Online
              </div>

              <h3 className="font-display text-2xl font-bold text-brand-beige mb-2">
                Envie seus Dados para Contato
              </h3>
              <p className="text-brand-beige-muted text-sm leading-relaxed mb-6">
                Informe seu nome completo e telefone para que nosso suporte de recepção possa agilizar o seu agendamento no melhor horário possível.
              </p>

              {/* Submitted message display banner */}
              {submitted ? (
                <div className="p-6 rounded-xl border border-brand-pink bg-brand-pink/10 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-brand-pink/25 flex items-center justify-center text-brand-pink animate-bounce">
                    <CheckCircle className="h-6 w-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-brand-beige">Pronto! Redirecionando...</h4>
                  <p className="text-sm text-brand-beige-muted">
                    Estamos abrindo a sua solicitação no WhatsApp da recepção para que possamos concluir o seu agendamento. Aguarde 1 segundo.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-brand-beige-muted uppercase tracking-wider mb-2">
                      Nome Completo *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ex: Brenda Souza"
                      required
                      className="w-full bg-brand-deep/80 border border-brand-pink/20 rounded-xl px-4 py-3 text-brand-beige text-sm focus:border-brand-pink focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-brand-beige-muted uppercase tracking-wider mb-2">
                      WhatsApp para Contato *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ex: (55) 99916-1721"
                      required
                      className="w-full bg-brand-deep/80 border border-brand-pink/20 rounded-xl px-4 py-3 text-brand-beige text-sm focus:border-brand-pink focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email field (optional) */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-brand-beige-muted uppercase tracking-wider mb-2">
                      E-mail (opcional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Ex: paciente@email.com"
                      className="w-full bg-brand-deep/80 border border-brand-pink/20 rounded-xl px-4 py-3 text-brand-beige text-sm focus:border-brand-pink focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-brand-beige-muted uppercase tracking-wider mb-2">
                      Breve descrição da sua necessidade
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Ex: Gostaria de agendar consulta para mim e meu filho..."
                      className="w-full bg-brand-deep/80 border border-brand-pink/20 rounded-xl px-4 py-3 text-brand-beige text-sm focus:border-brand-pink focus:outline-none transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* Display validation errors */}
                  {errorMsg && (
                    <div className="flex items-center gap-2 p-3 text-xs rounded border border-brand-pink bg-brand-pink/10 text-brand-beige">
                      <ShieldAlert className="h-4 w-4 text-brand-pink flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-brand-pink hover:bg-brand-pink-glow text-white font-bold tracking-wider text-sm transition-all duration-300 shadow-glow select-none"
                  >
                    <Send className="h-4 w-4" />
                    <span>Iniciar Pré-Agendamento</span>
                  </button>

                  <div className="flex items-center justify-center gap-6 text-[11px] text-brand-beige-muted border-t border-brand-light-brown pt-5">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3 w-3 text-brand-pink" />
                      Atendimento Rápido
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-brand-pink" />
                      Padrão de Qualidade CFM
                    </span>
                  </div>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
