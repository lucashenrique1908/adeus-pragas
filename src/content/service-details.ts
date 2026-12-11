import type { services } from "./services";

type ServiceCopy = { title: string; methods: readonly string[] };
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
      ],
    },
    en: {
      title: "Treatment for bed bugs",
      methods: [
        "Inspection of affected areas",
        "Heat treatment",
        "Targeted insecticide application",
        "Vacuuming",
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
    },
    en: {
      title: "Subterranean termite control",
      methods: [
        "Inspection and diagnosis",
        "Termite bait",
        "Preventive barrier",
        "Monitoring",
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
    },
    en: {
      title: "Managing ant infestations",
      methods: [
        "Inspection and identification",
        "Baits and gel",
        "Targeted spraying",
        "Reducing access points and food sources",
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
    },
    en: {
      title: "Professional disinfection for indoor spaces",
      methods: [
        "Treatment of areas affected by mites",
        "Disinfection of frequently touched surfaces",
        "Fogging and spraying",
      ],
    },
  },
};
