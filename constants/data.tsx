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

export interface Client {
  id: string;
  name: string;
  logo: string;
  industry: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface Metric {
  id: string;
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface CaseStudy {
  id: string;
  name: string;
  description: string;
  category: string;
  year: string;
  stack: string[];
  link: string;
  img: string;
  challenge: string;
  solution: string;
  results: {
    metric1: string;
    metric2: string;
    metric3: string;
  };
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  avatar: string;
  github?: string;
  twitter?: string;
}

export const SERVICES: Service[] = [
  {
    id: "01",
    title: "Custom Software",
    description:
      "Scalable end-to-end systems built for your exact business model.",
    icon: (
      <div className="w-5 h-5 rounded-sm border border-primary-accent bg-primary-accent/20" />
    ),
    featured: true,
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
      <div className="w-0 h-0 border-l-10 border-r-10 border-b-18 border-l-transparent border-r-transparent border-b-primary-accent" />
    ),
  },
  {
    id: "04",
    title: "Cloud & DevOps",
    description:
      "Bulletproof infrastructure, CI/CD pipelines, and zero-downtime deployments.",
    featured: true,
    icon: (
      <div className="w-5 h-5 grid grid-cols-2 gap-0.5">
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
    icon: <div className="w-5 h-0.5 bg-primary-accent flex self-center" />,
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

export const CLIENTS: Client[] = [
  {
    id: "client-01",
    name: "Rawdah",
    logo: "🎓",
    industry: "EdTech",
  },
  {
    id: "client-02",
    name: "Yelo",
    logo: "🚗",
    industry: "Mobility",
  },
  {
    id: "client-03",
    name: "360 Data",
    logo: "💰",
    industry: "FinTech",
  },
  {
    id: "client-04",
    name: "SunnahHive",
    logo: "🔍",
    industry: "Search",
  },
  {
    id: "client-05",
    name: "Tech Startup X",
    logo: "⚡",
    industry: "SaaS",
  },
  {
    id: "client-06",
    name: "Enterprise Corp",
    logo: "🏢",
    industry: "Enterprise",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-01",
    author: "Sarah Chen",
    role: "CEO",
    company: "Rawdah Kids",
    avatar: "SC",
    text: "LUXA didn't just build our platform—they reimagined how EdTech could work. The attention to detail and performance optimization was exceptional.",
    rating: 5,
  },
  {
    id: "test-02",
    author: "Marcus Johnson",
    role: "Founder",
    company: "Yelo",
    avatar: "MJ",
    text: "The redesign increased our conversion rate by 47% in the first month. Their team understood our vision and executed flawlessly.",
    rating: 5,
  },
  {
    id: "test-03",
    author: "Priya Sharma",
    role: "CTO",
    company: "360 Data",
    avatar: "PS",
    text: "Outstanding infrastructure work. Zero downtime deployment, sub-100ms API responses. Exactly what we needed.",
    rating: 5,
  },
  {
    id: "test-04",
    author: "David Al-Rashid",
    role: "Product Manager",
    company: "SunnahHive",
    avatar: "DA",
    text: "The ElasticSearch optimization made search 10x faster. Professional, responsive, and deeply technical.",
    rating: 5,
  },
];

export const METRICS: Metric[] = [
  {
    id: "metric-01",
    label: "Projects Delivered",
    value: "50+",
    icon: <div className="text-3xl">🚀</div>,
  },
  {
    id: "metric-02",
    label: "Avg. Page Load",
    value: "< 1.2s",
    icon: <div className="text-3xl">⚡</div>,
  },
  {
    id: "metric-03",
    label: "Client Satisfaction",
    value: "98%",
    icon: <div className="text-3xl">😊</div>,
  },
  {
    id: "metric-04",
    label: "Years Active",
    value: "5+",
    icon: <div className="text-3xl">📅</div>,
  },
];

export const ACHIEVEMENTS = [
  { label: "AWS Certified", icon: "🏆" },
  { label: "ISO 27001 Compliant", icon: "🔐" },
  { label: "Google Partner", icon: "⭐" },
  { label: "Carbon Neutral", icon: "🌱" },
];

export const TEAM: TeamMember[] = [
  {
    id: "team-01",
    name: "Alex Khan",
    role: "Founder & Lead Architect",
    specialty: "Full-stack systems design",
    avatar: "AK",
    github: "https://github.com",
    twitter: "https://twitter.com",
  },
  {
    id: "team-02",
    name: "Jordan Lee",
    role: "Senior Frontend Engineer",
    specialty: "UI/UX & Performance",
    avatar: "JL",
    github: "https://github.com",
    twitter: "https://twitter.com",
  },
  {
    id: "team-03",
    name: "Sam Patel",
    role: "DevOps & Infrastructure",
    specialty: "Cloud architecture",
    avatar: "SP",
    github: "https://github.com",
    twitter: "https://twitter.com",
  },
  {
    id: "team-04",
    name: "Casey Roberts",
    role: "Product Designer",
    specialty: "UX/UI Design Systems",
    avatar: "CR",
    github: "https://github.com",
    twitter: "https://twitter.com",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "rawdah",
    name: "rawdahkids.org",
    description:
      "Islamic EdTech Platform teaching foundational concepts to young learners.",
    category: "EDTECH",
    year: "2024",
    stack: ["Next.js", "Tailwind", "GSAP", "Node.js", "PostgreSQL"],
    link: "#",
    img: "linear-gradient(135deg, #0F0F1A 0%, #161625 100%)",
    challenge:
      "Create an engaging, accessible learning platform that works seamlessly on all devices while maintaining fast load times for users with varying connection speeds.",
    solution:
      "Built with Next.js for optimal performance, implemented progressive enhancement, SSR for critical content, and lazy loading for media. Integrated GSAP animations for engaging interactions without compromising accessibility.",
    results: {
      metric1: "99.9% uptime in 6 months",
      metric2: "< 1.5s LCP across all devices",
      metric3: "4.8/5 app rating (2500+ reviews)",
    },
  },
  {
    id: "yelo",
    name: "Yelo Redesign",
    description: "Complete overhaul of top-tier Car Rental Platform UI.",
    category: "MOBILITY",
    year: "2024",
    stack: ["Next.js", "Framer Motion", "Tailwind", "Node.js", "Stripe"],
    link: "#",
    img: "linear-gradient(135deg, #0F0F1A 0%, #161625 100%)",
    challenge:
      "Redesign a complex booking flow while increasing conversion rates and reducing cart abandonment without losing users.",
    solution:
      "Conducted user research, streamlined the booking process from 8 steps to 4, implemented real-time availability updates, and added Stripe integration for seamless payments.",
    results: {
      metric1: "47% increase in conversions",
      metric2: "63% reduction in cart abandonment",
      metric3: "2.3x faster booking completion",
    },
  },
];

export const TECH_STACK = [
  {
    category: "Frontend",
    tools: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    category: "Backend",
    tools: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL"],
  },
  {
    category: "DevOps",
    tools: ["Docker", "Kubernetes", "AWS", "CI/CD", "Terraform"],
  },
  { category: "Mobile", tools: ["React Native", "Expo", "Swift", "Kotlin"] },
];

export const RECENT_DEPLOYMENTS = [
  { project: "Rawdah v2.1", status: "live", time: "2 hours ago" },
  {
    project: "SunnahHive Search Optimization",
    status: "live",
    time: "5 hours ago",
  },
  { project: "Yelo Mobile App", status: "live", time: "12 hours ago" },
  { project: "360 Data Dashboard", status: "live", time: "1 day ago" },
];
