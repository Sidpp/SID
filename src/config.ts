// ============================================================
// Site Configuration
// ============================================================

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Siddharth Panwar | Full Stack Developer",
  description: "Full Stack Developer specializing in Next.js, React, TypeScript, and cloud infrastructure. Building scalable web applications with modern technologies.",
  language: "en",
};

// ============================================================
// Navigation
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  brandName: string;
  links: NavLink[];
  searchPlaceholder: string;
  searchHint: string;
  searchAriaLabel: string;
  closeSearchAriaLabel: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "Sid.",
  links: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  searchPlaceholder: "Search projects, skills...",
  searchHint: "Press Enter to search or ESC to close",
  searchAriaLabel: "Search",
  closeSearchAriaLabel: "Close search",
};

// ============================================================
// Hero Section
// ============================================================

export interface HeroConfig {
  date: string;
  titleLine1: string;
  titleLine2: string;
  readTime: string;
  description: string;
  ctaText: string;
  image: string;
  imageAlt: string;
}

export const heroConfig: HeroConfig = {
  date: "Full Stack Developer",
  titleLine1: "Building Digital",
  titleLine2: "Experiences",
  readTime: "2+ Years Experience",
  description: "I'm Siddharth Panwar, a Full Stack Developer specializing in Next.js, React, and cloud infrastructure. I build scalable web applications with modern technologies and a passion for clean code.",
  ctaText: "View My Work",
  image: "/hero-portrait.jpg",
  imageAlt: "Siddharth Panwar - Full Stack Developer",
};

// ============================================================
// Latest Articles (Horizontal Scroll) -> Featured Projects
// ============================================================

export interface ArticleItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  category: string;
}

export interface LatestArticlesConfig {
  sectionTitle: string;
  articles: ArticleItem[];
}

export const latestArticlesConfig: LatestArticlesConfig = {
  sectionTitle: "Featured Projects",
  articles: [
    {
      id: 1,
      title: "LMS Platform",
      subtitle: "Learning Management System with 10+ pages, SSR, Stripe payments, and multi-role access",
      image: "/project-lms.jpg",
      category: "Next.js / TypeScript",
    },
    {
      id: 2,
      title: "Auth Master",
      subtitle: "Authentication system with OAuth, 2FA, and 50+ reusable UI components",
      image: "/project-auth.jpg",
      category: "NextAuth / Prisma",
    },
    {
      id: 3,
      title: "Zapier Webhooks",
      subtitle: "Automation platform handling 10+ workflows with Solana blockchain integration",
      image: "/project-zapier.jpg",
      category: "Node.js / Express",
    },
    {
      id: 4,
      title: "Cloud Infrastructure",
      subtitle: "AWS deployment with EC2, Fargate, Load Balancers, and auto-scaling policies",
      image: "/project-aws.jpg",
      category: "AWS / DevOps",
    },
    {
      id: 5,
      title: "Database Design",
      subtitle: "Relational data models with Prisma supporting complex multi-role architectures",
      image: "/project-db.jpg",
      category: "Prisma / MongoDB",
    },
  ],
};

// ============================================================
// Art Category Section -> Experience & Education
// ============================================================

export interface EventItem {
  date: string;
  title: string;
  location: string;
}

export interface GridArticle {
  id: number;
  title: string;
  category: string;
  readTime: string;
}

export interface ArtCategoryConfig {
  sectionTitle: string;
  categoriesLabel: string;
  eventsLabel: string;
  categories: string[];
  events: EventItem[];
  featuredImage: string;
  featuredImageAlt: string;
  featuredLabel: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredCtaText: string;
  gridArticles: GridArticle[];
  readSuffix: string;
}

export const artCategoryConfig: ArtCategoryConfig = {
  sectionTitle: "Experience & Education",
  categoriesLabel: "Expertise",
  eventsLabel: "Timeline",
  categories: ["Full Stack", "Cloud", "DevOps", "Backend", "Frontend"],
  events: [
    { date: "Mar 2025", title: "Full Stack Developer", location: "MNR Technologies" },
    { date: "Jun 2025", title: "B.Tech AI & ML", location: "Galgotias College" },
    { date: "2021-2025", title: "Engineering Degree", location: "Greater Noida" },
  ],
  featuredImage: "/experience-featured.jpg",
  featuredImageAlt: "Working on code",
  featuredLabel: "Current Role",
  featuredTitle: "Full Stack Developer at MNR Technologies",
  featuredDescription: "Developed and maintained scalable full-stack web applications using React.js, JavaScript, and RESTful APIs. Architected cloud infrastructure on AWS with EC2, Fargate, Load Balancers, and API Gateway. Implemented auto-scaling policies ensuring high availability and fault tolerance. Led frontend development for MNR Technologies and engineered server-side architecture for Canopy Advisory AI.",
  featuredCtaText: "",
  gridArticles: [
    { id: 1, title: "React.js & Next.js Development", category: "Frontend", readTime: "Expert" },
    { id: 2, title: "AWS Cloud Architecture", category: "Cloud", readTime: "Advanced" },
    { id: 3, title: "TypeScript & Node.js", category: "Backend", readTime: "Expert" },
    { id: 4, title: "Database Design & Prisma", category: "Database", readTime: "Advanced" },
  ],
  readSuffix: "level",
};

// ============================================================
// Lifestyle Section -> Tech Stack
// ============================================================

export interface LifestyleArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  rotation: number;
  position: { x: number; y: number };
  baseZIndex?: number;
}

export interface LifestyleConfig {
  sectionTitle: string;
  viewMoreText: string;
  articles: LifestyleArticle[];
}

export const lifestyleConfig: LifestyleConfig = {
  sectionTitle: "Tech Stack",
  viewMoreText: "",
  articles: [
    {
      id: 1,
      title: "Next.js & React",
      excerpt: "Server-side rendering, App Router, and modern React patterns",
      image: "/tech-nextjs.jpg",
      rotation: -4,
      position: { x: 20, y: 10 },
      baseZIndex: 5,
    },
    
    {
      id: 2,
      title: "TypeScript",
      excerpt: "Type-safe development with advanced patterns",
      image: "/tech-typescript.jpg",
      rotation: 3,
      position: { x: 180, y: -20 },
      baseZIndex: 4,
    },
    {
      id: 3,
      title: "Tailwind CSS",
      excerpt: "Utility-first styling for rapid UI development",
      image: "/tech-tailwind.jpg",
      rotation: -2,
      position: { x: 80, y: 30 },
      baseZIndex: 3,
    },
    {
  id: 6,
  title: "Prometheus & Grafana",
  excerpt: "Metrics collection, alerting, and observability dashboards",
  image: "/prometheus-grafana.png", // swap with your actual asset
  rotation: 4,
  baseZIndex: 1,
  position: {
    x: -8,   // fine-tune scatter offset
    y: 12,
  },
},
    {
      id: 4,
      title: "Node.js & Express",
      excerpt: "Backend APIs and server-side logic",
      image: "/tech-nodejs.jpg",
      rotation: 5,
      position: { x: 220, y: 15 },
      baseZIndex: 2,
    },
    {
      id: 5,
      title: "AWS & Docker",
      excerpt: "Cloud infrastructure and containerization",
      image: "/tech-aws.jpg",
      rotation: -3,
      position: { x: 140, y: -10 },
      baseZIndex: 1,
    },
    
  ],
};

// ============================================================
// Design Section -> Project Details
// ============================================================

export interface DesignItem {
  id: number;
  title: string;
  quote: string;
  image: string;
  size: string;
  gridColumn?: number;
}

export interface DesignConfig {
  sectionTitle: string;
  viewMoreText: string;
  items: DesignItem[];
}

export const designConfig: DesignConfig = {
  sectionTitle: "Project Highlights",
  viewMoreText: "Explore More on GitHub",
  items: [
    {
      id: 1,
      title: "LMS Platform",
      quote: "10+ pages with SSR, Stripe integration, and multi-role access control",
      image: "/design-lms.jpg",
      size: "wide",
      gridColumn: 1,
    },
    {
      id: 2,
      title: "Authentication System",
      quote: "OAuth, 2FA, and 50+ reusable components with ShadCN UI",
      image: "/design-auth.jpg",
      size: "normal",
      gridColumn: 3,
    },
    {
      id: 3,
      title: "Webhook Automation",
      quote: "Zapier-style system with Solana blockchain integration",
      image: "/design-webhook.jpg",
      size: "tall",
      gridColumn: 1,
    },
    {
      id: 4,
      title: "Database Architecture",
      quote: "7+ relational models with Prisma and multi-role support",
      image: "/design-database.jpg",
      size: "normal",
      gridColumn: 2,
    },
    {
      id: 5,
      title: "Cloud Deployment",
      quote: "AWS EC2, Fargate, Load Balancers with auto-scaling",
      image: "/design-cloud.jpg",
      size: "normal",
      gridColumn: 3,
    },
    {
      id: 6,
      title: "Payment Integration",
      quote: "Stripe gateway with 25% faster processing time",
      image: "/design-payment.jpg",
      size: "wide",
      gridColumn: 2,
    },
  ],
};

// ============================================================
// Green Tribe Section -> About Me
// ============================================================

export interface TribeMember {
  id: number;
  name: string;
  role: string;
  title: string;
  excerpt: string;
  avatar: string;
}

export interface GreenTribeConfig {
  sectionTitle: string;
  sectionDescription: string;
  readMoreText: string;
  joinTitle: string;
  joinDescription: string;
  emailPlaceholder: string;
  subscribeText: string;
  memberCountText: string;
  videoSrc: string;
  videoPoster: string;
  members: TribeMember[];
}

export const greenTribeConfig: GreenTribeConfig = {
  sectionTitle: "About Me",
  sectionDescription: "Passionate about building scalable solutions and learning new technologies",
  readMoreText: "",
  joinTitle: "Let's Connect",
  joinDescription: "Open to opportunities and collaborations. Reach out to discuss your next project.",
  emailPlaceholder: "Your email address",
  subscribeText: "Get in Touch",
  memberCountText: "Always learning, always building",
  videoSrc: "",
  videoPoster: "/about-poster.jpg",
  members: [
    {
      id: 1,
      name: "Education",
      role: "B.Tech AI & ML",
      title: "Galgotias College of Engineering",
      excerpt: "Coursework: Data Structures, Reinforcement Learning, NLP, Deep Learning, Computer Networks, DBMS, OOPS",
      avatar: "/about-education.jpg",
    },
    {
      id: 2,
      name: "Experience",
      role: "Full Stack Developer",
      title: "MNR Technologies",
      excerpt: "Building scalable web applications with React, Next.js, and AWS cloud infrastructure",
      avatar: "/about-experience.jpg",
    },
    {
      id: 3,
      name: "Passion",
      role: "Problem Solver",
      title: "Clean Code Advocate",
      excerpt: "Committed to writing maintainable, type-safe code with modern best practices",
      avatar: "/about-passion.jpg",
    },
  ],
};

// ============================================================
// Authors Section -> Not used (minimal config)
// ============================================================

export interface Author {
  id: number;
  name: string;
  role: string;
  avatar: string;
  articles: number;
  social: { instagram: string; twitter: string };
}

export interface AuthorsConfig {
  sectionTitle: string;
  sectionSubtitle: string;
  articlesSuffix: string;
  authors: Author[];
}

export const authorsConfig: AuthorsConfig = {
  sectionTitle: "",
  sectionSubtitle: "",
  articlesSuffix: "",
  authors: [],
};

// ============================================================
// Instagram Gallery Section -> GitHub & Social
// ============================================================

export interface InstagramImage {
  id: number;
  image: string;
  likes: number;
}

export interface InstagramGalleryConfig {
  handle: string;
  handleUrl: string;
  description: string;
  followText: string;
  likesSuffix: string;
  images: InstagramImage[];
}

export const instagramGalleryConfig: InstagramGalleryConfig = {
  handle: "@Sidpp",
  handleUrl: "https://github.com/Sidpp",
  description: "Check out my projects and contributions on GitHub",
  followText: "View GitHub",
  likesSuffix: "stars",
  images: [
    { id: 1, image: "/github-1.jpg", likes: 42 },
    { id: 2, image: "/github-2.jpg", likes: 38 },
    { id: 3, image: "/github-3.jpg", likes: 56 },
    { id: 4, image: "/github-4.jpg", likes: 29 },
    { id: 5, image: "/github-5.jpg", likes: 47 },
    { id: 6, image: "/github-6.jpg", likes: 33 },
    { id: 7, image: "/github-7.jpg", likes: 51 },
    { id: 8, image: "/github-8.jpg", likes: 44 },
    { id: 9, image: "/github-9.jpg", likes: 37 },
    { id: 10, image: "/github-10.jpg", likes: 62 },
  ],
};

// ============================================================
// Footer
// ============================================================

export interface FooterConfig {
  brandWatermark: string;
  newsletterTitle: string;
  newsletterDescription: string;
  emailPlaceholder: string;
  subscribeText: string;
  subscribeSuccessMessage: string;
  categoriesLabel: string;
  categories: string[];
  pagesLabel: string;
  pages: string[];
  legalLabel: string;
  legalLinks: string[];
  socialLabel: string;
  socialLinks: {
    
    twitter: string;
    Github: string;
  };
  backToTopText: string;
  copyright: string;
  credit: string;
}

export const footerConfig: FooterConfig = {
  brandWatermark: "Sid.",
  newsletterTitle: "Get in Touch",
  newsletterDescription: "Have a project in mind? Let's discuss how we can work together.",
  emailPlaceholder: "Your email address",
  subscribeText: "Contact Me",
  subscribeSuccessMessage: "Thanks! I'll get back to you soon.",
  categoriesLabel: "Skills",
  categories: ["Next.js", "React", "TypeScript", "Node.js", "AWS", "Docker"],
  pagesLabel: "Links",
  pages: ["Projects", "Experience", "Skills", "About", "Contact"],
  legalLabel: "Contact",
  legalLinks: ["siddharthpanwar101@gmail.com", "+91 7451848796"],
  socialLabel: "Social",
  socialLinks: {
    twitter: "https://x.com/SIDDHARTHP83709",
    Github: "https://github.com/Sidpp",
  },
  backToTopText: "Back to Top",
  copyright: "© 2026 Siddharth Panwar. All rights reserved.",
  credit: "",
};
