// Your personal information. Edit the text here; the components update themselves.
// Your phone number is deliberately not stored anywhere in this project.

export const profile = {
  name: "Serine Boutiche",
  title: "AI & Full-Stack Developer",
  headline: "Turning ideas into intelligent solutions.",
  intro:
    "Exploring the intersection of Artificial Intelligence, technology, and creativity, building solutions that make a difference.",
  statement: "I believe technology becomes meaningful when it solves real problems.",
  about: [
    "I'm a fourth-year Artificial Intelligence engineering student at ENSIA, the École Nationale Supérieure d'Intelligence Artificielle in Algeria.",
    "I enjoy building end-to-end solutions, from machine learning and deep learning models to full-stack web and mobile applications.",
  ],
  // Optional portrait: put a file in public/images and write e.g. "/images/serine.jpg"
  portrait: "",
  email: "serine.boutiche@ensia.edu.dz",
  linkedin: "https://www.linkedin.com/in/serine-boutiche-b17699323/",
  github: "https://github.com/B-serine",
  closing: "Every good idea starts small, then grows its wings.",
};

export const aboutCards = [
  {
    title: "How I build",
    text: "End to end: from the model to the web or mobile app people actually use.",
  },
  {
    title: "What drives me",
    text: "Seeing practical results from the things I build, and solving problems that are real.",
  },
  {
    title: "Staying curious",
    text: "Experimenting with new technologies, joining competitions and developing my skills continuously.",
  },
];

export const domains = [
  "Artificial Intelligence & Machine Learning",
  "Computer Vision",
  "Natural Language Processing",
  "Geospatial AI & Remote Sensing",
  "Cybersecurity & Biometrics",
  "Data Science & Analytics",
  "Full-Stack & Mobile Development",
  "Real-world problem solving",
];

export const languages = [
  { name: "Arabic", greeting: "مرحبا", lang: "ar", level: "Native", step: 4 },
  { name: "English", greeting: "Hello", lang: "en", level: "Advanced", step: 3 },
  { name: "French", greeting: "Bonjour", lang: "fr", level: "Intermediate", step: 2 },
  { name: "Chinese", greeting: "你好", lang: "zh", level: "Beginner", step: 1 },
];

export const interests = [
  { name: "AI security & computer vision", icon: "shield", note: "Where models meet trust." },
  { name: "Video editing", icon: "video", note: "Telling a story cut by cut." },
  { name: "Photography", icon: "camera", note: "Noticing light and detail." },
  { name: "Graphic design", icon: "design", note: "Giving ideas a shape." },
  { name: "Travel & exploration", icon: "travel", note: "New places, new questions." },
] as const;
