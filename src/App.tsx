import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MessageSquare, Heart } from "lucide-react";
import { contactConfig } from "./data";

export default function App() {
  return (
    <div className="min-h-screen bg-brand-deep font-sans text-brand-beige selection:bg-brand-pink selection:text-white">
      {/* Dynamic top safety bar indicating Telehealth compliance */}
      <div className="bg-gradient-to-r from-brand-pink/20 via-brand-brown to-brand-pink/20 border-b border-brand-pink/10 py-1 text-center text-[10px] sm:text-xs text-brand-beige tracking-wider uppercase z-50 relative">
        <span className="inline-flex items-center gap-1.5 font-semibold">
          <Heart className="h-3 w-3 text-brand-pink fill-brand-pink animate-pulse" />
          Telemedicina Oficial Autorizada CFM • Receituário Digital Válido
        </span>
      </div>

      {/* Header component */}
      <Header />

      <main id="main-content">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Services & Process Section */}
        <Services />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Contact & Scheduling Section */}
        <Contact />
      </main>

      {/* Footer component */}
      <Footer />

      {/* Subtle Floating Neon Sticky CTA for direct WhatsApp connection */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href={contactConfig.whatsappLink}
          target="_blank"
          referrerPolicy="no-referrer"
          rel="noopener noreferrer"
          className="flex items-center gap-2 group p-4 rounded-full bg-[#25D366] hover:bg-brand-pink text-white font-bold transition-all duration-300 shadow-glow shadow-black/50 hover:scale-105 active:scale-95"
          aria-label="Fale conosco agora pelo WhatsApp"
        >
          <MessageSquare className="h-6 w-6 stroke-[2]" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out font-display text-sm whitespace-nowrap block">
            Agendar Consulta
          </span>
        </a>
      </div>
    </div>
  );
}
