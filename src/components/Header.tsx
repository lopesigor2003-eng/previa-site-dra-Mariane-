import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, MessageCircle, Heart } from "lucide-react";
import { contactConfig } from "../data";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#" },
    { name: "Sobre", href: "#sobre" },
    { name: "Serviços", href: "#servicos" },
    { name: "Testemunhos", href: "#testemunhos" },
    { name: "Agendamento", href: "#agendamento" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav py-3 border-b border-brand-pink/15 shadow-md shadow-black/50"
          : "bg-transparent py-5 border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo (text stylized for futuristic look) */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "#")}
            className="group flex items-center gap-2 font-display text-xl sm:text-2xl font-bold tracking-wider text-brand-beige"
            aria-label="Dra Mariane Boeira Resta - Voltar ao início"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-pink shadow-glow"></span>
            </span>
            <div className="flex items-baseline gap-1">
              <span>Dra</span>
              <span className="text-brand-pink group-hover:text-brand-beige transition-colors duration-300">Mariane</span>
            </div>
            <Heart className="h-4 w-4 text-brand-pink opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Negação para Desktop">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="relative text-sm font-medium text-brand-beige-muted hover:text-brand-pink tracking-wider transition-colors duration-300 uppercase py-1"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Button (desktop) */}
          <div className="hidden md:block">
            <a
              href={contactConfig.whatsappLink}
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5  py-2.5 rounded-full border border-brand-pink bg-brand-pink/10 hover:bg-brand-pink text-brand-beige hover:text-white font-medium text-sm transition-all duration-300 shadow-glow hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Agendar Consulta</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-brand-beige-muted hover:text-brand-pink hover:bg-brand-light-brown/50 focus:outline-none transition-all duration-200"
              aria-expanded={isOpen}
              aria-label="Abrir menu de navegação"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass-nav border-t border-brand-pink/15 overflow-hidden"
          >
            <nav className="px-4 pt-4 pb-6 space-y-3" aria-label="Negação para Dispositivos Móveis">
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="block px-3 py-2.5 rounded-lg text-base font-medium text-brand-beige-muted hover:text-brand-pink hover:bg-brand-pink/5 uppercase tracking-widest transition-all duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-brand-pink/10">
                <a
                  href={contactConfig.whatsappLink}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-brand-pink text-white font-semibold tracking-wider transition-all duration-300 hover:bg-brand-pink/90 shadow-glow"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Falar com a Dra</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
