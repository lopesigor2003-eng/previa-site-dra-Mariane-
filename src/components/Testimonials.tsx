import { motion } from "motion/react";
import { Star, Quote, MessageSquareQuote } from "lucide-react";
import { testimonialsData } from "../data";

export default function Testimonials() {
  return (
    <section
      id="testemunhos"
      className="relative py-20 bg-brand-deep overflow-hidden border-t border-brand-brown"
    >
      {/* Background glow design */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-pink/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-pink font-display text-sm font-semibold tracking-widest uppercase mb-2 block">
            Depoimentos Reais
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-beige mb-4">
            O Que Dizem Meus Pacientes
          </h2>
          <div className="w-16 h-1 bg-brand-pink mx-auto rounded-full mb-6 shadow-glow"></div>
          <p className="text-brand-beige-muted text-base">
            O reconhecimento de um atendimento humanizado, atencioso e verdadeiramente focado em cuidar de vidas.
          </p>
        </div>

        {/* Testimonials cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonialsData.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative p-8 rounded-2xl bg-brand-brown/70 border border-brand-pink/10 hover:border-brand-pink/45 hover:bg-brand-brown transition-all duration-300 shadow-xl flex flex-col justify-between"
              id={`testimonial-${testimonial.id}`}
            >
              {/* Absolut quote background accent */}
              <div className="absolute top-6 right-8 text-brand-pink/10 group-hover:text-brand-pink/20 transition-colors pointer-events-none">
                <Quote className="h-10 w-10 stroke-[1.5]" />
              </div>

              <div>
                {/* 5-Star rating */}
                <div className="flex items-center gap-1 mb-5" aria-label="Avaliação médica de 5 estrelas">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-brand-pink text-brand-pink filter drop-shadow-[0_0_2px_rgba(247,37,133,0.5)]" />
                  ))}
                </div>

                {/* Patient quote comment */}
                <blockquote className="text-brand-beige text-base leading-relaxed italic mb-8 relative z-10">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              {/* Patient info block */}
              <div className="border-t border-brand-light-brown pt-4 flex items-center justify-between">
                <div>
                  <cite className="not-italic font-display font-bold text-brand-beige text-sm tracking-wide block">
                    {testimonial.name}
                  </cite>
                  {testimonial.tag && (
                    <span className="text-[10px] uppercase tracking-widest text-brand-pink font-semibold mt-1 block">
                      {testimonial.tag}
                    </span>
                  )}
                </div>
                
                <div className="h-8 w-8 rounded-full bg-brand-pink/10 flex items-center justify-center border border-brand-pink/20">
                  <MessageSquareQuote className="h-4 w-4 text-brand-pink" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Trust Callout Banner */}
        <div className="mt-16 text-center max-w-md mx-auto p-4 rounded-xl border border-brand-pink/15 bg-brand-brown/30 backdrop-blur-sm">
          <p className="text-xs text-brand-beige-muted tracking-wide leading-relaxed">
            Conselho Federal de Medicina (CFM): Todas as avaliações são espontâneas de pacientes reais e refletem sua experiência pessoal, servindo apenas como elemento informativo.
          </p>
        </div>

      </div>
    </section>
  );
}
