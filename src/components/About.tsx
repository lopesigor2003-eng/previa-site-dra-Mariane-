import { motion } from "motion/react";
import { Award, BookOpen, Heart, Landmark, Star } from "lucide-react";

export default function About() {
  const achievements = [
    {
      icon: <Landmark className="h-5 w-5 text-brand-pink" />,
      title: "UFRGS",
      description: "Graduação médica por uma das mais prestigiadas federais do país.",
    },
    {
      icon: <BookOpen className="h-5 w-5 text-brand-pink" />,
      title: "Medicina de Família e Comunidade",
      description: "Especialista em compreender o paciente de forma integral, no contexto familiar e comunitário.",
    },
    {
      icon: <Award className="h-5 w-5 text-brand-pink" />,
      title: "10+ Anos de Atuação",
      description: "Sólida bagagem clínica acompanhando pacientes em todas as etapas da vida.",
    },
    {
      icon: <Heart className="h-5 w-5 text-brand-pink" />,
      title: "Abordagem Humanizada",
      description: "Consulta sem pressa, escuta empática e focada na sua história de saúde por inteiro.",
    }
  ];

  return (
    <section
      id="sobre"
      className="relative py-20 bg-brand-deep overflow-hidden border-t border-brand-brown"
    >
      {/* Decorative glows */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-brand-pink/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Animated Image Column - Left */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            {/* Double image system / grid with her personal photos to increase visual connection */}
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-brand-pink/20 bg-brand-brown">
              {/* Primary About image (User specified photo) */}
              <img
                src="https://i.postimg.cc/63dvk0Pv/Save-Clip-App-725634744-18108926167794861-4965607866940276635-n.jpg"
                alt="Retrato profissional da Dra. Mariane Boeira Resta"
                className="w-full h-full object-cover select-none"
                loading="lazy"
                decoding="async"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-brand-pink font-display font-semibold tracking-wider text-sm uppercase mb-1">Humanidade & Ciência</p>
                <p className="text-white text-lg font-bold leading-tight">Espaço seguro para você e sua família.</p>
              </div>
            </div>

            {/* Optional secondary overlapping photo formatted as a subtle accent */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 w-32 sm:w-40 aspect-square rounded-xl overflow-hidden border-2 border-brand-pink/30 shadow-glow shadow-black/80 hidden xs:block">
              <img
                src="https://i.postimg.cc/mDQHvwn9/Save-Clip-App-725708344-18109066249794861-9017270147001613473-n.jpg"
                alt="Dra. Mariane em ambiente de trabalho"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </motion.div>

          {/* Text and Qualifications Column - Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <span className="text-brand-pink font-display text-sm font-semibold tracking-widest uppercase mb-2 block">
              Conheça sua médica
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-beige mb-6">
              Sobre a Dra. Mariane Boeira Resta
            </h2>

            <div className="space-y-4 text-brand-beige-muted text-base sm:text-lg leading-relaxed mb-10">
              <p>
                Olá, sou <strong className="text-brand-beige">Mariane Boeira Resta</strong>! 🤍
              </p>
              <p>
                Sou médica formada pela prestigiada <strong className="text-brand-beige">Universidade Federal do Rio Grande do Sul (UFRGS)</strong>. Atuo há mais de <strong className="text-brand-pink">10 anos</strong> na área da saúde e atualmente trabalho com dedicação profunda como especialista em <strong className="text-brand-beige">Medicina de Família e Comunidade (MFC)</strong>.
              </p>
              <p>
                Acredito genuinamente em um cuidado próximo, humanizado e focado no paciente de forma integral. Acompanho você e as pessoas que você ama em todas as fases da vida, promovendo bem-estar, diagnóstico precoce e orientações assertivas.
              </p>
              <p className="italic text-brand-pink/90">
                Seja muito bem-vindo(a) a este espaço virtual de saúde, informação e cuidado! ✨
              </p>
            </div>

            {/* Achievements Grid */}
            <h3 className="text-brand-beige font-display text-xs tracking-wider uppercase font-bold border-b border-brand-brown pb-3 mb-6">
              Diferenciais Acadêmicos e Clínicos
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {achievements.map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-brand-brown/40 border border-brand-pink/5 hover:border-brand-pink/30 hover:bg-brand-brown/70 transition-all duration-300">
                  <div className="flex-shrink-0 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-brand-beige font-bold text-sm tracking-wide mb-1">
                      {item.title}
                    </h4>
                    <p className="text-brand-beige-muted text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
