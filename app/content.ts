// Everything here traces back to the resume or the public repos. Wiyse: engineering results only.

export type Kind = "Performance" | "Fixed" | "Changed" | "Added";
export type Line = { diff?: string; text: string };
export type Release = {
  id: string;
  tag: string; // CalVer of the start month
  title: string;
  role: string;
  when: string;
  where: string;
  hue: string;
  onHue: string; // text colour on the hue band, picked for ≥4.5:1
  months: number; // tenure, drives the rail tab height
  latest?: boolean;
  summary?: string;
  changes: { kind: Kind; lines: Line[] }[];
};

export const person = {
  name: "Avinash Kumar",
  role: "Full-stack developer",
  stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
  place: "Kolkata, India",
  email: "avikumar5955@gmail.com",
  phone: "+91 79911 32827",
  phoneHref: "tel:+917991132827",
  resume: "/Avinash_Kumar_Resume.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/avinash-kumar-969866130/" },
    { label: "GitHub", href: "https://github.com/avikumar0" },
    { label: "LeetCode", href: "https://leetcode.com/avi_kr_001/" },
  ],
};

// The hero: what the latest release added.
export const heroDiff = {
  range: "2025.10",
  added: [
    { text: "Full-Stack Developer · Wiyse · since Oct 2025", lead: true },
    { text: "Cut 2.5 MB from the heaviest page", num: "2.5 MB" },
    { text: "Fixed the crashes behind 70% of production exceptions", num: "70%" },
    { text: "Up to 99% fewer database round trips", num: "99%" },
    { text: "280+ automated tests across frontend and backend", num: "280+" },
  ],
};

export const releases: Release[] = [
  {
    id: "wiyse",
    tag: "2025.10",
    title: "Wiyse",
    role: "Full-Stack Developer",
    when: "Oct 2025 – present",
    where: "Remote",
    hue: "#2F3BD6",
    onHue: "#FFFFFF",
    months: 14,
    latest: true,
    summary:
      "Features across the whole stack: a Next.js and TypeScript frontend, four FastAPI services, PostgreSQL and Redis.",
    changes: [
      {
        kind: "Performance",
        lines: [
          {
            diff: "−2.5 MB",
            text: "Cut about 2.5 MB from the heaviest page by moving in-browser processing off the client and lazy-loading media libraries.",
          },
          {
            diff: "−99%",
            text: "Cut database round trips by up to 99% with batched queries and bulk inserts, and removed N+1 API calls.",
          },
        ],
      },
      {
        kind: "Fixed",
        lines: [
          {
            diff: "−70%",
            text: "Fixed the hydration and older-browser crashes behind 70% of production exceptions.",
          },
          {
            text: "Added Redis locks, session recovery and corrected queue triggers, so no completed or abandoned session goes unprocessed.",
          },
        ],
      },
      {
        kind: "Changed",
        lines: [
          {
            text: "Rebuilt authentication around a single session layer, ending a class of token-refresh bugs.",
          },
        ],
      },
      {
        kind: "Added",
        lines: [
          { diff: "+280", text: "280+ automated tests across the frontend and backend services." },
          {
            diff: "−66%",
            text: "OpenTelemetry tracing and Sentry monitoring, with trace noise cut by two thirds.",
          },
          { text: "Google OAuth and rate-limited OTP sign-in." },
          { text: "Security headers and GitHub Actions CI/CD." },
        ],
      },
    ],
  },
  {
    id: "scalenow",
    tag: "2024.07",
    title: "ScaleNow TechnoSolution",
    role: "Software Developer Intern",
    when: "Jul 2024 – Sep 2025",
    where: "Remote",
    hue: "#17716F",
    onHue: "#FFFFFF",
    months: 15,
    summary: "Three Next.js apps for a travel package marketplace.",
    changes: [
      {
        kind: "Added",
        lines: [
          {
            diff: "+37",
            text: "37+ pages across a customer booking site, a travel-operator portal and a super-admin console.",
          },
          { text: "Booking with Razorpay payments, reCAPTCHA bot protection and an analytics dashboard." },
          { text: "Socket.io chat with automatic reconnect." },
        ],
      },
      {
        kind: "Changed",
        lines: [
          { text: "Moved data fetching to TanStack Query with caching and a shared API client." },
          { text: "Replaced hardcoded URLs with environment config." },
        ],
      },
    ],
  },
  {
    id: "hackathon",
    tag: "2023.01",
    title: "Smart Bengal Hackathon",
    role: "Finalist",
    when: "Jan – Apr 2023",
    where: "Kolkata",
    hue: "#E86A2C",
    onHue: "#14161A",
    months: 4,
    changes: [
      {
        kind: "Added",
        lines: [
          {
            diff: "Top 65",
            text: "Reached the final 65 of 1000+ teams in a state-level hackathon with an ESP32-CAM IoT device and a dashboard with role-based login.",
          },
        ],
      },
    ],
  },
  {
    id: "btech",
    tag: "2021.10",
    title: "Netaji Subhash Engineering College",
    role: "B.Tech, Computer Science and Engineering",
    when: "Oct 2021 – Jul 2025",
    where: "Kolkata",
    hue: "#7A4FC0",
    onHue: "#FFFFFF",
    months: 46,
    changes: [
      { kind: "Added", lines: [{ text: "Initial release. Graduated July 2025." }] },
    ],
  },
];

export type Project = {
  name: string;
  date: string;
  what: string;
  points: string[];
  stack: string[];
  demo?: string;
  source: string;
};

export const projects: Project[] = [
  {
    name: "Web Scraper",
    date: "Feb 2025",
    what: "A visual workflow builder for web-scraping jobs that run on demand or on a cron schedule.",
    points: [
      "Drag-and-drop React Flow editor that validates the graph before it runs",
      "12 task types in Puppeteer, including AI data extraction and webhook delivery",
      "Stripe credit billing and an AES-encrypted credentials vault",
    ],
    stack: ["Next.js", "Prisma", "PostgreSQL", "Puppeteer", "OpenAI", "Stripe"],
    demo: "https://web-scraper-psi-steel.vercel.app",
    source: "https://github.com/avikumar0/web-scraper",
  },
  {
    name: "Learning Management",
    date: "Jun 2025",
    what: "A course platform where teachers publish video courses and students buy and track them.",
    points: [
      "Video uploads straight to S3 with pre-signed URLs, served through CloudFront",
      "Drag-and-drop curriculum editor and per-chapter progress",
      "Express API running on AWS Lambda with DynamoDB, plus Stripe payments",
    ],
    stack: ["Next.js", "Redux Toolkit", "Express", "AWS Lambda", "DynamoDB", "Stripe"],
    demo: "https://learning-management-nine.vercel.app",
    source: "https://github.com/avikumar0/learning-management",
  },
  {
    name: "Real Estate",
    date: "Jul 2025",
    what: "A rental marketplace where tenants search on a map and apply, and managers turn approvals into leases.",
    points: [
      "Radius search with PostGIS geography queries behind a Mapbox map",
      "AWS Cognito roles checked on every API route",
      "Listing photos stored in S3, addresses geocoded on create",
    ],
    stack: ["Next.js", "Express", "Prisma", "PostGIS", "Cognito", "Mapbox"],
    source: "https://github.com/avikumar0/real-state",
  },
  {
    name: "Team Chat",
    date: "Dec 2023",
    what: "A Discord-style chat app with servers, channels, direct messages and calls.",
    points: [
      "Real-time messages over Socket.io, with a polling fallback when the socket drops",
      "Audio and video rooms through LiveKit",
      "File attachments, invite links and member roles",
    ],
    stack: ["Next.js", "Socket.io", "LiveKit", "Prisma", "MongoDB"],
    demo: "https://team-chat-yfdl.onrender.com",
    source: "https://github.com/avikumar0/team-chat",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "C/C++", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Redux", "TanStack Query", "Tailwind CSS", "shadcn/ui", "Zod"],
  },
  {
    group: "Backend",
    items: ["FastAPI", "SQLAlchemy", "Node.js", "Express", "Prisma", "Socket.io", "LiveKit", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    group: "DevOps and testing",
    items: ["AWS S3", "Docker", "GitHub Actions", "Vercel", "Sentry", "OpenTelemetry", "Jest", "pytest"],
  },
];
