import { motion } from "motion/react";
import { Smartphone, Smile, Shield, Compass, MessageCircle, CheckCircle2 } from "lucide-react";
import { servicesData, contactConfig } from "../data";

export default function Services() {
  // Simple map from string representation to Lucide elements
  const iconMap = {
    Smartphone: <Smartphone className="h-8 w-8 text-brand-pink" />,
    Smile: <Smile className="h-8 w-8 text-brand-pink" />,
    Shield: <Shield className="h-8 w-8 text-brand-pink" />,
    Compass: <Compass className="h-8 w-8 text-brand-pink" />,
  };

  const stepsToConsult = [
    "Clique no botão de agendamento para abrir nossa conversa no WhatsApp.",
    "Escolha o melhor dia e horário disponível com nosso suporte ágil.",
    "Receba um link criptografado exclusivo para iniciar sua videochamada.",
    "Receba receitas médicas, atestados e exames diretamente no seu e-mail ou celular."
  ];

  return (
    <section
      id="servicos"
      className="relative py-20 bg-brand-deep overflow-hidden border-t border-brand-brown"
    >
      {/* Background visual graphics */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-pink/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/10 right-10 w-96 h-96 bg-brand-pink/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content block of Services section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-pink font-display text-sm font-semibold tracking-widest uppercase mb-2 block">
            Telemedicina Descomplicada
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-beige mb-6">
            Sua Saúde Merece Atenção, Sem Sair de Casa
          </h2>
          <p className="text-brand-beige-muted text-base sm:text-lg leading-relaxed">
            Com a consulta online, você recebe orientação médica qualificada com total{" "}
            <span className="text-brand-pink">praticidade</span>,{" "}
            <span className="text-brand-pink">conforto</span> e{" "}
            <span className="text-brand-pink">segurança</span>, diretamente de onde estiver. 
            Agende já e cuide da sua integridade física e mental sem as barreiras físicas dos consultórios tradicionais. 
            Atendimento humanizado para todo o Brasil. 📲
          </p>
        </div>

        {/* Dynamic Cards Grid (Services details with glassmorphism) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative p-6 xs:p-8 rounded-2xl bg-brand-brown/65 border border-brand-pink/10 hover:border-brand-pink/50 hover:bg-brand-brown transition-all duration-300 shadow-lg hover:shadow-brand-pink/5 hover:-translate-y-1 block"
            >
              {/* Card visual glowing border accent on hover */}
              <div className="absolute -top-px -left-px -bottom-px -right-px rounded-2xl bg-gradient-to-tr from-brand-pink to-transparent opacity-0 group-hover:opacity-15 transition-opacity duration-300 pointer-events-none"></div>
              
              <div className="mb-6 inline-flex p-3 rounded-xl bg-brand-deep border border-brand-pink/10 shadow-inner group-hover:scale-110 group-hover:border-brand-pink/30 transition-all duration-300">
                {iconMap[service.iconName as keyof typeof iconMap] || <Shield className="h-8 w-8 text-brand-pink" />}
              </div>

              <h3 className="font-display text-xl font-bold text-brand-beige tracking-wide mb-3 group-hover:text-brand-pink transition-colors duration-200">
                {service.title}
              </h3>

              <p className="text-brand-beige-muted text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Explanatory banner showing Brazilian coverage & third image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-brand-brown/40 border border-brand-pink/10 rounded-2xl p-6 xs:p-10 lg:p-12 glass-panel shadow-inner">
          
          <div className="lg:col-span-4 flex justify-center">
            {/* Third photo displaying her warmth and proximity */}
            <div className="relative rounded-xl overflow-hidden border border-brand-pink/20 aspect-[4/5] max-w-[280px] w-full self-center shadow-lg">
              <img
                src="https://i.postimg.cc/hj9dkrYz/Save-Clip-App-727719534-18109931539794861-3468867731003357902-n.jpg"
                alt="Dra. Mariane sorridente transmitindo humanização"
                className="w-full h-full object-cover select-none"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent"></div>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-center">
            <h3 className="font-display text-2xl font-bold text-brand-beige leading-snug mb-4">
              Como funciona o Atendimento via Telemedicina?
            </h3>
            <p className="text-brand-beige-muted text-sm xs:text-base leading-relaxed mb-6">
              A telemedicina possibilita que você receba um atendimento completo sem necessidade de deslocamento físico, mas com a mesma seriedade e profundidade de uma consulta presencial. 
              Veja o passo a passo simplificado para cuidar da sua saúde:
            </p>

            {/* List with glow bullet designs */}
            <ul className="space-y-3 mb-8">
              {stepsToConsult.map((step, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-brand-beige-muted leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-brand-pink flex-shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-brand-beige font-semibold">{idx + 1}.</strong> {step}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href={contactConfig.whatsappLink}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-pink hover:bg-brand-pink-glow text-white font-bold tracking-wider text-sm transition-all duration-300 shadow-glow hover:scale-105 w-full sm:w-auto"
                aria-label="Agendar via Whatsapp"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Agendar Agora</span>
              </a>
              <span className="text-xs text-brand-beige-muted tracking-wider uppercase">
                ✨ Recitas digitais válidas em qualquer farmácia do Brasil.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
