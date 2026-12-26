import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

type ProjectLink = {
  icon: React.ReactNode;
  type: string;
  href: string;
};

type HackathonLink = {
  icon: React.ReactNode;
  title: string;
  href: string;
};

export type Project = {
  title: string;
  description: string;
  href: string;
  dates: string;
  technologies: string[];
  image?: string;
  video?: string;
  links?: ProjectLink[];
};

export type Hackathon = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image?: string;
  links?: HackathonLink[];
  win?: string;
};

export const DATA = {
  name: "Rajat Sachdeva",
  initials: "RS",
  url: "https://rajatsachdeva.me",
  location: "Toronto, ON",
  locationLink: "https://www.google.com/maps/place/toronto",
  description:
    "Software Engineer & Product Builder based in Toronto, Canada. I build AI-powered products and share what I learn along the way.",
  summary:
    "A Full Stack Software Engineer based in Canada with over 4 years of experience crafting clean, responsive, and user-friendly web applications. I specialize in frontend magic with frameworks like React, Next, Angular and love building seamless, scalable solutions using Node.js, Spring Boot, AWS, GCP, Generative AI, LLMs and SQL. Let's connect and create something awesome!",
  avatarUrl: "/me.png",
  skills: [
    "React.js",
    "Next.js",
    "Angular",
    "Node.js",
    "Express.js",
    "Redux",
    "Bootstrap",
    "Tailwind CSS",
    "ShadCN",
    "HTML",
    "CSS",
    "Javascript",
    "Typescript",
    "Python",
    "Java",
    "MySQL",
    "Oracle SQL",
    "PostgreSQL",
    "Firebase",
    "Wordpress",
    "Docker",
    "Git",
    "Github",
    "Github Actions",
    "Github Copilot",
    "Gitlab",
    "AWS",
    "GCP",
    "Postman",
    "Vercel",
    "CursorAI",
    "Spring Boot",
    "NestJS",
    "GraphQL",
    "Kubernetes",
    "Supabase",
    "Prisma",
    "Clerk",
    "Microsoft Azure",
    "Azure AI",
    "Azure Data",
    "Agile",
    "System Design",
    "Design Patterns",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "r.sachdeva3105@gmail.com",
    tel: "+14376607347",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/rajatsachdeva31/",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rajatsachdeva31/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/rajatsachdeva31/",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "HCLTech",
      href: "https://www.hcltech.com/",
      badges: [],
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/hcl.png",
      start: "Jun 2026",
      end: "Present",
      description: "",
    },
    {
      company: "ellwood Technology",
      href: "https://ellwoodtechnology.ca/",
      badges: [],
      location: "Remote",
      title: "Information Technology Consultant",
      logoUrl: "/ellwood.png",
      start: "Aug 2025",
      end: "May 2026",
      description: "",
    },
    {
      company: "Self Employed",
      href: "",
      badges: [],
      location: "Remote",
      title: "Freelance Web Developer",
      logoUrl: "/freelance.png",
      start: "May 2025",
      end: "Aug 2025",
      description: "",
    },
    {
      company: "Credwise",
      href: "https://credwise.ca/",
      badges: [],
      location: "Remote",
      title: "Full Stack Developer",
      logoUrl: "/credwise.png",
      start: "Jan 2025",
      end: "Apr 2025",
      description: "",
    },
    {
      company: "Humber Polytechnic",
      href: "https://humber.ca/",
      badges: [],
      location: "Etobicoke, ON",
      title: "Research Associate",
      logoUrl: "/humber.png",
      start: "Nov 2024",
      end: "Dec 2024",
      description: "",
    },
    {
      company: "Coforge",
      badges: [],
      href: "https://www.coforge.com/",
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/coforge.png",
      start: "May 2021",
      end: "Aug 2023",
      description: "",
    },
  ],
  education: [
    {
      school: "Humber Polytechnic",
      href: "https://humber.ca/",
      degree: "Graduate Certificate in Information Technology",
      logoUrl: "/humber.png",
      start: "2023",
      end: "2025",
    },
    {
      school: "Indraprastha University",
      href: "https://www.ipu.ac.in/",
      degree: "Bachelor's of Technology in Information Technology",
      logoUrl: "/ipu.png",
      start: "2018",
      end: "2021",
    },
  ],
  projects: [
    {
      title: "NeatSave",
      description:
        "A free browser-based media-saving tool for supported public Instagram and YouTube links. NeatSave offers a simple link-to-download workflow for Reels, photos, videos, and Shorts, with dedicated tool pages and guides in English, Spanish, and Portuguese.",
      href: "https://neatsave.com/",
      dates: "Nov 2026 - Present",
      technologies: ["Next.js", "TypeScript", "Cloudflare"],
      image: "/product-banners/neatsave.webp",
      links: [
        {
          type: "Website",
          href: "https://neatsave.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "CoPrep AI",
      description:
        "CoPrep AI is an AI-powered platform designed to help individuals prepare for job interviews through realistic, AI-driven mock interviews. It uses advanced speech-to-text, natural language understanding, and large language models to simulate real interview scenarios, provide instant feedback on responses, and help users improve their communication and presentation skills for better interview performance.",
      href: "https://www.coprep.ai",
      dates: "Jul 2025 - Present",
      technologies: [
        "Next.js",
        "NestJS",
        "Supabase",
        "PostgreSQL",
        "GCP",
        "OpenAI",
        "Gemini",
        "Shadcn",
        "TailwindCSS",
      ],
      image: "/product-banners/coprep-ai.webp",
      links: [
        {
          type: "Website",
          href: "https://www.coprep.ai",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "TypeInvoice",
      description:
        "TypeInvoice is an AI-powered platform designed to help individuals generate invoices in a few seconds. It uses advanced speech-to-text, natural language understanding, and large language models to generate invoices in real-time.",
      href: "https://typeinvoice.com",
      dates: "May 2026",
      technologies: [
        "Next.js",
        "TypeScript",
        "PrismaORM",
        "PostgreSQL",
        "Clerk",
        "Vercel",
        "Shadcn",
        "TailwindCSS",
      ],
      image: "/typeinvoice.png",
      links: [
        {
          type: "Website",
          href: "https://typeinvoice.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "ElevateGrad",
      description:
        "Student engagement and career opportunities in one platform. A university-focused platform connecting students with peers, campus activities, and career opportunities.",
      href: "https://elevategrad.com/",
      dates: "2024 - 2025",
      technologies: [
        "React",
        "Node.js",
        "Firebase",
        "GCP",
        "Shadcn",
        "TailwindCSS",
      ],
      image: "/elevategrad.png",
      links: [
        {
          type: "Website",
          href: "https://elevategrad.com/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Solovio",
      description:
        "Instagram conversation automation for solo creators. A creator operations product for automating Instagram replies, sending useful links, and capturing leads from audience conversations.",
      href: "https://www.solovio.app/",
      dates: "2026 - Present",
      technologies: [
        "Next.js",
        "NestJS",
        "TypeScript",
        "PrismaORM",
        "PostgreSQL",
        "PrismaDB",
        "Vercel",
        "Shadcn",
        "TailwindCSS",
        "GCP",
        "Cloudflare",
        "Stripe",
        "OpenAI",
        "Redis",
        "WebSockets",
        "RabbitMQ",
      ],
      image: "/product-banners/solovio.webp",
      links: [
        {
          type: "Website",
          href: "https://www.solovio.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
    },
    {
      title: "Cryptex",
      description:
        "A real-time crypto trading simulator built with Next.js, TailwindCSS, and Prisma, allowing users to track live cryptocurrency prices, manage virtual portfolios, and execute simulated trades without financial risk. It features real-time price updates, trade history tracking, and portfolio performance insights to help users understand market trends in a risk-free environment.",
      href: "https://trycryptex.vercel.app",
      dates: "Jan 2025 - Mar 2025",
      technologies: [
        "Next.js",
        "TypeScript",
        "PrismaORM",
        "PostgreSQL",
        "Clerk",
        "Vercel",
        "Charts",
        "Shadcn",
        "TailwindCSS",
      ],
      image: "/cryptex.png",
      links: [
        {
          type: "Website",
          href: "https://trycryptex.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/rajatsachdeva31/cryptex",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "FormFlow",
      description:
        "A customizable drag-and-drop form builder designed to simplify form creation and data collection. Built with Next.js, Dnd-kit, and Prisma, it enables users to create interactive forms, share them in real time, and track responses efficiently. With features like real-time collaboration, analytics, and seamless UI, FormFlow makes form-building intuitive and hassle-free.",
      href: "https://tryformflow.vercel.app",
      dates: "Nov 2024 - Dec 2024",
      technologies: [
        "Next.js",
        "TypeScript",
        "PrismaORM",
        "PostgreSQL",
        "Clerk",
        "Vercel",
        "Dnd-kit",
        "Shadcn",
        "TailwindCSS",
      ],
      image: "/formflow.png",
      links: [
        {
          type: "Website",
          href: "https://tryformflow.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/rajatsachdeva31/FormFlow",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
  ],
  hackathons: [
    {
      title: "HackTheBrain 2025 – Top 4 Finalist",
      dates: "June 24th - 26th, 2025",
      location: "Toronto, Ontario",
      description:
        "Placed in the Top 4 at HackTheBrain 2025 out of 150+ participants and 40+ teams. Built ImmiGrowAI, a community-first AI & Cloud platform to support new immigrants in Canada. Features included AI-powered resume tailoring and job matching, verified mentor connections, in-platform session booking, and an AI Career Coach for interview practice.",
      image: "/hackthebrain.png",
      links: [],
    },
    {
      title: "TBC & Matera Fintech Weekend – Top 5 Finalist",
      dates: "November 8th - 10th, 2024",
      location: "North York, Ontario",
      description:
        "Developed AI-powered fraud detection and middleware to detect fake QR codes, displaying risk scores to users and notifying merchants. Secured a spot in the top 5 finalists for innovative payment security solutions.",
      image: "/matera.png",
      links: [],
    },
    {
      title: "AWS DeepRacer Competition 2024 – 3rd Place",
      dates: "April 23th - 24th, 2024",
      location: "Etobicoke, Ontario",
      description:
        "Led a team of four in the AWS DeepRacer competition at Humber College, designing and implementing a deep learning model for autonomous racing. Secured 3rd place by optimizing reinforcement learning algorithms to detect and navigate the track effectively.",
      image: "/deepracer.png",
      links: [],
    },
    {
      title: "Bell Geekfest Hackathon 2023",
      dates: "September 22nd - 24th, 2023",
      location: "Mississauga, Ontario",
      description:
        "Developed an application to detect malicious URLs, focusing on Online Privacy and Security. Collaborated with a team to design and present the solution, leveraging industry mentorship and pitching to a panel of judges.",
      icon: "public",
      image: "/geekfest.png",
      links: [],
    },
  ],
} as const;
