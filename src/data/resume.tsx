import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";

export const DATA = {
  name: "Tuhin Pramanik",
  initials: "TP",
  url: "https://tuhinpramanik.io",
  location: "Kolkata , India",
  locationLink: "https://www.google.com/maps/place/kolkata",
  githubUsername: "TuhinPramanik4",
  resumeUrl: "/Tuhin_Pramanik_Resume.pdf",
  description:
    "Software Engineer turned Entrepreneur. I love building things and helping people.",
  summary:
    "I am a software developer focused on building full-stack web apps, AI tools, and automation systems. I work with modern JavaScript, databases, and scalable backend services to create practical, user-centric products. I enjoy turning ideas into reliable solutions that solve real business problems and improve everyday workflows while continuously learning system design and performance.",
  avatarUrl: "/myself.jpeg",
  // Featured stack shown as icon chips
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "React Native", icon: ReactLight },
    { name: "Python", icon: Python },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
  ],
  // Full, categorized skill set. `slug` maps to a brand glyph in skill-icons.ts.
  skillGroups: [
    {
      category: "Languages",
      skills: [
        { name: "JavaScript (ES6+)", slug: "javascript" },
        { name: "TypeScript", slug: "typescript" },
        { name: "Python", slug: "python" },
        { name: "C / C++", slug: "cplusplus" },
        { name: "SQL" },
      ],
    },
    {
      category: "Frontend & Mobile",
      skills: [
        { name: "Next.js", slug: "nextdotjs" },
        { name: "React.js", slug: "react" },
        { name: "React Native", slug: "react" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "Tailwind CSS", slug: "tailwindcss" },
        { name: "Framer Motion", slug: "framer" },
      ],
    },
    {
      category: "Backend & Data",
      skills: [
        { name: "Node.js", slug: "nodedotjs" },
        { name: "Express.js", slug: "express" },
        { name: "REST APIs" },
        { name: "Custom CMS" },
        { name: "MongoDB", slug: "mongodb" },
        { name: "PostgreSQL", slug: "postgresql" },
        { name: "Backend-as-a-Service (BaaS)" },
      ],
    },
    {
      category: "DevOps & Tooling",
      skills: [
        { name: "CI/CD Pipelines" },
        { name: "Docker / Containerization", slug: "docker" },
        { name: "Cloud Automation" },
        { name: "Azure DevOps", slug: "azuredevops" },
        { name: "Linux / Bash", slug: "ubuntu" },
        { name: "Agile / SDLC" },
      ],
    },
    {
      category: "AI / ML & GenAI",
      skills: [
        { name: "AI-Driven Apps & Chatbots" },
        { name: "LangChain", slug: "langchain" },
        { name: "OpenAI SDK", slug: "openai" },
        { name: "Gemini API", slug: "googlegemini" },
        { name: "RAG Pipelines" },
        { name: "AI Agents" },
        { name: "n8n Automation", slug: "n8n" },
      ],
    },
    {
      category: "Core CS",
      skills: [
        { name: "Data Structures & Algorithms" },
        { name: "DBMS" },
        { name: "Operating Systems" },
        { name: "Computer Networks" },
        { name: "OOP" },
      ],
    },
    {
      category: "Tools & Platforms",
      skills: [
        { name: "Git & GitHub", slug: "github" },
        { name: "VS Code" },
        { name: "Postman", slug: "postman" },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
  ],
  contact: {
    email: "tuhinp475@gmail.com",
    tel: "+123456789",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/TuhinPramanik4",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/tuhinpramanik/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/TuhinPramanik01",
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
      company: "XansrMedia",
      href: "",
      badges: [],
      location: "Kolkata, India",
      title: "Full-Stack Engineer · Client: Aiko",
      logoUrl: "/xansr.jpg",
      start: "Aug 2026",
      end: "Present",
      description: [
        "Built and maintained user-facing sports web applications (matchpulse.ai, sportsfc.fans/football) for Aiko's real-time sports intelligence platform, delivering responsive interfaces for live match intelligence, fixtures, and fan-facing content.",
        "Developed and customized Aiko's internal CMS to manage, organize, and publish content across their websites and social media channels.",
        "Owned end-to-end feature delivery across frontend, backend APIs, and data workflows in a fast-paced product environment.",
      ],
    },
    {
      company: "Brand Voy",
      href: "https://brandvoy.co",
      badges: [],
      location: "Remote",
      title: "Full-Stack Developer Intern",
      logoUrl: "/brandvoy.png",
      start: "Apr 2026",
      end: "Jul 2026",
      description: [
        "Contributed to Aiko's product and web development workflows prior to transitioning into a full-time engineering role on the platform at XansrMedia.",
        "Built and shipped features for the agency's primary web platform (brandvoy.co), focusing on responsive UI and maintainable full-stack architecture.",
      ],
    },
    {
      company: "Employabilitylife",
      href: "",
      badges: [],
      location: "Remote",
      title: "DevOps Training Intern",
      logoUrl: "/employabilitylife.jpg",
      start: "Nov 2025",
      end: "Jan 2026",
      description: [
        "Built automated CI/CD pipelines and containerized workflows to improve deployment reliability and build consistency.",
        "Applied Agile methodologies and cloud-based automation across the SDLC using the XPMC framework.",
      ],
    },
    {
      company: "Amigo Solutions",
      href: "",
      badges: [],
      location: "Remote",
      title: "Full-Stack Developer Intern",
      logoUrl: "/amigo.jpeg",
      start: "Aug 2025",
      end: "Dec 2025",
      description: [
        "Delivered full-stack web applications and admin systems for client projects including hitechdotcom.org (recruiting agency admin system and database architecture) and rstravelsjsr.com.",
        "Developed features for Hukum, a mobile recruitment application connecting daily-wage workers and house-help with employers.",
      ],
    },
    {
      company: "Independent",
      href: "",
      badges: [],
      location: "Remote",
      title: "Freelance Full-Stack Developer",
      logoUrl: "/freelance.svg",
      start: "",
      end: "",
      description: [
        "Designed, built, and deployed the full-stack web platform for Innvent Media (innventmedia.in), handling client requirements from architecture through production launch.",
      ],
    },
  ],
  education: [
    {
      school: "Sister Nivedita University",
      href: "https://www.snuniv.ac.in/",
      degree: "BTech in Computer Science and Engineering",
      logoUrl: "/college.jpg",
      start: "2023",
      end: "2027",
    },
  ],
  projects: [
    // {
    //   title: "Chat Collect",
    //   href: "https://chatcollect.com",
    //   dates: "Jan 2024 - Feb 2024",
    //   active: true,
    //   description:
    //     "With the release of the [OpenAI GPT Store](https://openai.com/blog/introducing-the-gpt-store), I decided to build a SaaS which allows users to collect email addresses from their GPT users. This is a great way to build an audience and monetize your GPT API usage.",
    //   technologies: [
    //     "Next.js",
    //     "Typescript",
    //     "PostgreSQL",
    //     "Prisma",
    //     "TailwindCSS",
    //     "Stripe",
    //     "Shadcn UI",
    //     "Magic UI",
    //   ],
    //   links: [
    //     {
    //       type: "Website",
    //       href: "https://chatcollect.com",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video:
    //     "https://pub-83c5db439b40468498f97946200806f7.r2.dev/chat-collect.mp4",
    // },
   
  
  ],
  hackathons: [
    {
      title: "Hack4Bengal",
      dates: "Jun 20 - 22, 2025",
      location: "New Town, Kolkata",
      description:
        "Developed a Ai powered web application that helps users to prepare for job interviews by providing them with a platform to practice coding problems, mock interviews, and receive feedback on their performance.",
      image:
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAMAAABF0y+mAAAAzFBMVEVHcEzw+/vnycf6m5n7sK77+vj6/Pvx+ff7Fxn9FBT+ISH+kI/////+//75+vn4+vj5/fz0HBz+Fxf/Fhb/FBT9d3f+/v7+///6ExP+FRX/Fxf9bW39///9/v7+//77/Pv7Gx3+ERH9Fxr+Q0P1+fj49PT5/Pv+EBD8Ghr+Fxf+Fhb9//78Zmb8QUH9Kiv+CAj/Fxf98fD8Xl72/Pz9Y2L/CQn+xMT8+vn+pqX/HR39///+q6v+qqr9UVH+3Nz9eXn+Tk79j4/6v776/fzydAIuAAAARHRSTlMABgNaYXptDxJXxv//8IhVNwez9v/7+9g6oP/up8zjmjKpI78YKUpxQYXRu+Nu/4bY6LIih//7Yfv/z////v3A/+2m1ikpCpgAAAEdSURBVHgBlclTAsNAEADQCTfbxs7Utm3d/061/X4f/IEBlnmbHC+I5HVJNBSWFVXTn8ugpmU7iuwqnvB4fmAh2pFoLO7KiftKhlLpABEzTFZTFHIzRtJENFmgFgYAkMvfXgFxlwYULcxk4UG6VD6l7VQ08tjJS3qJHDw6pI92NZ+tFaRXadC6CdCwmukXCaTlA5QQiy+Stl0l0Wk8JS2nDNLt1fvu4DlB4gbR4cgOj3NPmdUHFVee7DLW2WWQvM1oXJFlebpLV9wlNkvSNbW4fEq50rZ3SQ24IsIxZ/Pxomft6k6ncsher9ouAAsP9Pgue7gM8/CEzVXkaW+2mrsC+2Lz0f5wvYlvxF0+ywqqnlBVjYFXCMNmCSEs/GILwF8h4vJQi7gAAAAASUVORK5CYII=",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [] as { href: string; title: string; icon: React.ReactNode }[],
    },

  ],
} as const;
