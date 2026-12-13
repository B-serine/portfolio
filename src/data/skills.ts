export type SkillGroup = {
  id: string;
  label: string;
  icon: "code" | "data" | "brain" | "eye" | "app" | "database";
  summary: string;
  skills: { name: string; note: string }[];
};

const s = (name: string, note: string) => ({ name, note });

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Programming languages",
    icon: "code",
    summary: "The languages behind the models, apps and queries.",
    skills: [
      s("Python", "Data, machine learning and AI"),
      s("C++", "Performance-minded programming"),
      s("Dart", "The language behind Flutter"),
      s("JavaScript", "Interactive web applications"),
      s("SQL", "Querying relational data"),
      s("PHP", "Server-side web pages"),
    ],
  },
  {
    id: "data",
    label: "Data science & ML",
    icon: "data",
    summary: "Exploring, modelling and visualising data.",
    skills: [
      s("NumPy", "Numerical arrays"),
      s("Pandas", "Tabular data wrangling"),
      s("Scikit-learn", "Classical machine learning"),
      s("SciPy", "Scientific computing"),
      s("Matplotlib", "Plotting"),
      s("Seaborn", "Statistical graphics"),
    ],
  },
  {
    id: "deep",
    label: "Deep learning & AI",
    icon: "brain",
    summary: "Building and experimenting with neural networks.",
    skills: [
      s("TensorFlow", "Deep learning framework"),
      s("Keras", "High-level neural network API"),
      s("PyTorch", "Research-friendly deep learning"),
      s("Hugging Face Transformers", "Pretrained transformer models"),
    ],
  },
  {
    id: "vision",
    label: "Computer vision & NLP",
    icon: "eye",
    summary: "Teaching machines to read images and language.",
    skills: [
      s("OpenCV", "Image processing and vision"),
      s("NLTK", "Language processing toolkit"),
      s("spaCy", "Production NLP pipelines"),
    ],
  },
  {
    id: "web",
    label: "Web & mobile",
    icon: "app",
    summary: "Turning ideas into interfaces people can use.",
    skills: [
      s("React.js", "Component-based interfaces"),
      s("Express.js", "Web APIs on Node"),
      s("Flutter", "Cross-platform mobile apps"),
      s("HTML", "Page structure"),
      s("CSS", "Layout and styling"),
      s("Tailwind CSS", "Utility-first styling"),
      s("Node.js", "JavaScript on the server"),
    ],
  },
  {
    id: "tools",
    label: "Databases & tools",
    icon: "database",
    summary: "Storing data and shipping the work.",
    skills: [
      s("MongoDB", "Document database"),
      s("Firebase", "App backend services"),
      s("Supabase", "Postgres-based backend"),
      s("MySQL", "Relational database"),
      s("Oracle", "Enterprise database"),
      s("Git", "Version control"),
      s("GitHub", "Code collaboration"),
      s("Docker", "Containers"),
      s("Jupyter Notebook", "Interactive experiments"),
      s("Linux", "Development environment"),
      s("Figma", "Interface design"),
      s("Arduino", "Electronics prototyping"),
    ],
  },
];
