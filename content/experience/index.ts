import { profileData } from '@/content/profile';
import { Experience } from '@/lib/types';

export const experienceData: Experience[] = [
  {
    title: "AI-Native Software Engineering",
    company: "Zero (zero.university)",
    date: "Simulated Experience",
    description: [
      "Shift-swap safety: built a board that checks 37 shift-swap requests against a store's posted schedule and approves, blocks, or holds each one with the reason. Next.js, Supabase.",
      "Guest message triage: built a service that routes urgent guest messages to a person ahead of routine refund questions. Python, FastAPI, Supabase.",
      "Store sales dashboard: built a dashboard that answers a store owner's plain-English questions about their orders with a short answer and a chart. TypeScript, Next.js, Vercel AI SDK."
    ],
    links: [
      { url: profileData.zeroProfileUrl, label: "Zero Portfolio" },
      { url: "https://github.com/MohammedVep/st-swap", label: "Shift-Swap Code" },
      { url: "https://github.com/MohammedVep/airbnb-agent", label: "Triage Code" },
      { url: "https://github.com/MohammedVep/merchant-analytics-dashboard", label: "Dashboard Code" }
    ]
  },
  {
    title: "InsureTech Hackathon",
    company: "Pie & AI",
    date: "August 2026",
    description: [
      "Delivered a working prototype in 24 hours: an insurance-shopping agent that takes a driver's details once and works through Ontario auto insurance sources.",
      "Built the Python and FastAPI backend and a web interface for comparing results.",
      "Mapped 60 insurers to 52 distinct rate sources, so the same price is not counted twice, and recorded evidence for each verified result."
    ],
    links: [{ url: "https://github.com/MohammedVep/InsurTech", label: "Code" }]
  },
  {
    title: "Fulfillment Associate",
    company: "Amazon Fulfillment",
    date: "October 2016 - Present",
    description: [
      "Process and prepare customer orders in a high-volume, fast-paced operation while meeting safety, accuracy, and quality requirements.",
      "Nearly ten years of adapting to changing workloads and supporting other teams through peak periods such as Prime and the holidays, alongside completing a diploma and an honours degree."
    ]
  }
];
