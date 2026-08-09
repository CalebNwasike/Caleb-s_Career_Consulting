// Sample data for the Mission Control preview.
// Replaced by Supabase queries once auth + database land in v2.

export type WeekStatus = "completed" | "in_progress" | "upcoming";

export type TimelineWeek = {
  number: number;
  title: string;
  objective: string;
  status: WeekStatus;
};

export const TIMELINE: TimelineWeek[] = [
  {
    number: 1,
    title: "The North Star",
    objective: "Lock in the career path that actually fits you.",
    status: "completed",
  },
  {
    number: 2,
    title: "Market Pulse",
    objective: "Read the market — growing fields vs. sinking sand.",
    status: "completed",
  },
  {
    number: 3,
    title: "The Brand",
    objective: "Resume + LinkedIn that recruiters can't ignore.",
    status: "in_progress",
  },
  {
    number: 4,
    title: "The Ecosystem",
    objective: "Leverage your school, network, and environment.",
    status: "upcoming",
  },
  {
    number: 5,
    title: "The Skill Stack",
    objective: "Map the exact skills to build now.",
    status: "upcoming",
  },
];

export type Session = {
  id: string;
  title: string;
  date: string;
  keyWin: string;
};

export const SESSIONS: Session[] = [
  {
    id: "week-1",
    title: "Week 1 — The North Star",
    date: "Sep 14, 2026",
    keyWin: "Locked in target roles and why they fit.",
  },
  {
    id: "week-2",
    title: "Week 2 — Market Pulse",
    date: "Sep 21, 2026",
    keyWin: "Shortlisted three high-upside career lanes.",
  },
  {
    id: "week-3",
    title: "Week 3 — The Brand",
    date: "Sep 28, 2026",
    keyWin: "Rebuilt resume for precision targeting.",
  },
];

export const ACTION_ITEMS = [
  "Finish the tailored resume draft for your top target role",
  "Update your LinkedIn headline using the Week 3 formula",
  "Send two outreach messages using the provided script",
  "Log your target role shortlist in the tracker",
];
