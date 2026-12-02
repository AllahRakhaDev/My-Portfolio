// Single source of truth for the portfolio's personal content.
// Keep this in sync with the CV in /public/Allah-Rakha-CV.pdf.

export const profile = {
  name: "Allah Rakha",
  role: "Full Stack Developer",
  stack: "Next.js · Node.js · TypeScript",
  location: "Pakistan",
  availability: "Open to remote work & relocation",
  email: "allahrakhahsp1234@gmail.com",
  cv: "/Allah-Rakha-CV.pdf",
  cvFileName: "Allah-Rakha-CV.pdf",
  photo: "/profile.webp",
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/allah-rakha-399831253/",
  github: "https://github.com/AllahRakhaDev",
  whatsapp: "https://wa.me/923053442386",
};

export const experience = [
  {
    company: "Walee Technologies",
    role: "Software Developer",
    period: "Sep 2025 – Present",
    mode: "Onsite",
    points: [
      "Develop and maintain Quick Topups, a Next.js platform for game top-ups, gift cards and digital subscriptions with 200,000+ verified users, in a 10-member team.",
      "Built 4 Mini Apps with Next.js and MUI that run inside partner banking and wallet apps (Easypaisa, Zindagi, Askari, Digitt), integrated with backend services on AWS and Redis.",
      "Built an internal CRM with role- and permission-based access control (RBAC) that runs the whole website's operations.",
      "Built repurchase flows, data exports and cron jobs for automated balance updates and transaction processing.",
      "Took technical SEO to a 100/100 Ahrefs Site Health score and a #1 Google ranking for “gaming vouchers”.",
      "Integrated Meta APIs for traffic tracking and analytics, and built security features for payment workflows.",
    ],
    tags: ["Next.js", "MUI", "AWS", "Redis", "RBAC", "SEO"],
  },
  {
    company: "NESL IT",
    role: "MERN Stack Developer",
    period: "Jan 2025 – Aug 2025",
    mode: "Onsite",
    points: [
      "ChipDebt (fintech) — built 15+ Node.js REST endpoints for transactions, balances and Stripe payments with Plaid integration, plus a Retool admin panel for transactions, accounts and financial metrics.",
      "TurtlEd, K-12 tutoring for 1,500+ students — built NestJS services for authentication, content management and search, plus Next.js modules with dynamic routing and SSR/ISR.",
      "Radiology & GreenSolutions — built responsive, accessible React components integrated with REST APIs.",
    ],
    tags: ["Node.js", "NestJS", "Next.js", "Stripe", "Plaid", "Retool"],
  },
  {
    company: "Walee Technologies",
    role: "Software Developer Intern",
    period: "Aug 2024 – Mar 2025",
    mode: "Onsite",
    points: [
      "AR FaceStudio — collaborated on a real-time AR face-filter app built with Next.js and MediaPipe.",
      "NUST Billing System — built a MERN web app used by 200+ households to view and download bills, with an admin panel for invoices.",
    ],
    tags: ["Next.js", "MediaPipe", "MERN"],
  },
  {
    company: "Freelance",
    role: "Full Stack Developer (Part-time)",
    period: "Nov 2023 – Present",
    mode: "Remote",
    points: [
      "Stamping Platform — proof-of-work platform issuing tamper-evident certificates: Angular front end, Node.js/Express APIs and Python services for SHA-256 hashing and Bitcoin-anchored OpenTimestamps.",
      "Added JWT auth, PDF certificate generation, S3 storage with presigned URLs, password-protected share links and email confirmations; deployed on AWS EC2 with PM2.",
      "Correlation Analytics Tool — Angular app that imports CSV/Excel data, calculates correlation coefficients and plots them with Chart.js.",
    ],
    tags: ["Angular", "Express", "Python", "AWS EC2", "S3"],
  },
];

export const education = [
  {
    title: "BS Computer Science — NUST, Islamabad",
    detail: "CGPA 3.35 / 4.00",
    stage: "Nov 2021 – May 2025",
  },
];

// Featured work. `image` is optional; cards without one show a styled header.
export const projects = [
  {
    title: "Quick Topups",
    context: "Walee Technologies",
    category: "Fintech · E-commerce",
    image: "/projects/quicktopups-home.webp",
    gallery: [
      { src: "/projects/quicktopups-home.webp", caption: "Home page", width: 1600, height: 763 },
      { src: "/projects/quicktopups-product.webp", caption: "Product page with checkout", width: 1600, height: 763 },
    ],
    summary:
      "Platform for game top-ups, gift cards and digital subscriptions, plus the internal CRM that runs it.",
    highlights: [
      "200,000+ verified users",
      "#1 on Google for “gaming vouchers”",
      "100/100 Ahrefs Site Health",
    ],
    stack: ["Next.js", "MUI", "AWS", "Redis"],
    live: "https://quicktopups.com/",
  },
  {
    title: "Banking & Wallet Mini Apps",
    context: "Walee Technologies",
    category: "Fintech",
    image: "/projects/miniapps-cover.webp",
    imagePosition: "center",
    gallery: [
      { src: "/projects/miniapp-zindigi.webp", caption: "Running inside the Zindigi app", width: 574, height: 1167 },
      { src: "/projects/miniapp-digitt.webp", caption: "Running inside the Digitt app", width: 714, height: 1519 },
    ],
    summary:
      "Four Mini Apps that run inside Easypaisa, Zindagi, Askari and Digitt, connected to backend services on AWS.",
    highlights: ["4 partner apps", "Payment & balance flows"],
    stack: ["Next.js", "MUI", "AWS", "Redis"],
  },
  {
    title: "TurtlEd",
    context: "NESL IT",
    category: "EdTech",
    image: "/projects/turtled-home.webp",
    gallery: [
      { src: "/projects/turtled-home.webp", caption: "Home page", width: 1440, height: 790 },
      { src: "/projects/turtled-tutoring.webp", caption: "Tutoring programs", width: 1895, height: 895 },
    ],
    summary:
      "K-12 tutoring platform. I built NestJS services for auth, content and search, and Next.js modules with SSR/ISR.",
    highlights: ["1,500+ students"],
    stack: ["NestJS", "Next.js", "TypeScript"],
    live: "https://www.withturtled.com/",
  },
  {
    title: "ChipDebt",
    context: "NESL IT",
    category: "Fintech",
    icon: "card",
    summary:
      "Fintech backend: REST APIs for transactions, balances and payments, plus a Retool admin panel.",
    highlights: ["15+ REST endpoints", "Stripe & Plaid"],
    stack: ["Node.js", "Express", "Stripe", "Plaid", "Retool"],
  },
  {
    title: "Stamping Platform",
    context: "Freelance",
    category: "Security · Certificates",
    icon: "shield",
    summary:
      "Issues tamper-evident certificates using SHA-256 hashing and Bitcoin-anchored OpenTimestamps, with secure share links.",
    highlights: ["JWT auth & S3 presigned URLs", "Deployed on AWS EC2"],
    stack: ["Angular", "Node.js", "Python", "AWS"],
  },
  {
    title: "NUST Billing System",
    context: "Walee Technologies",
    category: "Web App",
    icon: "receipt",
    summary:
      "Residents view and download their bills; admins create and manage invoices.",
    highlights: ["200+ households"],
    stack: ["MongoDB", "Express", "React", "Node.js"],
  },
];

// Older personal projects, shown as a compact list under the featured work.
export const sideProjects = [
  {
    title: "Chroma — browser extension for colour-blind users",
    stack: "JavaScript",
    github:
      "https://github.com/AllahRakhaDev/Chroma--An-Extension-For-Color-Blind-People",
  },
  {
    title: "Hybrid Book Recommendation System",
    stack: "Python · ML",
    github: "https://github.com/AllahRakhaDev/Hybrid-Book-Recommendation-System",
  },
];
