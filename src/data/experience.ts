export type Experience = {
  id: string;
  org: string;
  orgFull: string;
  position: string;
  period: string;
  focusLabel: string;
  focus: string;
  description: string;
  areas: string[];
  theme: "face" | "orbit";
  /** Official logo, only if you have a genuine file: e.g. "/images/cdta-logo.png" */
  logo: string;
};

export const experiences: Experience[] = [
  {
    id: "cdta",
    org: "CDTA",
    orgFull: "Centre de Développement des Technologies Avancées",
    position: "AI Research Intern",
    period: "October 2026",
    focusLabel: "Research topic",
    focus: "Face Image Enhancement & Kinship Verification",
    description:
      "Research and experimentation involving facial image enhancement techniques and their application to kinship verification.",
    areas: ["Computer Vision", "Facial Image Processing", "Image Enhancement", "Deep Learning", "Biometrics"],
    theme: "face",
    logo: "",
  },
  {
    id: "asal",
    org: "ASAL",
    orgFull: "Algerian Space Agency",
    position: "GeoAI & Remote Sensing Intern",
    period: "September – October 2026",
    focusLabel: "Project",
    focus: "FireWatch-DZ: Daily Forest Fire Monitoring",
    description: "Work related to geospatial AI and remote sensing for forest fire monitoring.",
    areas: ["Remote Sensing", "Geospatial Analysis", "Artificial Intelligence", "Satellite Imagery"],
    theme: "orbit",
    logo: "",
  },
];
