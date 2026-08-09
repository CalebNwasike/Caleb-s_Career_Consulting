export type Week = {
  number: number;
  title: string;
  hook: string;
  body: string;
  takeaways: string[];
};

export const BLUEPRINT: Week[] = [
  {
    number: 1,
    title: "The North Star",
    hook: "Stop guessing.",
    body: "We lock in the career path that actually fits your strengths, interests, and goals so you're not wasting years in a field you hate.",
    takeaways: [
      "A clear target role or path",
      "An understanding of why it fits you",
      "Simple next steps so you're not stuck in “I don't know” mode",
    ],
  },
  {
    number: 2,
    title: "Market Pulse",
    hook: "Don't build a career on sinking sand.",
    body: "I show you how to read the market so you know which fields are growing, which are dying, and where the real opportunities are.",
    takeaways: [
      "A short list of high-upside career lanes",
      "A sense of which industries are worth your time",
      "A clearer idea of how your interests line up with real demand",
    ],
  },
  {
    number: 3,
    title: "The Brand",
    hook: "Stop sending resumes into a black hole.",
    body: "We rebuild how you present yourself so recruiters and hiring managers actually pay attention.",
    takeaways: [
      "A tighter, cleaner resume tailored to your target roles",
      "A sharper LinkedIn profile that tells a clear story",
      "Language for emails, DMs, and applications so you don't sound generic",
    ],
  },
  {
    number: 4,
    title: "The Ecosystem",
    hook: "This is the secret sauce.",
    body: "We break down how to use your school, your environment, and your current network so you're not trying to do this alone.",
    takeaways: [
      "A simple networking plan that doesn't feel fake",
      "Clear ways to use your college, clubs, professors, or community",
      "Why where you are right now still has leverage",
    ],
  },
  {
    number: 5,
    title: "The Skill Stack",
    hook: "The final piece.",
    body: "We map out the exact skills you need to be working on now so you can actually compete for the roles you want.",
    takeaways: [
      "A focused skill roadmap instead of 20 random tutorials",
      "Clarity on what matters for internships and first jobs",
      "A plan to keep leveling up after the program ends",
    ],
  },
];

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "How do the cohorts actually work?",
    answer:
      "It's a 5-week intensive. One high-impact session per week focused on a specific pillar of the blueprint, followed by review and dedicated Q&A. You get the system, the roadmap, and the accountability to actually execute it.",
  },
  {
    question: "What happens if I miss a session?",
    answer:
      "The sessions are the core of the value, but life happens. Every session is recorded and shared with your cohort along with that week's resources. Just catch up before the next week starts so you stay on pace with the group.",
  },
  {
    question: "Is this a guarantee I'll get into a top school?",
    answer:
      "No one can guarantee an admission officer's decision. What I do guarantee is that your child will stop guessing and start operating with a professional-grade strategy that makes them a high-signal candidate. I give them the tools and structure to present themselves as the obvious choice.",
  },
  {
    question: "I'm already slammed with classes. Can I actually do this?",
    answer:
      "This isn't another class; it's a shortcut. The goal is to stop you from wasting hours on the wrong things. We spend about 90 minutes a week sharpening your approach so the rest of your time goes into actions that actually move the needle.",
  },
];
