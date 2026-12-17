// Single source of truth for everything shown on the site.
// Update this file (and /public/Abhishek_Resume.pdf) when the resume changes.

export const SITE_URL = "https://abhishekk.vercel.app";

export const profile = {
  name: "Abhishek Kumar",
  firstName: "Abhishek",
  role: "Tech Lead / Engineering Manager",
  stack: "React Native · React · Next.js · Node.js",
  location: "Bangalore, India",
  // Set to false to hide the "open to roles" badge in the hero.
  openToRoles: true,
  openToRolesText: "Open to Tech Lead & Engineering Manager roles",
  headline:
    "I build consumer mobile & web products from zero to scale, and lead the teams that ship them.",
  summary:
    "Tech Lead and Engineering Manager with 10+ years building consumer mobile and web products. I've built three apps from scratch and led teams of 4 to 10 engineers across gaming (MPL), e-commerce (Wakefit) and opinion trading (HAANAA). Hands-on in React Native, React, Next.js, TypeScript and Node.js on AWS, with ownership of architecture, delivery, code quality, hiring and appraisals.",
  email: "abhishek0909kumar@gmail.com",
  phone: "+91 98886 30787",
  phoneHref: "tel:+919888630787",
  linkedin: "https://linkedin.com/in/abhishek0909",
  linkedinLabel: "linkedin.com/in/abhishek0909",
  github: "https://github.com/abhishekk09",
  resumePdf: "/Abhishek_Resume.pdf",
  headshot: "/abhishek-headshot.webp",
};

export const stats = [
  { value: "10+", label: "Years building consumer products" },
  { value: "3", label: "Apps built from scratch" },
  { value: "10", label: "Engineers led at peak" },
  { value: "30%", label: "Team productivity uplift at Wakefit" },
];

export const pillars = [
  {
    title: "Mobile & web architecture",
    body: "Modular React Native and React/Next.js platforms on AWS, designed to scale with the product and the team.",
    icon: "layers",
  },
  {
    title: "Engineering leadership",
    body: "Hiring, mentoring, code reviews, growth paths and appraisals for teams of 4 to 10 engineers.",
    icon: "users",
  },
  {
    title: "Predictable delivery",
    body: "Agile sprint planning, backlog grooming and close work with product, design and QA to ship on time.",
    icon: "rocket",
  },
  {
    title: "Reliability & velocity",
    body: "Feature flags, remote config, crash reporting and monitoring that let teams ship fast without breaking things.",
    icon: "shield",
  },
] as const;

export type Role = {
  company: string;
  companyNote?: string;
  title: string;
  location?: string;
  period: string;
  current?: boolean;
  domain: string;
  highlights: string[];
  tech: string[];
};

export const experience: Role[] = [
  {
    company: "HAANAA",
    companyNote: "Opinion Trading Platform",
    title: "Tech Lead, Frontend",
    period: "Apr 2025 – Present",
    current: true,
    domain: "Opinion trading",
    highlights: [
      "Lead a team of 4+ engineers building the product from scratch.",
      "Architected a scalable, modular platform: React Native mobile apps on AWS (EC2, S3, Lambda, RDS, CloudFront).",
      "Built feature-flag management and dynamic configuration with Firebase Remote Config, shipping features and content changes without app store resubmissions.",
      "Introduced performance monitoring and logging with Firebase Crashlytics and Sentry, speeding up debugging and improving reliability.",
      "Run sprint planning in JIRA, mentor engineers and review code; work closely with product, design and QA to ship on time.",
    ],
    tech: ["React Native", "TypeScript", "AWS", "Firebase Remote Config", "Crashlytics", "Sentry"],
  },
  {
    company: "Wakefit",
    title: "Tech Lead",
    location: "Bangalore",
    period: "May 2024 – Apr 2025",
    domain: "E-commerce",
    highlights: [
      "Led a team of 8+ engineers building and maintaining the customer-facing e-commerce platform.",
      "Drove adoption of agile practices, raising team productivity by 30% and cutting time to market by 20%.",
      "Designed a scalable platform architecture with React.js, Node.js and AWS.",
      "Owned planning, sprint execution and backlog grooming in JIRA; mentored developers and ran code reviews.",
    ],
    tech: ["React.js", "Node.js", "AWS", "Agile", "JIRA"],
  },
  {
    company: "Freelance",
    title: "Tech Lead / SDE-III",
    location: "India",
    period: "Nov 2023 – Apr 2024",
    domain: "Multiple clients",
    highlights: [
      "Fantasy gaming app for a startup (React Native, Redux).",
      "Real-estate buy/sell app (React Native).",
      "Food-processing skills platform for a Canadian NGO (React Native, React, Redux).",
      "Indian stock market application for a client (React, Tailwind CSS).",
    ],
    tech: ["React Native", "React", "Redux", "Tailwind CSS"],
  },
  {
    company: "MPL",
    companyNote: "Mobile Premier League",
    title: "SDE-III (Engineering Manager)",
    location: "Bangalore",
    period: "Nov 2020 – Oct 2023",
    domain: "Gaming",
    highlights: [
      "Managed a team of 5–10 engineers, owning growth paths, appraisals and motivation.",
      "Led key features of the MPL gaming app in React Native: payments, login, home, profile, leaderboard and offers.",
      "Integrated Google Analytics and Firebase for user tracking, push notifications and crash reporting.",
    ],
    tech: ["React Native", "Firebase", "Google Analytics", "Payments"],
  },
  {
    company: "Recrosoft Pvt. Ltd.",
    companyNote: "for MPL",
    title: "SDE-II",
    location: "Bangalore",
    period: "Aug 2018 – Nov 2020",
    domain: "Gaming",
    highlights: [
      "Built multiple features for the MPL app in React Native, integrating third-party plugins and APIs.",
      "Delivered localization, push notifications and auction features with a focus on performance and UX.",
    ],
    tech: ["React Native", "Localization", "Push notifications"],
  },
  {
    company: "Igniva Infotech",
    title: "Front End Software Developer",
    location: "Chandigarh",
    period: "May 2017 – Jul 2018",
    domain: "Services",
    highlights: [
      "Built components for multiple React Native apps; developed REST services with Node.js and MongoDB.",
    ],
    tech: ["React Native", "Node.js", "MongoDB"],
  },
  {
    company: "Safaltek",
    title: "Software Developer",
    location: "Chandigarh",
    period: "Jun 2016 – May 2017",
    domain: "Maritime",
    highlights: ["Built mobile apps for the maritime industry: fleet management and vessel auditing."],
    tech: ["Mobile"],
  },
];

export const caseStudies = [
  {
    company: "HAANAA",
    tag: "Opinion trading · 0 → 1",
    title: "Built a trading platform's mobile apps from scratch",
    problem:
      "A new opinion trading product needed mobile apps that could change fast without waiting on app store reviews.",
    outcome: [
      "Modular React Native architecture on AWS",
      "Feature flags & remote config: ship without resubmitting",
      "Crashlytics + Sentry observability from day one",
    ],
    team: "Leading 4+ engineers",
  },
  {
    company: "Wakefit",
    tag: "E-commerce · Scale",
    title: "Made a customer-facing e-commerce team faster",
    problem:
      "An 8+ engineer team running the customer-facing storefront needed faster, more predictable delivery.",
    outcome: [
      "+30% team productivity",
      "−20% time to market",
      "Scalable React.js + Node.js + AWS architecture",
    ],
    team: "Led 8+ engineers",
  },
  {
    company: "MPL",
    tag: "Gaming · Consumer app",
    title: "Owned the core journeys of a large gaming app",
    problem:
      "MPL's React Native gaming app needed its money and engagement flows built and run reliably.",
    outcome: [
      "Payments, login, home, profile, leaderboard & offers",
      "Analytics, push notifications & crash reporting",
      "5 years from SDE-II to Engineering Manager",
    ],
    team: "Managed 5–10 engineers",
  },
];

export const skills = [
  {
    group: "Frontend & Mobile",
    items: [
      "React Native", "React.js", "Next.js", "TypeScript", "JavaScript", "Redux",
      "Redux Toolkit", "RTK Query", "Zustand", "Reanimated", "Fabric", "JSI",
      "HTML", "CSS", "Tailwind CSS",
    ],
  },
  {
    group: "Backend & Data",
    items: [
      "Node.js", "Express.js", "Java", "MongoDB", "PostgreSQL", "DynamoDB",
      "Redis", "Kafka", "Flink", "REST APIs",
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      "AWS EC2", "S3", "Lambda", "RDS", "CloudFront", "Docker", "Kubernetes",
      "CI/CD", "Firebase Remote Config", "Crashlytics", "Firebase Analytics",
      "Sentry", "Google Analytics",
    ],
  },
  {
    group: "Leadership",
    items: [
      "Team building", "Hiring", "Mentoring", "Code reviews", "System design",
      "Architecture decisions", "Sprint planning", "Agile / JIRA", "Appraisals",
    ],
  },
];

export const domains = ["Gaming", "E-commerce", "Opinion trading", "Stock markets", "Real estate", "EdTech / NGO", "Maritime"];

export const education = {
  degree: "B.E., Computer Science",
  school: "Chitkara University",
  location: "Baddi, Himachal Pradesh",
  period: "2012 – 2016",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Impact" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
