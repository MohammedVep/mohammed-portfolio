import { profileData } from '@/content/profile';
import { Experience } from '@/lib/types';

export const experienceData: Experience[] = [
  {
    title: "AI-Native Software Engineering",
    company: "Zero (zero.university)",
    date: "Simulated Experience",
    description: [
      "Strengthened my software engineering skills through simulated, scenario-based projects covering spec-driven development, API design and testing, AI integration, and stakeholder presentations.",
      "Shift-swap safety: analyzed 37 shift-swap requests from a store's group chat to help stop swaps that put tired or untrained people on the floor, using Next.js, Supabase, and Spec Kit.",
      "Guest message triage: designed a workflow that routes urgent guest messages to a person ahead of routine refund questions, using Python, FastAPI, Supabase, and Schemathesis.",
      "Store sales dashboard: built a live Shopify sales dashboard that answers store owners' questions before they miss a reorder, using TypeScript, Next.js, Recharts, and the Vercel AI SDK."
    ],
    link: {
      url: profileData.zeroProfileUrl,
      label: "View Zero Portfolio"
    }
  },
  {
    title: "Fulfillment Associate",
    company: "Amazon Fulfillment",
    date: "October 2016 - Present",
    description: [
      "At Amazon Fulfillment, I worked very well in high volume fulfillment operations in a fast-paced environment where accuracy, safety, and consistent execution of warehouse work can impact customer experience. I process, and prepare customer orders quickly while following safety, and quality requirements.",
      "Over nearly ten years, I worked in changing workloads, priorities, and met different business needs. I was able to adapt quickly as order volumes skyrocket, assignments change and if teams need support in different areas ensuring work is done during high demanding periods such as prime and peak."
    ]
  },
  {
    title: "InsureTech Hackathon",
    company: "Pie & AI",
    date: "August 2026",
    description: [
      "Built AI model with pathlib and python to predict optimal insurance rates for drivers.",
      "Utilized HTML for front end, JavaScript and Python for back end, to build insurance rate generator with superior coverage based on driving behavior and risk profiles.",
      "Designed and trained model using pathlib and python for InsurTech companies to help find cost efficiency for clients.",
      "Delivered a full working AI prototype in 24 hours with user facing interface for real time communication."
    ]
  }
];
