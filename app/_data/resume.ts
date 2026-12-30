// Single source of truth for everything shown on the site.
// Update this file (and /public/Abhishek_Resume.pdf) when the resume changes.

export const SITE_URL = "https://abhishekk.vercel.app";

export const profile = {
  name: "Abhishek Kumar",
  firstName: "Abhishek",
  role: "Engineering Manager / Tech Lead",
  stack: "React Native · React.js · Node.js · AWS",
  location: "Bangalore, India",
  // Set to false to hide the "open to roles" badge in the hero.
  openToRoles: true,
  openToRolesText: "Open to EM & Tech Lead roles · Immediate joiner",
  headline:
    "I build consumer mobile & web products from zero to scale, and lead the teams that ship them.",
  summary:
    "Engineering Manager and Technical Lead with 10+ years of full-stack experience building production mobile and web applications, from React Native and React.js interfaces to Node.js APIs and AWS infrastructure, across gaming, fintech and e-commerce. I've managed and mentored teams of up to 10 engineers and built an opinion-trading platform from the ground up. Right now I'm building AI-powered tools with Claude, ChatGPT and Codex.",
  // What the hero shows under "Currently" and on the photo caption.
  currently: {
    title: "Building AI-powered tools",
    note: "Independent projects · Claude, ChatGPT, Codex",
  },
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
  { value: "10+", label: "Years of full-stack experience" },
  { value: "10", label: "Engineers managed at peak" },
  { value: "0 → 1", label: "Opinion-trading platform built from the ground up" },
  { value: "3", label: "Industries: gaming, fintech, e-commerce" },
];

export const pillars = [
  {
    title: "Mobile & web architecture",
    body: "Scalable React Native and React.js applications with Node.js APIs on AWS, designed to grow with the product and the team.",
    icon: "layers",
  },
  {
    title: "Engineering leadership",
    body: "Mentoring, code reviews and technical direction for teams of up to 10 engineers, while staying hands-on with implementation.",
    icon: "users",
  },
  {
    title: "Predictable delivery",
    body: "Agile sprint planning, backlog grooming and close work with product, design and QA to turn requirements into shipped features.",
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
    company: "Independent Projects",
    companyNote: "AI tools",
    title: "Software Engineer",
    location: "Bangalore",
    period: "Aug 2026 – Present",
    current: true,
    domain: "AI tooling",
    highlights: [
      "Built a multi-agent AI pipeline for YouTube video production, with separate agents for fact-checking, scripting, video, audio, editing and final review.",
      "Built a personal productivity app for tracking daily habits and routines.",
      "Use Claude, ChatGPT and Codex in day-to-day development.",
    ],
    tech: ["Claude", "ChatGPT", "Codex", "Multi-agent AI"],
  },
  {
    company: "JUMBO",
    companyNote: "Zumbo Innovations Pvt. Ltd.",
    title: "Engineering Manager / Technical Lead",
    location: "Bangalore",
    period: "Feb 2026 – Aug 2026",
    domain: "Mobile app",
    highlights: [
      "Led a team of 8–9 and the technical development of a production application, owning architecture, code reviews and engineering decisions while staying hands-on with implementation.",
      "Designed and implemented a scalable mobile architecture using React Native and JavaScript on AWS infrastructure.",
      "Established a structured Git branching and release workflow that reduced production integration bottlenecks.",
      "Traced production failures to root cause using Firebase Crashlytics and Sentry, and coordinated the fixes.",
      "Integrated Singular for marketing attribution and application analytics.",
      "Mentored engineers on debugging, code quality and development practices; turned product, design and QA requirements into technical implementations.",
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
      "Led a team of 4–5 building an opinion-trading platform from the ground up, from architecture through production delivery.",
      "Developed and integrated backend APIs in Node.js with database technologies, using AWS EC2, S3, Lambda, RDS and CloudFront.",
      "Designed and developed mobile application functionality in React Native.",
      "Introduced feature flags and dynamic configuration with Firebase Remote Config, allowing changes without an app-store release.",
      "Set up monitoring and crash reporting with Firebase Crashlytics and Sentry; diagnosed crashes, performance and integration issues across frontend and backend.",
      "Ran code reviews, sprint execution and delivery tracking in JIRA.",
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
      "Led a team of 4, improving team productivity through structured sprint planning, execution and backlog grooming in JIRA.",
      "Built scalable frontend and backend components for a large-scale, customer-facing e-commerce platform using React.js, Node.js and AWS.",
      "Contributed to architecture and technical design discussions for scalable web applications.",
      "Debugged production issues across application layers, identifying root causes and implementing reliable fixes.",
      "Reviewed code for quality, performance and reliability; delivered features with product, design, QA and backend teams.",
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
      "Fantasy gaming app (React Native, Redux).",
      "Residential property buying and selling app (React Native).",
      "Indian stock-market web application (React.js, Tailwind CSS).",
      "Canadian NGO / skills platform (React.js, React Native, Redux).",
    ],
    tech: ["React Native", "React.js", "Redux", "Tailwind CSS"],
  },
  {
    company: "MPL",
    companyNote: "Mobile Premier League",
    title: "SDE-III / Engineering Manager",
    location: "Bangalore",
    period: "Nov 2020 – Oct 2023",
    domain: "Gaming",
    highlights: [
      "Managed and mentored a team of up to 10 engineers while contributing to technical architecture and implementation.",
      "Worked on critical platform functionality in React Native, including payments, authentication, home page, profile, leaderboard and offers.",
      "Integrated Google Analytics and Firebase for user activity tracking, push notifications and crash reporting.",
      "Resolved crashes, performance issues and production defects; conducted code reviews and guided engineers technically.",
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
      "Developed production features for the MPL application in React Native, including auctions, localization and push notifications.",
      "Investigated performance bottlenecks and improved application responsiveness and reliability.",
      "Integrated third-party APIs, SDKs and plugins into mobile applications.",
    ],
    tech: ["React Native", "JavaScript", "Localization", "Push notifications"],
  },
  {
    company: "Igniva Infotech",
    title: "Front-End Software Developer",
    location: "Chandigarh",
    period: "May 2017 – Jul 2018",
    domain: "Services",
    highlights: [
      "Developed and integrated backend services using Node.js, REST APIs and MongoDB.",
      "Built reusable React Native components for mobile applications.",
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
      "Developed and maintained fleet-management and vessel-auditing mobile applications for the maritime industry.",
    ],
    tech: ["Mobile"],
  },
];

export const caseStudies = [
  {
    company: "HAANAA",
    tag: "Opinion trading · 0 → 1",
    title: "Built an opinion-trading platform from the ground up",
    problem:
      "A new opinion-trading product needed a mobile app and backend built from scratch, able to change fast without waiting on app-store releases.",
    outcome: [
      "React Native app with Node.js APIs on AWS",
      "Feature flags & remote config: ship without an app-store release",
      "Crashlytics + Sentry monitoring from day one",
    ],
    team: "Led 4–5 engineers",
  },
  {
    company: "JUMBO",
    tag: "Mobile · Team lead",
    title: "Set up the architecture and release flow for a production app",
    problem:
      "A production mobile app needed a scalable architecture, a clean way to ship, and fast answers when things broke.",
    outcome: [
      "Scalable React Native architecture on AWS",
      "Git branching & release workflow that cut integration bottlenecks",
      "Root-cause analysis with Crashlytics & Sentry; Singular attribution",
    ],
    team: "Led 8–9 engineers",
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
    team: "Managed up to 10 engineers",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript", "HTML", "CSS", "SQL", "Python (working knowledge)"],
  },
  {
    group: "Mobile & Frontend",
    items: ["React Native", "React.js", "Next.js", "Redux", "Tailwind CSS"],
  },
  {
    group: "Backend & Databases",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "SQL"],
  },
  {
    group: "Cloud",
    items: ["AWS EC2", "S3", "Lambda", "RDS", "CloudFront"],
  },
  {
    group: "AI Tools",
    items: ["Claude", "ChatGPT", "Codex"],
  },
  {
    group: "Monitoring & Analytics",
    items: [
      "Firebase Crashlytics", "Firebase Remote Config", "Sentry", "Google Analytics", "Singular",
    ],
  },
  {
    group: "Tools & Practices",
    items: [
      "Git", "GitHub", "Bitbucket", "JIRA", "Agile", "System Design", "Code Review",
      "Performance Optimization", "Feature Flags", "Root-Cause Analysis", "Technical Mentoring",
    ],
  },
];

export const domains = ["Gaming", "FinTech", "E-commerce", "Opinion trading", "AI tools", "Real estate", "EdTech / NGO", "Maritime"];

export const education = {
  degree: "Bachelor of Engineering, Computer Science & Programming",
  school: "Chitkara University of Engineering & Technology",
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
