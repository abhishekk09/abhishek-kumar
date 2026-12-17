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
    "Engineering Manager and Tech Lead with 10+ years building, debugging and shipping production web and mobile applications. I've built three apps from scratch and led teams of 4 to 10 engineers across gaming (MPL), e-commerce (Wakefit), opinion trading (HAANAA) and now JUMBO. Hands-on across React Native, React, Next.js, Node.js, Python, SQL and AWS, with ownership of architecture, code quality, release workflows, delivery, hiring and mentoring.",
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
    title: "Reliability & debugging",
    body: "Root-cause analysis of production issues, crash reporting, monitoring, feature flags and clean release workflows that let teams ship fast without breaking things.",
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
    company: "JUMBO",
    companyNote: "Zumbo Innovations Pvt. Ltd.",
    title: "EM / Technical Lead",
    location: "Bangalore",
    period: "Feb 2026 – Present",
    current: true,
    domain: "Mobile app",
    highlights: [
      "Lead technical development of a production application while staying hands-on in architecture, implementation, debugging, code reviews and engineering decisions.",
      "Designed and implemented a scalable mobile application architecture in React Native and JavaScript, backed by AWS.",
      "Established a structured Git branching and release workflow, improving code organization and reducing production integration bottlenecks.",
      "Investigate production issues and failures with Firebase Crashlytics and Sentry, finding root causes and coordinating fixes.",
      "Implemented Singular for marketing attribution and app analytics.",
      "Review code for correctness, maintainability, performance, edge cases and production readiness; mentor engineers on debugging and code quality.",
    ],
    tech: ["React Native", "JavaScript", "AWS", "Crashlytics", "Sentry", "Singular", "Git"],
  },
  {
    company: "HAANAA",
    companyNote: "Opinion Trading Platform",
    title: "Tech Lead",
    location: "India",
    period: "Apr 2025 – Nov 2025",
    domain: "Opinion trading",
    highlights: [
      "Led development of an opinion-trading platform from the ground up with a team of 4+ engineers, from architecture to production delivery.",
      "Designed and built the React Native mobile app on AWS (EC2, S3, Lambda, RDS, CloudFront), with APIs and backend functionality in Node.js.",
      "Implemented feature flags and dynamic configuration with Firebase Remote Config, shipping changes without app store releases.",
      "Set up monitoring and crash reporting with Firebase Crashlytics and Sentry; diagnosed defects, crashes and performance issues across frontend and backend.",
      "Ran sprint planning and delivery in JIRA and reviewed code for correctness, maintainability and production reliability.",
    ],
    tech: ["React Native", "Node.js", "AWS", "Firebase Remote Config", "Crashlytics", "Sentry"],
  },
  {
    company: "Wakefit",
    title: "Tech Lead",
    location: "Bangalore",
    period: "May 2024 – Apr 2025",
    domain: "E-commerce",
    highlights: [
      "Led a team of 8+ engineers on a large-scale, customer-facing e-commerce platform built with React.js, Node.js and AWS.",
      "Drove adoption of agile practices, raising team productivity by 30% and cutting time to market by 20%.",
      "Designed and implemented scalable frontend and backend components, and took part in architecture and technical design decisions.",
      "Debugged production issues across application layers to find root causes and ship reliable fixes.",
      "Owned planning, sprint execution and backlog grooming in JIRA; ran code reviews focused on quality, performance and reliability.",
    ],
    tech: ["React.js", "Node.js", "JavaScript", "AWS", "JIRA"],
  },
  {
    company: "Freelance",
    title: "Tech Lead / SDE-III",
    location: "India",
    period: "Nov 2023 – Apr 2024",
    domain: "Multiple clients",
    highlights: [
      "Fantasy gaming app for a startup (React Native, JavaScript, Redux).",
      "Real-estate app for buying and selling residential properties (React Native).",
      "Skills platform for a Canadian NGO (React, React Native, Redux).",
      "Indian stock-market web application (React, Tailwind CSS).",
      "Covered API integration, debugging, UI and production issue resolution, adapting to each client's codebase and architecture.",
    ],
    tech: ["React Native", "React", "Redux", "Tailwind CSS"],
  },
  {
    company: "MPL",
    companyNote: "Mobile Premier League",
    title: "SDE-III / Engineering Manager",
    location: "Bangalore",
    period: "Nov 2020 – Oct 2023",
    domain: "Gaming",
    highlights: [
      "Managed and mentored a team of 5–10 engineers, owning growth paths and appraisals, while contributing to architecture and implementation.",
      "Built critical platform functionality in React Native: payments, authentication, home, profile, leaderboard and offers.",
      "Investigated and resolved bugs, crashes, performance issues and production defects.",
      "Integrated Google Analytics and Firebase for user tracking, push notifications and crash reporting.",
      "Ran code reviews and branching and release workflows on GitHub and Bitbucket.",
    ],
    tech: ["React Native", "JavaScript", "Firebase", "Google Analytics", "Payments"],
  },
  {
    company: "Recrosoft Pvt. Ltd.",
    companyNote: "for MPL",
    title: "SDE-II",
    location: "Bangalore",
    period: "Aug 2018 – Nov 2020",
    domain: "Gaming",
    highlights: [
      "Built production features for the MPL app in React Native, integrating third-party APIs, SDKs and plugins.",
      "Delivered localization, push notifications and auction features.",
      "Found and fixed performance bottlenecks, improving app responsiveness and reliability.",
    ],
    tech: ["React Native", "JavaScript", "Localization", "Push notifications"],
  },
  {
    company: "Igniva Infotech",
    title: "Front End Software Developer",
    location: "Chandigarh",
    period: "May 2017 – Jul 2018",
    domain: "Services",
    highlights: [
      "Built reusable components for React Native apps.",
      "Developed backend services with Node.js, REST APIs and MongoDB.",
      "Worked on frontend architecture, API integration, debugging and app performance.",
    ],
    tech: ["React Native", "Node.js", "MongoDB"],
  },
  {
    company: "Safaltek",
    title: "Software Developer",
    location: "Chandigarh",
    period: "Jun 2016 – May 2017",
    domain: "Maritime",
    highlights: [
      "Built and maintained mobile apps for the maritime industry: fleet management and vessel auditing.",
      "Implemented features, fixed defects and supported ongoing product maintenance.",
    ],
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
    team: "Led 4+ engineers",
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
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL", "Java", "HTML", "CSS"],
  },
  {
    group: "Frontend & Mobile",
    items: [
      "React Native", "React.js", "Next.js", "Redux", "Redux Toolkit", "RTK Query",
      "Zustand", "Reanimated", "Fabric", "JSI", "Tailwind CSS",
    ],
  },
  {
    group: "Backend & Data",
    items: [
      "Node.js", "Express.js", "REST APIs", "MongoDB", "PostgreSQL", "DynamoDB",
      "Redis", "Kafka", "Flink",
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      "AWS EC2", "S3", "Lambda", "RDS", "CloudFront", "Docker", "Kubernetes",
      "CI/CD", "Git", "GitHub", "Bitbucket",
    ],
  },
  {
    group: "Monitoring & Analytics",
    items: [
      "Firebase Crashlytics", "Sentry", "Firebase Remote Config", "Firebase Analytics",
      "Google Analytics", "Singular",
    ],
  },
  {
    group: "Leadership & Practice",
    items: [
      "Team building", "Hiring", "Mentoring", "Code reviews", "Root-cause analysis",
      "System design", "Release workflows", "Sprint planning (Agile, JIRA)",
      "Technical documentation", "Appraisals",
    ],
  },
];

export const domains = ["Gaming", "E-commerce", "Opinion trading", "FinTech", "Real estate", "EdTech / NGO", "Maritime"];

export const education = {
  degree: "B.E., Computer Science & Programming",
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
