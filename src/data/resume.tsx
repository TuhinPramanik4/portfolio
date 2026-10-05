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
        { name: "Intel 8085 Assembly", slug: "intel" },
      ],
    },
    {
      category: "Web & Frameworks",
      skills: [
        { name: "React", slug: "react" },
        { name: "Next.js", slug: "nextdotjs" },
        { name: "Node.js", slug: "nodedotjs" },
        { name: "Express.js", slug: "express" },
        { name: "REST APIs" },
        { name: "Tailwind CSS", slug: "tailwindcss" },
        { name: "Framer Motion", slug: "framer" },
        { name: "Microservices" },
        { name: "Async Workflows" },
      ],
    },
    {
      category: "AI / ML & GenAI",
      skills: [
        { name: "LangChain", slug: "langchain" },
        { name: "OpenAI SDK", slug: "openai" },
        { name: "Gemini API", slug: "googlegemini" },
        { name: "RAG Pipelines" },
        { name: "AI Agents" },
        { name: "NLP" },
        { name: "Sentiment Analysis" },
        { name: "Word Embeddings" },
        { name: "ML Fundamentals" },
        { name: "n8n Automation", slug: "n8n" },
        { name: "ElevenLabs (TTS)", slug: "elevenlabs" },
        { name: "Speech-to-Text" },
        { name: "Expert Systems" },
        { name: "Fuzzy Logic" },
      ],
    },
    {
      category: "Algorithms & CS",
      skills: [
        { name: "Data Structures" },
        { name: "Binary Search Trees" },
        { name: "Union-Find" },
        { name: "Graph Algorithms (DFS, SCC)" },
        { name: "Kruskal's MST" },
        { name: "Dijkstra" },
        { name: "FFT" },
        { name: "Genetic Algorithms" },
        { name: "Minimax" },
        { name: "Pollard's Rho" },
      ],
    },
    {
      category: "Databases & Infrastructure",
      skills: [
        { name: "PostgreSQL", slug: "postgresql" },
        { name: "MongoDB", slug: "mongodb" },
        { name: "MongoDB Atlas", slug: "mongodb" },
        { name: "Docker", slug: "docker" },
        { name: "CI/CD" },
        { name: "Azure DevOps", slug: "azuredevops" },
        { name: "Cloud (Azure, Render, Koyeb)" },
        { name: "Linux / Ubuntu & Bash", slug: "ubuntu" },
      ],
    },
    {
      category: "Specialized & Experimental",
      skills: [
        { name: "Quantum Computing (Qiskit)", slug: "qiskit" },
        { name: "OpenCV / Image Processing", slug: "opencv" },
        { name: "Blockchain / Web3", slug: "ethereum" },
        { name: "Cybersecurity" },
        { name: "Embedded Systems (ESP32)", slug: "espressif" },
        { name: "Sensor Fusion (IMU)" },
        { name: "GNSS / NavIC" },
        { name: "Edge ML" },
      ],
    },
    {
      category: "Tools & Platforms",
      skills: [
        { name: "Git & GitHub", slug: "github" },
        { name: "VS Code" },
        { name: "Postman", slug: "postman" },
        { name: "n8n", slug: "n8n" },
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
      company: "Amigo Sollutions",
      href: "",
      badges: [],
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/amigo.jpeg",
      start: "Aug 2025",
      end: "Dec 2025",
      description:
        "Amigo Sollutions is a software engineering studio . primarly build websites for  businesses",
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
