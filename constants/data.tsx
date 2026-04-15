import React from "react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  featured?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  category: string;
  year: string;
  stack: string[];
  link: string;
  img: string;
}

export const SERVICES: Service[] = [
  {
    id: "01",
    title: "Custom Software",
    description:
      "Scalable end-to-end systems built for your exact business model.",
    featured: true,
    icon: (
      <div className="w-5 h-5 rounded-sm border border-primary-accent bg-primary-accent/20" />
    ),
  },
  {
    id: "02",
    title: "Mobile Development",
    description:
      "Native and cross-platform apps engineered for performance and retention.",
    icon: (
      <div className="w-5 h-5 rounded-full border border-primary-accent bg-primary-accent/20" />
    ),
  },
  {
    id: "03",
    title: "UI/UX Design",
    description:
      "Product design that converts. Human-centred, pixel-precise, brand-consistent.",
    icon: (
      <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[18px] border-l-transparent border-r-transparent border-b-primary-accent" />
    ),
  },
  {
    id: "04",
    title: "Cloud & DevOps",
    description:
      "Bulletproof infrastructure, CI/CD pipelines, and zero-downtime deployments.",
    featured: true,
    icon: (
      <div className="w-5 h-5 grid grid-cols-2 gap-[2px]">
        <div className="bg-primary-accent/60" />
        <div className="bg-primary-accent/60" />
        <div className="bg-primary-accent/60" />
        <div className="bg-primary-accent/60" />
      </div>
    ),
  },
  {
    id: "05",
    title: "AI & Automation",
    description:
      "Intelligent systems that turn operational friction into measurable competitive advantage.",
    icon: (
      <div className="w-5 h-5 flex items-center justify-center border border-primary-accent rotate-45" />
    ),
  },
  {
    id: "06",
    title: "Digital Strategy",
    description: "Technology roadmaps built on data, not guesswork.",
    icon: <div className="w-5 h-[2px] bg-primary-accent flex self-center" />,
  },
];

export const PROJECTS: Project[] = [
  {
    id: "rawdah",
    name: "rawdahkids.org",
    description:
      "Islamic EdTech Platform teaching the foundational concepts to young learners.",
    category: "EDTECH",
    year: "2024",
    stack: ["Next.js", "Tailwind", "GSAP"],
    link: "#",
    img: "linear-gradient(135deg, #0F0F1A 0%, #161625 100%)",
  },
  {
    id: "yelo",
    name: "Yelo Redesign",
    description: "A complete overhaul of a top-tier Car Rental Platform UI.",
    category: "MOBILITY",
    year: "2024",
    stack: ["Next.js", "Framer Motion", "Tailwind"],
    link: "#",
    img: "linear-gradient(135deg, #0F0F1A 0%, #161625 100%)",
  },
  {
    id: "360data",
    name: "360 Data App",
    description:
      "Performant Fintech Mobile App securing zero-latency transactions.",
    category: "FINTECH",
    year: "2023",
    stack: ["React Native", "Expo", "Node.js"],
    link: "#",
    img: "linear-gradient(135deg, #0F0F1A 0%, #161625 100%)",
  },
  {
    id: "sunnahhive",
    name: "SunnahHive",
    description:
      "Lightning-fast Hadith Search Engine powered by modern architecture.",
    category: "SEARCH",
    year: "2023",
    stack: ["Next.js", "Tailwind", "ElasticSearch"],
    link: "#",
    img: "linear-gradient(135deg, #0F0F1A 0%, #161625 100%)",
  },
];
