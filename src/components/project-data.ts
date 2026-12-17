export type Project = {
  title: string;
  type: string;
  description: string;
  technologies: string[];
  link?: string;
};

export type FeaturedProject = Project & {
  status: string;
  problem: string;
  responsibilities: string;
  features: string[];
  architecture: string;
  challenges: string;
  reliability: string;
  screenshots?: { src: string; alt: string; width: number; height: number }[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: "RevenueAI",
    type: "AI Business Automation SaaS",
    description: "A multi-tenant SaaS that helps service businesses respond to incoming leads.",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "OpenAI API", "Stripe", "AWS EC2"],
    status: "Core lead-response workflows implemented.",
    problem: "Service businesses need to respond to incoming leads while keeping replies consistent with their business policies.",
    responsibilities: "Built lead-response and staff handoff workflows, integrated the OpenAI API, and wrote automated tests.",
    features: [
      "Business messaging automation for incoming leads",
      "Template-first responses and business knowledge management",
      "OpenAI API integration and human staff handoff",
      "AI usage tracking and cost control",
    ],
    architecture: "A Next.js application backed by Supabase and PostgreSQL, with OpenAI API integration for AI-assisted responses.",
    challenges: "Keep routine answers predictable with templates and give staff a handoff path for conversations that need human judgment.",
    reliability: "Tenant isolation, AI usage tracking, and automated testing support reliable operation.",
  },
  {
    title: "BurmeseMart E-Commerce",
    type: "E-Commerce",
    description: "Multi-region e-commerce web application for Myanmar and global markets, supporting product workflows, admin management, AWS S3, and payment processing.",
    technologies: ["Laravel", "Vue.js", "MySQL", "AWS S3", "Payment Integration"],
    link: "https://burmesemart.com",
    status: "Delivered as part of prior employment.",
    problem: "Support online shopping for Myanmar and global markets while giving administrators tools to manage products.",
    responsibilities: "Worked on the e-commerce application across product workflows, administration, and payment integration.",
    features: ["Regional storefronts", "Product and admin workflows", "Payment processing"],
    architecture: "A Vue.js frontend with a Laravel backend, MySQL for application data, and AWS S3 for storage.",
    challenges: "Support regional storefront needs alongside product management and payment workflows.",
    reliability: "Administrative workflows and payment integration were part of delivery.",
  },
  {
    title: "AIGMA PTE Education Platform",
    type: "Education",
    description: "PTE education platform with speech recognition, speech-to-text, learner workflows, appointment booking, and payments.",
    technologies: ["Laravel", "React", "MySQL", "AWS"],
    link: "https://www.aigmapte.com",
    status: "Learner workflows and integrations delivered.",
    problem: "PTE learners need access to practice tools, appointment booking, and payments.",
    responsibilities: "Developed REST APIs, integrated speech recognition and payments, and supported production releases.",
    features: ["Speech recognition and speech-to-text integration", "Learner workflows, appointment booking, and payments"],
    architecture: "The React web application uses Laravel REST APIs backed by MySQL, with deployment on AWS.",
    challenges: "Integrate speech recognition and transcription into the learner workflow.",
    reliability: "Deployment coordination and production release support were part of the work.",
  },
  {
    title: "Akaris.ai Course Platform API",
    type: "Education",
    description: "Course platform API with Stripe Checkout, Firebase authentication, enrollment access rules, and admin modules for courses, payments, and news.",
    technologies: ["Express", "Prisma", "MySQL", "Stripe", "Firebase Auth"],
    link: "https://akaris.ai/",
    status: "API implemented. Current rollout is unconfirmed.",
    problem: "A course platform needs to connect checkout with enrollment access and give administrators tools to manage courses and payments.",
    responsibilities: "Built the course platform API, covering payment integration, enrollment access rules, and administrative modules.",
    features: ["Stripe Checkout and payment webhooks", "Firebase authentication and enrollment access", "Admin modules for courses, payments, and news"],
    architecture: "An Express API uses Prisma with MySQL, Firebase for authentication, and Stripe for checkout and payment events.",
    challenges: "Process repeated webhook deliveries without applying the same payment event twice.",
    reliability: "Idempotent payment webhooks handle retries, and enrollment access rules govern course access.",
  },
];

export const additionalProjects: Project[] = [
  {
    title: "Electronic Document Management System",
    type: "Enterprise",
    description:
      "Document management system for enterprise document handling, approval workflows, tracking, and access management.",
    technologies: ["Laravel", "Vue.js", "MySQL", "JWT"],
  },
  {
    title: "Student Tracker",
    type: "Education Operations",
    description:
      "Student tracking web application supporting learner follow-up workflows and education operations.",
    technologies: ["Laravel", "React", "MySQL"],
  },
  {
    title: "Myanmar Accountancy Council",
    type: "Public Sector",
    description:
      "Public-sector accountancy system with structured application workflows, backend modules, database work, and payment integration.",
    technologies: ["Laravel", "PHP", "MySQL", "Payment Integration"],
  },
  {
    title: "MSS & DSS - Malaria and Dengue Surveillance System",
    type: "Healthcare",
    description:
      "WHO-supported disease surveillance system for malaria and dengue workflows, data collection, and reporting visibility.",
    technologies: ["Laravel", "React", "MySQL", "Reporting"],
  },
  {
    title: "LifeX Lifestyle Portal",
    type: "Lifestyle Portal",
    description:
      "Lifestyle portal features including OTP login, subscription and renewal workflows, content feed, quizzes, points, courses, profiles, admin management, and React-Laravel REST API integration.",
    technologies: ["React", "Laravel", "REST APIs", "OTP", "Admin CMS"],
  }
];
