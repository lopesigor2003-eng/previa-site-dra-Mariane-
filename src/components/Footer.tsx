import { Heart, Instagram, MessageCircle, MapPin, Landmark, ArrowUp } from "lucide-react";
import { contactConfig } from "../data";

export default function Footer() {
  const currentYear = 2026;

  const quickLinks = [
    { name: "Início", href: "#" },
    { name: "Sobre a Dra. Mariane", href: "#sobre" },
    { name: "Serviços & Benefícios", href: "#servicos" },
    { name: "Testemunhos", href: "#testemunhos" },
    { name: "Agende Consulta", href: "#agendamento" },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="main-footer"
      className="relative bg-brand-deep pt-16 pb-8 border-t border-brand-brown"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer Grid elements */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-brand-light-brown">
          
          {/* Logo & short pitch column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 font-display text-2xl font-bold tracking-wider text-brand-beige">
              <span>Dra</span>
              <span className="text-brand-pink">Mariane</span>
              <Heart className="h-4 w-4 text-brand-pink fill-brand-pink animate-pulse" />
            </div>
            <p className="text-brand-beige-muted text-xs leading-relaxed max-w-sm">
              Médica graduada pela UFRGS, especialista em Medicina de Família e Comunidade. 
              Atendimento remoto humanizado, focado na prevenção e na atenção integral para famílias de todo o Brasil.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {/* WhatsApp icon */}
              <a
                href={contactConfig.whatsappLink}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-brand-brown border border-brand-pink/20 hover:border-brand-pink flex items-center justify-center text-brand-beige hover:text-brand-pink transition-all duration-300"
                aria-label="Fale direto pelo WhatsApp"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              {/* Instagram icon */}
              <a
                href={contactConfig.instagramUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                rel="noopener noreferrer"
                className="h-10 w-10 rounded-full bg-brand-brown border border-brand-pink/20 hover:border-brand-pink flex items-center justify-center text-brand-beige hover:text-brand-pink transition-all duration-300"
                aria-label="Siga no Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick links grid */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-brand-beige font-bold text-xs uppercase tracking-widest pt-1 border-b border-brand-brown pb-2 mb-4">
              Navegação
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-brand-beige-muted text-xs hover:text-brand-pink transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contacts data column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-brand-beige font-bold text-xs uppercase tracking-widest pt-1 border-b border-brand-brown pb-2 mb-4">
              Contato Presencial/Suporte
            </h4>
            <ul className="space-y-3 text-xs text-brand-beige-muted">
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-brand-pink flex-shrink-0" />
                <span>{contactConfig.formattedPhone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4 text-brand-pink flex-shrink-0" />
                <span>@dramarianeboeiraresta</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-pink flex-shrink-0 mt-0.5" />
                <span>{contactConfig.locationName}</span>
              </li>
            </ul>
          </div>

          {/* Geographic coverage placeholder - fulfilling conceptual location requirement */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display text-brand-beige font-bold text-xs uppercase tracking-widest pt-1 border-b border-brand-brown pb-2 mb-4">
              Credenciais
            </h4>
            
            <div className="p-3.5 rounded-lg bg-brand-brown/40 border border-brand-pink/10 flex flex-col gap-2.5">
              <div className="flex items-center gap-1.5 text-[10px] text-brand-beige font-bold uppercase tracking-wider">
                <Landmark className="h-3.5 w-3.5 text-brand-pink" />
                <span>UFRGS - CREMERS</span>
              </div>
              <p className="text-[10px] text-brand-beige-muted leading-relaxed">
                Nacionalmente habilitada pela AMB e pelo CFM para emissão virtual de receitas integradas.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright standard footer bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-center sm:text-left text-[11px] text-brand-beige-muted tracking-wide">
            &copy; {currentYear} Dra Mariane Boeira Resta. Todos os direitos reservados.
          </p>

          <p className="text-[11px] text-brand-beige-muted uppercase tracking-widest flex items-center gap-1">
            <span>Desenvolvido com</span>
            <span className="text-brand-pink">&#10084;</span>
            <span>para Telemedicina</span>
          </p>

          <button
            onClick={handleScrollToTop}
            className="flex items-center justify-center p-2 rounded-full bg-brand-brown border border-brand-pink/20 text-brand-beige hover:text-brand-pink hover:border-brand-pink transition-colors cursor-pointer"
            aria-label="Voltar para o topo"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
