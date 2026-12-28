import formula from "@/public/assets/mockup-formula.png";
import vip from "@/public/assets/mockup-vip.png";

// The only place programme details are written. Used by the home and programs pages.
export const programs = [
  {
    id: "formula",
    number: "90",
    badge: "90 days",
    title: "The Symptom Reversal Formula",
    summary: "A 90-day programme to build your root-cause plan and the habits to keep results long term.",
    lead: "Go from where you are now to clear next steps in 90 days. We find the root causes behind your symptoms and build a plan you can follow.",
    points: [
      "A personalised functional medicine coaching plan built around your root causes",
      "1-to-1 sessions, group sessions, unlimited support and 24/7 health concierge",
      "Understand the root causes and the strategies to improve or reverse them over time",
      "Build the mindset, confidence and knowledge to keep your progress going",
    ],
    cta: "Apply for the Formula",
    image: formula,
    alt: "The Symptom Reversal Formula shown on a monitor, laptop, tablet and phone",
  },
  {
    id: "accelerator",
    number: "12",
    badge: "12 months",
    title: "The Symptom Reversal Accelerator",
    summary: "A 12-month programme for people who want to go further, optimise and build lasting mastery of their health.",
    lead: "For people who have completed the Formula, or are ready to optimise further. A year of systems, structure and support to reach the best health of your life.",
    points: [
      "Find out what's still holding back how good you feel",
      "Develop a sustainable protocol aimed at your advanced health goals",
      "Learn advanced interventions, and how to use them safely and sustainably",
      "Build real mastery, so good health becomes an effortless part of your life",
    ],
    cta: "Apply for the Accelerator",
    image: vip,
    alt: "The Symptom Reversal Formula VIP shown on a monitor, laptop, tablet and phone",
  },
];
