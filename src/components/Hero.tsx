import { motion } from "motion/react";
import { MessageCircle, ShieldCheck, Award, Users, HeartPulse } from "lucide-react";
import { contactConfig, doctorStats } from "../data";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-brand-deep"
    >
      {/* Abstract technological ambient elements for cyberpunk/neon mood */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-pink/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] bg-brand-pink/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      {/* Decorative neon grid accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,#140d08_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          >
            {/* Glowing Tag */}
            <div className="mx-auto lg:mx-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-brown border border-brand-pink/30 text-brand-pink text-xs uppercase tracking-widest font-semibold mb-6 shadow-glow">
              <span className="flex h-2 w-2 rounded-full bg-brand-pink animate-pulse"></span>
              Atendimento Médico em Todo o Brasil
            </div>

            {/* Title - exactly 1 H1 inside Hero container */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-beige tracking-tight leading-tight mb-6">
              Dra Mariane Boeira Resta:{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-beige via-brand-pink to-brand-beige bg-size-200">
                Cuidado Médico Humanizado
              </span>
              , Onde Você Estiver.
            </h1>

            {/* Subtitle */}
            <p className="text-brand-beige-muted text-base sm:text-lg lg:text-xl leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
              Consultas por telemedicina de alta qualidade para todo o Brasil. 
              Agende sua saúde e acompanhamento com máximo conforto, sigilo absoluto e segurança.
            </p>

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 w-full sm:w-auto">
              <a
                href={contactConfig.whatsappLink}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-pink hover:bg-brand-pink-glow text-white font-bold tracking-wider transition-all duration-300 shadow-glow shadow-glow-hover active:scale-95 w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Agende sua Consulta Online</span>
              </a>
              
              <a
                href="#sobre"
                className="flex items-center justify-center gap-1 text-sm font-semibold tracking-wider text-brand-beige hover:text-brand-pink transition-colors duration-200 py-3 px-6"
              >
                Conhecer a Dra. Mariane
              </a>
            </div>

            {/* Quick trust factors */}
            <div className="grid grid-cols-3 gap-4 border-t border-brand-brown pt-8 max-w-md mx-auto lg:mx-0">
              {doctorStats.map((stat, idx) => (
                <div key={idx} className="text-center lg:text-left">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-brand-pink mb-1">{stat.value}</div>
                  <div className="text-brand-beige-muted text-xs tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

          </motion.div>

          {/* Hero Right Column: Medical Dr Photo with Futuristic Framing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Visual glow backdrop behind doctor image */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-transparent to-transparent z-10 pointer-events-none"></div>
            
            {/* Ambient neon decorative outline frame */}
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-pink/40 to-transparent rounded-2xl blur-sm opacity-60"></div>

            <div className="relative rounded-2xl overflow-hidden border border-brand-pink/30 glass-panel shadow-2xl overflow-hidden max-w-[400px] sm:max-w-[450px] w-full">
              {/* Core Image (User specified photo) with Eager Loading to optimize LCP */}
              <img
                src="https://i.postimg.cc/ydFZMPGJ/Save-Clip-App-719099699-18106834126794861-996555316516385605-n.jpg"
                alt="Fotos de Dra. Mariane Boeira Resta em atendimento acolhedor"
                className="w-full h-[380px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700 select-none"
                loading="eager"
                decoding="async"
              />

              {/* Floating glassmorphic informational pills over image */}
              <div className="absolute left-4 bottom-4 z-20 shadow-lg">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-deep/80 backdrop-blur-md border border-brand-pink/30">
                  <HeartPulse className="h-4 w-4 text-brand-pink" />
                  <span className="text-[10px] sm:text-xs text-brand-beige font-semibold tracking-wider uppercase">CRM/RS 42426</span>
                </div>
              </div>

              <div className="absolute right-4 top-4 z-20 shadow-lg">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-brand-deep/80 backdrop-blur-md border border-brand-pink/30">
                  <ShieldCheck className="h-4 w-4 text-brand-pink" />
                  <span className="text-[10px] sm:text-xs text-brand-beige font-semibold tracking-wider uppercase">Sigilo Médico Garantido</span>
                </div>
              </div>
            </div>

            {/* Glowing neon pink design circles around frame */}
            <div className="absolute -top-6 -right-6 w-12 h-12 rounded-full border border-brand-pink/45 flex items-center justify-center animate-pulse hidden sm:flex">
              <div className="w-6 h-6 rounded-full bg-brand-pink/20"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
