export const education = {
  school: "ENSIA",
  schoolFull: "École Nationale Supérieure d'Intelligence Artificielle",
  field: "Artificial Intelligence Engineering",
  start: 2023,
  end: 2028,
  currentYear: 4,
  totalYears: 5,
  courses: [
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing",
    "Time Series",
    "Data Mining",
    "Advanced Databases",
    "Network Security",
  ],
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  /** Verification link, only if you have a real one */
  url: string;
};

export const certifications: Certification[] = [
  { title: "Full-Stack Web Development", issuer: "Brainerx", year: "2024", url: "" },
  { title: "SQL for Data Management", issuer: "DataCamp", year: "2024", url: "" },
  { title: "Deep Learning", issuer: "Kaggle", year: "", url: "" },
  { title: "Computer Vision", issuer: "Kaggle", year: "", url: "" },
  { title: "NLP", issuer: "Simplilearn", year: "", url: "" },
];
