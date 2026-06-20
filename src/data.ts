export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: "Clock" | "Heart" | "Shield" | "MapPin" | "HelpCircle" | "Smartphone" | "Smile" | "Compass";
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  role?: string;
  tag?: string;
}

export const servicesData: Service[] = [
  {
    id: "praticidade",
    title: "Praticidade Total",
    description: "Esqueça trânsito, filas e horas perdidas em salas de espera. Consulte-se do seu celular ou computador de onde estiver.",
    iconName: "Smartphone",
  },
  {
    id: "conforto",
    title: "Conforto do Lar",
    description: "Seja acolhido em seu próprio ambiente com toda a privacidade e serenidade que você e sua família merecem.",
    iconName: "Smile",
  },
  {
    id: "seguranca",
    title: "Segurança Avançada",
    description: "Plataforma de alta criptografia que garante sigilo médico absoluto, em total conformidade com a LGPD e o CFM.",
    iconName: "Shield",
  },
  {
    id: "abrangencia",
    title: "Atendimento Nacional",
    description: "A Dra. Mariane atende pacientes de todo o território brasileiro através de receitas e atestados digitais com assinatura ICP-Brasil.",
    iconName: "Compass",
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "1",
    name: "Brenda Souza",
    quote: "Atenciosa demais, com um profissionalismo de alto nível. Recomendo muito seu atendimento humano e atencioso! 👏👏👏",
    rating: 5,
    tag: "Paciente Recorrente",
  },
  {
    id: "2",
    name: "Aldaiza Boeira",
    quote: "Dra Mariane é uma excelente profissional 👏 Atendimento diferenciado e que demonstra amor legítimo ao paciente.",
    rating: 5,
    tag: "Consulta de Telemedicina",
  },
  {
    id: "3",
    name: "Margarete",
    quote: "Excelente Profissional!!! Consegue unir conhecimento avançado com atenção, paciência de escutar e empatia incrível.",
    rating: 5,
    tag: "Acompanhamento Familiar",
  }
];

export const contactConfig = {
  phoneNumber: "55999161721",
  formattedPhone: "(55) 99916-1721",
  whatsappLink: "https://wa.me/5555999161721?text=Ol%C3%A1%2C%20Dra.%20Mariane.%20Gostaria%20de%20agendar%20uma%20consulta%20por%20telemedicina.",
  instagramUrl: "https://www.instagram.com/dramarianeboeiraresta/",
  locationName: "Atendimento por Telemedicina — Todo o Brasil",
};

export const doctorStats = [
  { value: "10+", label: "Anos de Experiência" },
  { value: "UFRGS", label: "Formação de Excelência" },
  { value: "100%", label: "Atendimento Humanizado" },
];
