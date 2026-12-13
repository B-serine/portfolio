// Edit, add or remove projects here. Empty fields are hidden on the site.

export type Status = "Completed" | "In Progress" | "Research" | "Concept";

export const categories = [
  { id: "ai", label: "AI & data" },
  { id: "vision", label: "Vision, GeoAI & research" },
  { id: "security", label: "Cybersecurity & secure AI" },
  { id: "impact", label: "Real-world problems" },
  { id: "apps", label: "Web & mobile" },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type ArtKind =
  | "wave" | "series" | "dashboard" | "clusters" | "anomaly" | "warning" | "churn" | "text"
  | "report" | "competition" | "face" | "city" | "route" | "fire" | "typing" | "mail"
  | "recognition" | "quiz" | "chain" | "queue" | "export" | "warehouse" | "site" | "donate"
  | "shop" | "gym" | "game" | "food";

export type Project = {
  id: string;
  title: string;
  categories: CategoryId[];
  summary: string;
  problem: string;
  solution: string;
  /** Topic tags used on cards and in search */
  tags: string[];
  /** Tools you actually used, e.g. ["Python", "PyTorch"] */
  technologies: string[];
  contribution: string;
  status?: Status;
  github: string;
  demo: string;
  /** Screenshots, e.g. ["/projects/queueless-1.png"]. The first becomes the thumbnail. */
  images: string[];
  art: ArtKind;
};

// Featured projects, in display order. The first one gets the large card.
export const featuredIds = [
  "firewatch-dz",
  "face-enhancement",
  "radioml",
  "warehouse",
  "driving-assessment",
  "queueless",
  "behavioral-biometrics",
];

type Input = Pick<Project, "id" | "title" | "categories" | "summary" | "problem" | "solution" | "tags" | "art"> &
  Partial<Project>;

const project = (p: Input): Project => ({
  technologies: [],
  contribution: "",
  github: "",
  demo: "",
  images: [],
  ...p,
});

export const projects: Project[] = [
  project({
    id: "firewatch-dz", title: "FireWatch-DZ", categories: ["vision"], art: "fire",
    summary: "Daily forest fire monitoring with geospatial AI and remote sensing, from my internship at the Algerian Space Agency.",
    problem: "Keeping a daily watch on forest fires.",
    solution: "Work applying geospatial AI and remote sensing to satellite imagery for forest fire monitoring.",
    tags: ["GeoAI", "Remote sensing", "Satellite imagery"],
  }),
  project({
    id: "face-enhancement", title: "Facial Image Enhancement", categories: ["vision"], art: "face", status: "Research",
    summary: "Research on enhancing facial images and applying it to kinship verification, linked to my CDTA internship.",
    problem: "Enhancing facial images so they can better support tasks such as kinship verification.",
    solution: "Research and experimentation with facial image enhancement techniques.",
    tags: ["Computer vision", "Deep learning", "Biometrics"],
  }),
  project({
    id: "radioml", title: "RadioML Modulation Classification", categories: ["ai"], art: "wave",
    summary: "Deep learning that automatically classifies the modulation scheme of radio signals, using the RadioML dataset.",
    problem: "Identifying which modulation scheme a radio signal uses.",
    solution: "A deep learning approach to automatic modulation classification on the RadioML dataset.",
    tags: ["Deep learning", "Signals", "Classification"],
  }),
  project({
    id: "warehouse", title: "Airport Cargo Loading Optimization", categories: ["impact"], art: "warehouse",
    summary: "Optimizing airline cargo loading as a constrained 3D bin-packing problem.",
    problem: "Loading airline cargo efficiently while satisfying 3D packing constraints.",
    solution: "MILP and graph-based CP formulations with Branch & Bound, Genetic Algorithm, and Simulated Annealing solvers.",
    tags: ["AI", "Optimization", "Logistics"],
    github: "https://github.com/B-serine/Airport_Cargo_Loading_Optimization",
  }),
  project({
    id: "driving-assessment", title: "CDTA Driving Assessment", categories: ["vision"], art: "route",
    summary: "A data mining project that assesses driving behaviour from driving-related data.",
    problem: "Assessing how someone drives.",
    solution: "Data mining and analysis of driving-related data.",
    tags: ["Data mining", "Behaviour analysis"],
    github: "https://github.com/B-serine/CDTA-Driver-Assessment",
  }),
  project({
    id: "queueless", title: "Queueless", categories: ["impact"], art: "queue",
    summary: "Digital queue management intended to cut waiting time and make queuing less painful.",
    problem: "Long waits and a poor queuing experience.",
    solution: "A digital queue management solution.",
    tags: ["Queue management", "App"],
  }),
  project({
    id: "behavioral-biometrics", title: "Behavioral Biometric Authentication", categories: ["security"], art: "typing", status: "Concept",
    summary: "Recognising users by their typing rhythm and mouse movement patterns.",
    problem: "Helping to identify users beyond what they type, by how they behave.",
    solution: "A behavioral authentication concept analysing typing rhythm and mouse movements.",
    tags: ["Biometrics", "Cybersecurity", "Machine learning"],
    github: "https://github.com/B-serine/Behavioral-authentication",
  }),
  project({
    id: "time-series", title: "Time Series Analysis & Forecasting", categories: ["ai"], art: "series",
    summary: "Studying trends and seasonality in temporal data, and forecasting what comes next.",
    problem: "Understanding how data changes over time and anticipating it.",
    solution: "Analysis of trends and seasonality with forecasting approaches.",
    tags: ["Time series", "Forecasting"],
  }),
  project({
    id: "bi-dashboards", title: "Business Intelligence Dashboards", categories: ["ai"], art: "dashboard",
    summary: "Interactive dashboards that present data insights and support decisions.",
    problem: "Making data understandable for decision-making.",
    solution: "Interactive dashboards presenting the insights.",
    tags: ["Business intelligence", "Visualisation"],
  }),
  project({
    id: "segmentation", title: "Customer Segmentation", categories: ["ai"], art: "clusters",
    summary: "Clustering customers into groups with similar characteristics.",
    problem: "Finding meaningful groups within a customer base.",
    solution: "Data analysis and clustering.",
    tags: ["Clustering", "Data analysis"],
  }),
  project({
    id: "electricity", title: "Electricity Consumption Forecasting & Anomaly Detection", categories: ["ai", "impact"], art: "anomaly",
    summary: "Forecasting electricity consumption and spotting unusual usage patterns.",
    problem: "Anticipating demand and noticing consumption that looks wrong.",
    solution: "Data-driven consumption analysis, forecasting and anomaly detection.",
    tags: ["Forecasting", "Anomaly detection", "Energy"],
  }),
  project({
    id: "dropout", title: "Student Dropout Early Warning", categories: ["ai", "impact"], art: "warning",
    summary: "An analytical solution to identify students who may be at risk of dropping out, early.",
    problem: "Students at risk of dropping out need to be noticed early.",
    solution: "An analytical early warning system.",
    tags: ["Education", "Prediction"],
  }),
  project({
    id: "churn", title: "Customer Intelligence & Churn Prediction", categories: ["ai"], art: "churn",
    summary: "Customer analytics and churn prediction to understand behaviour and retention.",
    problem: "Understanding why customers stay or leave.",
    solution: "Customer analytics and churn prediction.",
    tags: ["Churn", "Analytics", "Prediction"],
  }),
  project({
    id: "sentiment", title: "Sentiment Analysis for Product Owners", categories: ["ai"], art: "text",
    summary: "NLP analysis of customer opinions and product feedback.",
    problem: "Making sense of what customers say about a product.",
    solution: "NLP-based sentiment analysis of opinions and feedback.",
    tags: ["NLP", "Sentiment analysis"],
  }),
  project({
    id: "radiology", title: "Radiology Report Structuring Assistant", categories: ["ai"], art: "report", status: "Concept",
    summary: "An NLP concept that turns free-text radiology reports into structured information.",
    problem: "Radiology reports are unstructured text.",
    solution: "An NLP-oriented concept for extracting structured information from them.",
    tags: ["NLP", "Healthcare"],
  }),
  project({
    id: "kaggle", title: "Kaggle Competitions", categories: ["ai"], art: "competition",
    summary: "A collection of experiments, machine learning challenges and hands-on learning projects.",
    problem: "Practising machine learning on varied, concrete challenges.",
    solution: "Experiments and competition entries.",
    tags: ["Machine learning", "Competitions"],
  }),
  project({
    id: "urban-sprawl", title: "Urban Sprawl Analysis", categories: ["vision"], art: "city",
    summary: "Analysing urban growth, compactness and fragmentation across cities using Landsat imagery from 2000 to 2024.",
    problem: "Seeing how urban areas have expanded over time.",
    solution: "Classifying built-up areas, computing sprawl metrics, and comparing results with GHSL and accuracy evaluation.",
    tags: ["Geospatial", "Landsat", "Remote sensing"],
    github: "https://github.com/B-serine/Urban_Sprawl",
  }),
  project({
    id: "email-spoof", title: "Email Spoof Detection", categories: ["security"], art: "mail",
    summary: "Identifying potentially spoofed emails and phishing-related threats.",
    problem: "Spoofed and phishing emails that pose as trusted senders.",
    solution: "A cybersecurity solution designed to flag potential spoofing.",
    tags: ["Cybersecurity", "Phishing"],
  }),
  project({
    id: "face-recognition", title: "Face Recognition", categories: ["security"], art: "recognition",
    summary: "A computer vision application that recognises identity from a face.",
    problem: "Recognising who a person is from their face.",
    solution: "A computer vision application for facial identity recognition.",
    tags: ["Computer vision", "Biometrics"],
  }),
  project({
    id: "security-quiz", title: "MyKidTopia Kids Quiz App", categories: ["apps"], art: "quiz",
    summary: "A quiz app that makes learning interactive and fun for kids.",
    problem: "Giving children an engaging way to learn through quizzes.",
    solution: "A kids' quiz application with interactive questions.",
    tags: ["Kids", "Education", "Quiz"],
    github: "https://github.com/B-serine/My_KidTopia",
  }),
  project({
    id: "blockchain", title: "Tokenized Reward & Credential System", categories: ["security"], art: "chain",
    summary: "A tokenized reward and credential system built around verifiable digital credentials.",
    problem: "Rewards and credentials that others can verify.",
    solution: "A tokenized system for issuing and verifying rewards and credentials.",
    tags: ["Blockchain", "Credentials"],
    github: "https://github.com/B-serine/-Tokenized-Reward-credential-system",
  }),
  project({
    id: "export", title: "Algeria Export Opportunities Detection", categories: ["impact"], art: "export",
    summary: "Using data and machine learning to explore export opportunities for Algeria.",
    problem: "Finding promising export opportunities for Algeria.",
    solution: "An analytical project using data and machine learning.",
    tags: ["Machine learning", "Economics"],
  }),
  project({
    id: "site-tracking", title: "Chantify", categories: ["impact"], art: "site",
    summary: "Tracking workers and the time spent on construction sites.",
    problem: "Knowing who is on site and for how long.",
    solution: "A digital time tracking solution.",
    tags: ["Tracking", "Construction"],
    github: "https://github.com/B-serine/Chantify",
  }),
  project({
    id: "jouuud", title: "Jouuud Donation Platform", categories: ["apps"], art: "donate",
    summary: "A platform that connects donors with causes and makes donating easier.",
    problem: "Connecting people who want to give with causes that need it.",
    solution: "A donation platform.",
    tags: ["Web", "Social good"],
  }),
  project({
    id: "msla", title: "MSLA E-Commerce Website", categories: ["apps"], art: "shop",
    summary: "An e-commerce website with product listings and an online shopping experience.",
    problem: "Selling products online in a clear way.",
    solution: "An online storefront with product listings and a purchasing flow.",
    tags: ["Web", "E-commerce"],
    github: "https://github.com/B-serine/MSLA",
  }),
  project({
    id: "cake-store", title: "CakeStore E-Commerce Website", categories: ["apps"], art: "food",
    summary: "An e-commerce website for browsing and ordering cakes online.",
    problem: "Making it easy to browse and order cakes online.",
    solution: "An online cake storefront with product listings and ordering.",
    tags: ["Web", "E-commerce"],
    github: "https://github.com/B-serine/CakeStore",
  }),
  project({
    id: "gym", title: "Gym Platform", categories: ["apps"], art: "gym",
    summary: "A fitness website with workout plans, coaches and a shop.",
    problem: "Bringing training plans, coaches and equipment to one place.",
    solution: "A fitness-oriented website with plans, coaches and a shop.",
    tags: ["Web", "Fitness"],
  }),
  project({
    id: "games", title: "Games Applications", categories: ["apps"], art: "game",
    summary: "Interactive games and applications for web and mobile.",
    problem: "Making interactive experiences that are enjoyable to use.",
    solution: "Games and applications for web and mobile.",
    tags: ["Web", "Mobile", "Games"],
  }),
  project({
    id: "food", title: "Food Ordering Application", categories: ["apps"], art: "food", status: "Concept",
    summary: "A mobile app concept for browsing menus and ordering meals.",
    problem: "Browsing a menu and ordering without friction.",
    solution: "A mobile application concept.",
    tags: ["Mobile", "Food"],
  }),
];
