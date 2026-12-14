// Fill in the empty strings as you confirm the facts. Empty fields are hidden on the site.
// An achievement is only shown when achievementVerified is true.

export type CompetitionEvent = {
  id: string;
  name: string;
  category: string; // e.g. "Hackathon", "Ideathon", "Datathon", "Conference"
  year: string;
  role: string;
  achievement: string; // e.g. "Winner"
  achievementVerified: boolean;
  project: string;
  photos: string[]; // e.g. ["/images/event-1.jpg"]
};

const blank = {
  category: "",
  year: "",
  role: "",
  achievement: "",
  achievementVerified: false,
  project: "",
  photos: [] as string[],
};

export const events: CompetitionEvent[] = [
  { ...blank, id: "forsa", name: "Forsa", category: "Datathon" },
  { ...blank, id: "technocraft", name: "Technocraft", category: "Hackathon" },
  // Once confirmed: achievement: "Winner", achievementVerified: true
  { ...blank, id: "eunioa", name: "Eunioa 2026(winners)", year: "2026", category: "Ideathon" },
  { ...blank, id: "aifest", name: "AiFest 2026", year: "2026", category: "Datathon" },
];
