import type { services } from "./services";

type ServiceCopy = {
  title: string;
  methods: readonly string[];
  faq: readonly { question: string; answer: string }[];
};

type ServiceSlug = (typeof services)[number]["slug"];

export const serviceDetails: Partial<
  Record<ServiceSlug, { pt: ServiceCopy; en: ServiceCopy }>
> = {
  desbaratizacao: {
    pt: {
      title: "Controlo e eliminação de baratas",
      methods: [
        "Inspeção e monitorização",
        "Aplicação de gel inseticida",
        "Pulverização",
        "Nebulização",
        "Medidas preventivas",
      ],
      faq: [
        {
          question: "Por onde entram as baratas?",
          answer:
            "Podem entrar por ralos, tubagens, portas e janelas. Também podem chegar em embalagens, sacos de compras ou equipamentos usados.",
        },
        {
          question: "Como reduzir o risco de uma nova infestação?",
          answer:
            "Remova resíduos alimentares, guarde alimentos em recipientes fechados e vede os pontos de entrada. Corrija infiltrações e outras fontes de humidade.",
        },
      ],
    },
    en: {
      title: "Cockroach management and removal",
      methods: [
        "Inspection and monitoring",
        "Insecticide gel treatment",
        "Spraying",
        "Fogging",
        "Preventive measures",
      ],
      faq: [
        {
          question: "How do cockroaches get inside?",
          answer:
            "They can enter through drains, pipework, doors and windows. They can also arrive in packaging, shopping bags or used equipment.",
        },
        {
          question: "How can I reduce the risk of reinfestation?",
          answer:
            "Remove food waste, store food in sealed containers and close entry points. Address leaks and other sources of moisture.",
        },
      ],
    },
  },
  "tratamento-de-percevejos": {
    pt: {
      title: "Tratamento de percevejos de cama",
      methods: [
        "Inspeção dos focos",
        "Tratamento térmico",
        "Aplicação localizada de inseticidas",
        "Aspiração",
        "Monitorização e prevenção",
      ],
      faq: [
        {
          question: "Que sinais podem indicar percevejos de cama?",
          answer:
            "Procure manchas nos lençóis e pequenos insetos castanho-avermelhados junto de colchões, cabeceiras ou rodapés.",
        },
        {
          question: "Como chegam os percevejos a casa?",
          answer:
            "Podem viajar em bagagem, roupa, colchões e mobiliário usado.",
        },
      ],
    },
    en: {
      title: "Treatment for bed bugs",
      methods: [
        "Inspection of affected areas",
        "Heat treatment",
        "Targeted insecticide application",
        "Vacuuming",
        "Monitoring and prevention",
      ],
      faq: [
        {
          question: "What are signs of bed bugs?",
          answer:
            "Look for marks on bedding and small reddish-brown insects near mattresses, headboards or skirting boards.",
        },
        {
          question: "How do bed bugs get into a home?",
          answer:
            "They can travel in luggage, clothing, mattresses and second-hand furniture.",
        },
      ],
    },
  },
  "tratamento-de-termitas": {
    pt: {
      title: "Controlo de térmitas subterrâneas",
      methods: [
        "Inspeção e diagnóstico",
        "Isco termiticida",
        "Barreira preventiva",
        "Monitorização",
      ],
      faq: [
        {
          question: "Que indícios apontam para térmitas subterrâneas?",
          answer:
            "Túneis de terra perto das fundações, madeira oca ou quebradiça e asas abandonadas junto a portas ou janelas são sinais a investigar.",
        },
        {
          question: "Como chegam ao edifício?",
          answer:
            "Podem passar por fissuras nas fundações, junto a tubagens ou onde a madeira está em contacto com o solo.",
        },
      ],
    },
    en: {
      title: "Subterranean termite control",
      methods: [
        "Inspection and diagnosis",
        "Termite bait",
        "Preventive barrier",
        "Monitoring",
      ],
      faq: [
        {
          question: "What signs suggest subterranean termites?",
          answer:
            "Mud tubes near foundations, hollow or brittle timber and discarded wings near doors or windows are signs to investigate.",
        },
        {
          question: "How do they enter a building?",
          answer:
            "They can enter through cracks in foundations, around pipes or where timber touches the soil.",
        },
      ],
    },
  },
  "controlo-de-formigas": {
    pt: {
      title: "Controlo de infestações de formigas",
      methods: [
        "Inspeção e identificação",
        "Iscos e gel",
        "Pulverização localizada",
        "Redução de pontos de acesso e fontes de alimento",
      ],
      faq: [
        {
          question: "O que atrai formigas para o interior?",
          answer:
            "Entram à procura de alimento, água e abrigo. Migalhas e zonas húmidas podem atraí-las.",
        },
        {
          question: "Como prevenir o reaparecimento?",
          answer:
            "Guarde os alimentos fechados, limpe restos e migalhas, vede fissuras e corrija fontes de humidade.",
        },
      ],
    },
    en: {
      title: "Managing ant infestations",
      methods: [
        "Inspection and identification",
        "Baits and gel",
        "Targeted spraying",
        "Reducing access points and food sources",
      ],
      faq: [
        {
          question: "What attracts ants indoors?",
          answer:
            "They come looking for food, water and shelter. Crumbs and damp areas can attract them.",
        },
        {
          question: "How can I prevent ants from returning?",
          answer:
            "Keep food sealed, clean up crumbs and leftovers, close gaps and address damp areas.",
        },
      ],
    },
  },
  desinfecao: {
    pt: {
      title: "Desinfeção profissional de espaços",
      methods: [
        "Tratamento de zonas afetadas por ácaros",
        "Desinfeção de superfícies de contacto frequente",
        "Nebulização e pulverização",
      ],
      faq: [
        {
          question: "Qual é a diferença entre limpeza e desinfeção?",
          answer:
            "A limpeza remove sujidade visível. A desinfeção destina-se a reduzir microrganismos em superfícies e espaços.",
        },
        {
          question: "De que depende a frequência da desinfeção?",
          answer:
            "Depende da utilização do espaço, da circulação de pessoas e das rotinas de limpeza.",
        },
      ],
    },
    en: {
      title: "Professional disinfection for indoor spaces",
      methods: [
        "Treatment of areas affected by mites",
        "Disinfection of frequently touched surfaces",
        "Fogging and spraying",
      ],
      faq: [
        {
          question: "How do cleaning and disinfection differ?",
          answer:
            "Cleaning removes visible dirt. Disinfection aims to reduce microorganisms on surfaces and in indoor spaces.",
        },
        {
          question: "What determines how often disinfection is needed?",
          answer:
            "It depends on how the space is used, how many people pass through it and its cleaning routine.",
        },
      ],
    },
  },
};
