import { Icons } from "@/components/icons";
import {
  BriefcaseBusinessIcon,
  FolderGit2Icon,
  GraduationCapIcon,
  HomeIcon,
  MailIcon,
  UserIcon,
} from "lucide-react";

export const DATA = {
  name: "Vito Aditya",
  initials: "VA",
  url: "https://vitoaditya.my.id",
  location: "Surabaya, Indonesia",
  locationLink:
    "https://www.google.com/maps/place/Surabaya,+East+Java,+Indonesia",
  description:
    "Software Engineer & Creative Designer. Informatics Engineering student at Universitas Airlangga with hands-on experience across design, software engineering, AI, data, and cybersecurity.",
  summary:
    "I'm **Vito Aditya**, a Software Engineer and Creative Designer currently pursuing an applied bachelor's degree in [Informatics Engineering at Universitas Airlangga](https://unair.ac.id/). I have hands-on experience across five fields: design and creative, software engineering, AI and machine learning, data, and cybersecurity. I'm most passionate about software engineering and creative design, and I enjoy working where the two overlap. I also understand the current trends in AI and the latest tech stack, so I can choose the right tools for [each project](/#projects).",
  avatarUrl: "/me.jpg",
  resumeUrl:
    "https://drive.google.com/file/d/1Bdm-hVJQkhXLvfqbIjmAOvNPF-jF0q1D/view?usp=sharing",
  roles: [
    "Software Engineering",
    "Design & Creative",
    "AI & Machine Learning",
    "Data",
    "Cybersecurity",
  ],

  stats: [
    { label: "GPA", value: 3.66, decimals: 2, suffix: "/4.00" },
    { label: "Public Repositories", value: 23, decimals: 0, suffix: "+" },
    { label: "National Film Awards", value: 2, decimals: 0, suffix: "×" },
    { label: "BNSP Certifications", value: 3, decimals: 0, suffix: "+" },
  ],

  skillGroups: [
    {
      title: "LLMs, AI Agents & Harnesses",
      tools: [
        { name: "OpenBot", icon: "openbot" },
        { name: "Hermes Agent", icon: "hermes" },
        { name: "OpenClaw", icon: "openclaw" },
        { name: "OpenCode", icon: "opencode", invert: true },
        { name: "Claude Code", icon: "claudecode" },
        { name: "Codex", icon: "codex" },
        { name: "Pi", icon: "pi", invert: true },
        { name: "Gemini CLI", icon: "googlegemini" },
        { name: "DeepSeek", icon: "deepseek" },
        { name: "Ollama", icon: "ollama", invert: true },
        { name: "MCP", icon: "modelcontextprotocol", invert: true },
        { name: "9Router", icon: "ninerouter" },
        { name: "OpenRouter", icon: "openrouter" },
      ],
    },
    {
      title: "Software Engineering",
      tools: [
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextdotjs", invert: true },
        { name: "TypeScript", icon: "typescript" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Node.js", icon: "nodedotjs" },
        { name: "Express.js", icon: "express", invert: true },
        { name: "Laravel", icon: "laravel" },
        { name: "PHP", icon: "php" },
        { name: "Python", icon: "python" },
        { name: "Go", icon: "go" },
        { name: "Flutter", icon: "flutter" },
        { name: "Dart", icon: "dart" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "Tailwind CSS", icon: "tailwindcss" },
        { name: "Docker", icon: "docker" },
        { name: "Git", icon: "git" },
        { name: "Vite", icon: "vite" },
      ],
    },
    {
      title: "Design & Creative",
      tools: [
        { name: "Figma", icon: "figma" },
        { name: "Photoshop", icon: "adobephotoshop", invert: true },
        { name: "Illustrator", icon: "adobeillustrator", invert: true },
        { name: "Premiere Pro", icon: "adobepremierepro", invert: true },
        { name: "After Effects", icon: "adobeaftereffects", invert: true },
        { name: "DaVinci Resolve", icon: "davinciresolve", invert: true },
        { name: "Blender", icon: "blender" },
        { name: "Canva", icon: "canva", invert: true },
      ],
    },
    {
      title: "AI & Machine Learning",
      tools: [
        { name: "Python", icon: "python" },
        { name: "TensorFlow", icon: "tensorflow" },
        { name: "PyTorch", icon: "pytorch" },
        { name: "scikit-learn", icon: "scikitlearn" },
        { name: "Google Colab", icon: "googlecolab" },
        { name: "Jupyter", icon: "jupyter" },
        { name: "Hugging Face", icon: "huggingface" },
        { name: "OpenCV", icon: "opencv" },
        { name: "Streamlit", icon: "streamlit" },
      ],
    },
    {
      title: "Data",
      tools: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MySQL", icon: "mysql" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Redis", icon: "redis" },
        { name: "BigQuery", icon: "googlebigquery" },
        { name: "Apache Spark", icon: "apachespark" },
        { name: "Pandas", icon: "pandas", invert: true },
        { name: "NumPy", icon: "numpy", invert: true },
      ],
    },
    {
      title: "Cybersecurity",
      tools: [
        { name: "Kali Linux", icon: "kalilinux" },
        { name: "Linux", icon: "linux" },
        { name: "Wireshark", icon: "wireshark" },
        { name: "Burp Suite", icon: "burpsuite" },
        { name: "Metasploit", icon: "metasploit" },
        { name: "OWASP", icon: "owasp", invert: true },
      ],
    },
  ],

  interests: [
    {
      icon: "clapperboard",
      title: "Filmmaking",
      description:
        "National award-winning short film director, 1st Place at Festival Sinemakom 2024.",
    },
    {
      icon: "camera",
      title: "Photography",
      description:
        "Event and creative documentation, from campus productions to community programs.",
    },
    {
      icon: "palette",
      title: "Visual & Motion Design",
      description:
        "BNSP-certified Graphic & Multimedia Designer with a love for typography and motion.",
    },
    {
      icon: "tv",
      title: "Broadcasting",
      description:
        "Camera person intern at TV9 Nusantara, working on live production and broadcast workflows.",
    },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#about", icon: UserIcon, label: "About" },
    { href: "/#experience", icon: BriefcaseBusinessIcon, label: "Experience" },
    { href: "/#projects", icon: FolderGit2Icon, label: "Projects" },
    { href: "/#honors", icon: GraduationCapIcon, label: "Honors" },
    { href: "/#contact", icon: MailIcon, label: "Contact" },
  ],

  contact: {
    email: "vitoaditya42@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/viesloxy",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/vitoaditya/",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:vitoaditya42@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
      resume: {
        name: "Download Resume",
        url: "https://drive.google.com/file/d/1Bdm-hVJQkhXLvfqbIjmAOvNPF-jF0q1D/view?usp=sharing",
        icon: Icons.resume,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Himpunan Mahasiswa D4 Teknik Informatika Universitas Airlangga",
      type: "organization",
      href: "https://www.linkedin.com/in/vitoaditya/",
      logoUrl: "/images/logo-himti.png",
      location: "Surabaya, Indonesia",
      title: "Expert Staff of Digital Media & Info Dept.",
      start: "Feb 2025",
      end: "Present",
      description:
        "- Produced digital publication content and aligned the visual identity across the association's official social media channels.\n- Supported cross-division graphic design and managed publication workflows for Biztech 2025, HIMTI Cares Vol. 3, the UGM & PENS study tour, Upgrading HIMTI, and guest lectures.",
    },
    {
      company: "TV9 Nusantara",
      type: "work",
      href: "https://www.linkedin.com/in/vitoaditya/",
      logoUrl: "/images/logo-tv9.png",
      location: "Mojokerto, Indonesia",
      title: "Camera Person Intern",
      start: "Jan 2023",
      end: "Apr 2023",
      description:
        "- Operated professional broadcast cameras for regional TV programming.\n- Served as program director (PD) and vision switcher for live broadcasts.\n- Gained hands-on experience in live video production, news coverage, and broadcasting workflows.",
    },
  ],

  education: [
    {
      school: "Universitas Airlangga",
      href: "https://unair.ac.id/",
      degree: "Bachelor of Applied Science, Informatics Engineering",
      start: "Jul 2024",
      end: "Jul 2028",
      logoUrl: "/images/logo-unair.png",
    },
    {
      school: "SMKN 1 Mojokerto",
      href: "https://www.smkn1mojokerto.sch.id/",
      degree: "Multimedia",
      start: "Jul 2021",
      end: "May 2024",
      logoUrl: "/images/logo-skanesa.webp",
    },
  ],

  projects: [
    {
      title: "Rico & Afifa 3D Wedding Invitation",
      href: "https://rico-afifa-wedding.vercel.app/",
      dates: "Dec 2026",
      active: true,
      showInProjectsPage: true,
      description:
        "Javanese-themed digital wedding invitation: a cinematic scrolling page plus a 3D world guests can explore right in the browser. 14 places to visit, from the wayang stage to the joglo pavilion, with koi that swim over when you touch the water and a gamelan you can play.",
      technologies: ["Next.js", "Three.js", "React Three Fiber", "Blender", "GSAP", "TypeScript"],
      links: [
        { type: "Website", href: "https://rico-afifa-wedding.vercel.app/", icon: "globe" },
      ],
      image: "",
      video: "/videos/rico-afifa.mp4",
      poster: "/videos/rico-afifa-poster.jpg",
    },
    {
      title: "Kulakan",
      href: "https://github.com/viesloxy/kulakan",
      dates: "Nov 2026",
      active: true,
      showInProjectsPage: true,
      description:
        "Open-source, self-hosted profit & inventory manager built for small F&B businesses (UMKM). From recipes to stock via BOM, automatic HPP costing (WAC), per-menu profit tracking, and a cash-aware shopping planner.",
      technologies: ["Laravel", "React", "Inertia.js", "PostgreSQL", "TypeScript"],
      links: [
        { type: "Website", href: "https://kulakan.web.id/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/kulakan", icon: "github" },
      ],
      image: "",
      video: "/videos/kulakan.mp4",
      poster: "/videos/kulakan-poster.jpg",
    },
    {
      title: "TomaCheck",
      href: "https://github.com/viesloxy/tomato-leaf",
      dates: "Jul 2026",
      active: true,
      showInProjectsPage: true,
      description:
      "TomaCheck — tomato leaf health detection web app using Fuzzy Sugeno inference and image processing, built with FastAPI and Next.js to classify tomato leaf disease conditions from spot area and color changes.",
      technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "Fuzzy Logic"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/tomato-leaf", icon: "github" },
      ],
      image: "/images/projects/tomacheck.jpg",
      video: "/videos/tomacheck.mp4",
      poster: "/videos/tomacheck-poster.jpg",
    },
    {
      title: "NgawiMusical Backend",
      href: "https://github.com/viesloxy/ngawimusical-backend",
      dates: "2026",
      active: true,
      showInProjectsPage: true,
      description:
        "REST API for a concert ticket war system built with Go and Clean Architecture. Uses PostgreSQL for stock and bookings, Redis for admission/queue, and MongoDB for reviews.",
      technologies: ["Go", "Fiber", "PostgreSQL", "Redis", "MongoDB", "Docker"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/ngawimusical-backend", icon: "github" },
      ],
      image: "",
      video: "/videos/ngawimusical.mp4",
      poster: "/videos/ngawimusical-poster.jpg",
    },
    {
      title: "Pastibelajarin Web",
      href: "https://github.com/viesloxy/pastibelajarin-web",
      dates: "In Progress",
      active: true,
      showInProjectsPage: true,
      description:
        "An in-progress project. The repository is not publicly available yet; project details and the live preview will be added when the work is ready to share.",
      technologies: [],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/pastibelajarin-web", icon: "github" },
      ],
      image: "",
    },
    {
      title: "Mecca Store Marketplace",
      href: "https://github.com/viesloxy/mecca-store",
      dates: "2026",
      active: true,
      showInProjectsPage: true,
      description:
        "A mobile-first fashion marketplace built for Mecca Store, with customer storefront, product catalog, cart, checkout, order tracking, returns, and dedicated admin and owner operations. Developed as a Design Thinking course project.",
      technologies: ["Laravel 13", "React 19", "Inertia.js 3", "TypeScript", "Tailwind CSS", "MySQL 8.4"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/mecca-store", icon: "github" },
      ],
      image: "",
      video: "/videos/mecca-store.mp4",
      poster: "/videos/mecca-store-poster.jpg",
    },
    {
      title: "SiLestari",
      href: "https://github.com/viesloxy/silestari",
      dates: "Jul 2026",
      active: true,
      showInProjectsPage: true,
      description:
        "AI-powered collaborative platform for preserving Indonesia's regional vocabulary. Built to help communities document, explore, and revive endangered local words together.",
      technologies: ["Next.js", "TypeScript", "React", "AI"],
      links: [
        { type: "Website", href: "https://silestari.vercel.app", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/silestari", icon: "github" },
      ],
      image: "/images/projects/silestari.jpg",
      video: "/videos/silestari.mp4",
      poster: "/videos/silestari-poster.jpg",
    },
    {
      title: "Srikana Go",
      href: "https://github.com/viesloxy/srikana-go",
      dates: "Jun 2026",
      active: true,
      showInProjectsPage: true,
      description:
        "Integrated information system prototype for SWK Srikana Food Walk UNAIR, a React 19 + Vite frontend implementing 11 web-framework modules including SSE, NFC, Geolocation, QR, and a payment gateway.",
      technologies: ["React", "Vite", "SSE", "NFC", "Geolocation", "QR"],
      links: [
        { type: "Website", href: "https://srikanago.netlify.app/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/srikana-go", icon: "github" },
      ],
      image: "",
      video: "/videos/srikanago.mp4",
      poster: "/videos/srikanago-poster.jpg",
    },
    {
      title: "CreTechin UI Design",
      href: "https://github.com/viesloxy/cretechin-ui-design",
      dates: "May 2026",
      active: true,
      showInProjectsPage: true,
      description:
        "Integrated EdTech and marketplace platform UI (Creative, Technology, Business) with courses, products, digital assets, events, and admin pages. Built with Next.js 14, TypeScript, and Tailwind CSS.",
      technologies: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
      links: [
        { type: "Website", href: "https://cretechin.netlify.app/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/cretechin-ui-design", icon: "github" },
      ],
      image: "",
      video: "/videos/cretechin.mp4",
      poster: "/videos/cretechin-poster.jpg",
    },
    {
      title: "CreTechin Landing Page",
      href: "https://github.com/viesloxy/cretechin-landing-page-uts-workshop-ui",
      dates: "May 2026",
      active: true,
      showInProjectsPage: true,
      description:
        "Responsive landing page for the CreTechin EdTech platform, highlighting learning, marketplace, and event features with smooth micro-interactions.",
      technologies: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
      links: [
        { type: "Website", href: "https://cretechin-landing-page.vercel.app/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/cretechin-landing-page-uts-workshop-ui", icon: "github" },
      ],
      image: "",
      video: "/videos/cretechin-landing.mp4",
      poster: "/videos/cretechin-landing-poster.jpg",
    },
    {
      title: "Kantongek",
      href: "https://github.com/viesloxy/kantongek",
      dates: "Apr 2026",
      active: true,
      showInProjectsPage: true,
      description:
        "A personal finance manager for Indonesian Gen-Z. Track expenses, set budgets, and reach savings goals in a playful, readable interface.",
      technologies: ["Next.js", "TypeScript", "TailwindCSS"],
      links: [
        { type: "Website", href: "https://kantongek.netlify.app/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/kantongek", icon: "github" },
      ],
      image: "",
      video: "/videos/kantongek.mp4",
      poster: "/videos/kantongek-poster.jpg",
    },
    {
      title: "E-Ticketing Helpdesk Mobile App",
      href: "https://github.com/viesloxy/434241084_Vito-Aditya_TI-B4_UTS",
      dates: "Apr 2026",
      active: false,
      showInProjectsPage: true,
      description:
        "A Flutter-based mobile application for managing helpdesk ticketing systems, from ticket creation and assignment through resolution tracking.",
      technologies: ["Flutter", "Dart"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/434241084_Vito-Aditya_TI-B4_UTS", icon: "github" },
      ],
      image: "",
    },
    {
      title: "Personal Portfolio v1",
      href: "https://github.com/viesloxy/viesloxy-portofolio-v1",
      dates: "2026",
      active: true,
      showInProjectsPage: true,
      description:
        "Earlier personal portfolio website showcasing projects and experience, built with React, Vite, and Framer Motion in a cyber-themed interactive design.",
      technologies: ["React", "Vite", "Framer Motion"],
      links: [
        { type: "Website", href: "https://vitoaditya-portfolio-2026.netlify.app/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/viesloxy-portofolio-v1", icon: "github" },
      ],
      image: "",
      video: "/videos/portfolio-v1.mp4",
      poster: "/videos/portfolio-v1-poster.jpg",
    },
    {
      title: "Personal Portfolio (Current)",
      href: "https://github.com/viesloxy/vitoaditya-portfolio",
      dates: "2026",
      active: true,
      showInProjectsPage: true,
      description:
        "This portfolio site: a bilingual Next.js 16 app with Tailwind CSS v4, Motion animations, and hand-written Magic UI-style components.",
      technologies: ["Next.js", "TypeScript", "TailwindCSS", "Motion"],
      links: [
        { type: "Website", href: "https://vitoaditya.my.id/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/vitoaditya-portfolio", icon: "github" },
      ],
      image: "",
      video: "/videos/portfolio-current.mp4",
      poster: "/videos/portfolio-current-poster.jpg",
    },
    {
      title: "LiverCheck",
      href: "https://github.com/viesloxy/livercheck-klasifikasi-liver",
      dates: "Oct 2026",
      active: false,
      showInProjectsPage: true,
      description:
        "Liver disease classification app based on the Indian Liver Patient Dataset using SVM with SMOTE resampling, wrapped in an interactive Streamlit interface.",
      technologies: ["Python", "Streamlit", "scikit-learn", "SMOTE"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/livercheck-klasifikasi-liver", icon: "github" },
      ],
      image: "/images/projects/livercheck.jpg",
      video: "/videos/livercheck.mp4",
      poster: "/videos/livercheck-poster.jpg",
    },
    {
      title: "Sistem Manajemen Depot",
      href: "https://github.com/viesloxy/sistem-manajemen-depot-pbd",
      dates: "Dec 2025",
      active: false,
      showInProjectsPage: true,
      description:
        "Depot management system built with Laravel 12 and MySQL to manage master data, procurement, receiving, sales, and stock cards for a food-depot business.",
      technologies: ["Laravel", "PHP", "MySQL"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/sistem-manajemen-depot-pbd", icon: "github" },
      ],
      image: "/images/projects/depot.jpg",
      video: "/videos/depot.mp4",
      poster: "/videos/depot-poster.jpg",
    },
    {
      title: "Sistem Manajemen RSHP",
      href: "https://github.com/viesloxy/sistem-manajemen-rshp-pwbf",
      dates: "Oct 2025",
      active: false,
      showInProjectsPage: true,
      description:
        "Web management application for the Educational Animal Hospital of Universitas Airlangga, covering the complete workflows of receptionists, nurses, doctors, and pet owners. Built with Laravel 11.",
      technologies: ["Laravel", "PHP", "MySQL", "Blade"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/sistem-manajemen-rshp-pwbf", icon: "github" },
      ],
      image: "/images/projects/rshp.jpg",
      video: "/videos/rshp.mp4",
      poster: "/videos/rshp-poster.jpg",
    },
    {
      title: "Sistem Manajemen Buku",
      href: "https://github.com/viesloxy/sistem-manajemen-buku-wpwbf",
      dates: "2025",
      active: false,
      showInProjectsPage: true,
      description:
        "Book management system built with Laravel for managing book records and related data as part of web programming coursework.",
      technologies: ["Laravel", "PHP", "MySQL", "Blade"],
      links: [
        { type: "Source", href: "https://github.com/viesloxy/sistem-manajemen-buku-wpwbf", icon: "github" },
      ],
      image: "/images/projects/buku.jpg",
      video: "/videos/buku.mp4",
      poster: "/videos/buku-poster.jpg",
    },
    {
      title: "Top Elitis Film",
      href: "https://github.com/viesloxy/top-elitis-film",
      dates: "2025",
      active: true,
      showInProjectsPage: true,
      description:
        "Dynamic website for browsing popular movies and series using the TMDB API, featuring trending hero, filters, search, and detail modals.",
      technologies: ["HTML", "CSS", "JavaScript", "TMDB API"],
      links: [
        { type: "Website", href: "https://top-elitis.netlify.app/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/top-elitis-film", icon: "github" },
      ],
      image: "",
      video: "/videos/top-elitis.mp4",
      poster: "/videos/top-elitis-poster.jpg",
    },
    {
      title: "Formulir Pendaftaran IMPHNEN",
      href: "https://github.com/viesloxy/formulir-pendaftaran-IMPHNEN",
      dates: "2025",
      active: true,
      showInProjectsPage: true,
      description:
        "Interactive registration form for a UI design workshop task, featuring client-side validation, feedback states, and a responsive layout.",
      technologies: ["HTML", "CSS", "JavaScript"],
      links: [
        { type: "Website", href: "https://formulir-pendaftaran-imphnen.netlify.app/", icon: "globe" },
        { type: "Source", href: "https://github.com/viesloxy/formulir-pendaftaran-IMPHNEN", icon: "github" },
      ],
      image: "",
      video: "/videos/impnen.mp4",
      poster: "/videos/impnen-poster.jpg",
    },
  ],

  designProjects: [
    {
      title: "CreTechin",
      href: "https://www.figma.com/design/UsOQ6gDaSi28hyRXDnhXOj/CreTechin?node-id=0-1&t=doTWmkAohI8g8STB-1",
      dates: "May 2026",
      showInProjectsPage: true,
      description:
        "UI/UX design for an EdTech and marketplace platform that brings creative, technology, and business learning into one place, covering courses, products, digital assets, events, and admin flows.",
      technologies: ["Figma", "UI/UX Design", "Design System"],
      links: [
        {
          type: "Figma",
          href: "https://www.figma.com/design/UsOQ6gDaSi28hyRXDnhXOj/CreTechin?node-id=0-1&t=doTWmkAohI8g8STB-1",
          icon: "figma",
        },
      ],
      video: "/videos/figma-cretechin.mp4",
      poster: "/videos/figma-cretechin-poster.jpg",
    },
    {
      title: "Imnvest",
      href: "https://www.figma.com/design/X3pqF4o4Joyp2iFo31INUo/imnvest?node-id=0-1&p=f&t=YnzMeBFr0ZhcXzN2-0",
      dates: "2026",
      showInProjectsPage: true,
      description:
        "UI/UX design for a personal investment app, focused on a clear onboarding flow, portfolio overview, and readable financial data for first-time investors.",
      technologies: ["Figma", "UI/UX Design", "Mobile Design"],
      links: [
        {
          type: "Figma",
          href: "https://www.figma.com/design/X3pqF4o4Joyp2iFo31INUo/imnvest?node-id=0-1&p=f&t=YnzMeBFr0ZhcXzN2-0",
          icon: "figma",
        },
      ],
      video: "/videos/figma-imnvest.mp4",
      poster: "/videos/figma-imnvest-poster.jpg",
    },
    {
      title: "TrashQuest",
      href: "https://www.figma.com/design/5RpLMLwP1uSY6fujKm85kH/UI-UX-TRASHQUEST?node-id=32-34236&p=f&t=0emFgbDKCfEnZIC6-0",
      dates: "2026",
      showInProjectsPage: true,
      description:
        "UI/UX design for a gamified waste-sorting app, turning everyday recycling habits into quests, points, and progress that keep users coming back.",
      technologies: ["Figma", "UI/UX Design", "Gamification"],
      links: [
        {
          type: "Figma",
          href: "https://www.figma.com/design/5RpLMLwP1uSY6fujKm85kH/UI-UX-TRASHQUEST?node-id=32-34236&p=f&t=0emFgbDKCfEnZIC6-0",
          icon: "figma",
        },
      ],
      video: "/videos/figma-trashquest.mp4",
      poster: "/videos/figma-trashquest-poster.jpg",
    },
  ],

  honors: [
    {
      title: "Finalist, Software Development",
      dates: "Sep 2026",
      place: "IT CONVERT 2026",
      description:
        "Finalist in the Software Development competition at IT CONVERT 2026, demonstrating problem-solving and software engineering skills on a competitive stage.",
      images: ["/images/honor-itconvert.png"],
      link: "https://www.linkedin.com/in/vitoaditya/details/honors/",
    },
    {
      title: "1st Place, National Short Film Competition",
      dates: "Jul 2024",
      place: "Festival Sinemakom",
      description:
        "Achieved 1st place in the national short film competition at FESTIVAL SINEMAKOM, representing SMKN 1 Mojokerto. Directing, cinematography, and editing on a competitive national stage.",
      images: ["/images/award_sinemakom.jpg"],
      link: "https://www.linkedin.com/in/vitoaditya/details/honors/",
    },
    {
      title: "3rd Best Family Short Film",
      dates: "May 2024",
      place: "UNHASY Festival Cinema",
      description:
        "Won 3rd place for Best Family Short Film at UNHASY Festival Cinema, an inter-campus film festival, while I was still studying at SMKN 1 Mojokerto. My second national film award during my vocational high school years.",
      images: ["/images/award_unhasy.jpg"],
      link: "https://www.linkedin.com/in/vitoaditya/details/honors/",
    },
  ],

  certifications: [
    {
      title: "Digital Marketing",
      dates: "Jul 2024",
      place: "Badan Nasional Sertifikasi Profesi (BNSP)",
      description:
        "BNSP Certificate of Competence No. 62090 2431 0 0102466 2024 (Reg. TIK 1565 24974 2024), issued 16 July 2024, valid until July 2027. Issued via LSP Teknologi Digital, Yogyakarta. Competency units: identifying company marketing elements, approaching prospective customers, advertising planning, creative strategy & ad production, media strategy & buying, sales activity planning, selling skills, computer operation, social media applications, and web browsers.",
      images: ["/images/cert_bnsp_dm.jpg", "/images/cert_bnsp_dm2.jpg"],
      link: "https://www.linkedin.com/in/vitoaditya/details/certifications/",
    },
    {
      title: "Audio and Video Processing Techniques",
      dates: "Dec 2023",
      place: "Roleplay Studios",
      description:
        "Certificate of Competence No. 0236/RPS/XII/2023 issued by Roleplay Studios (Singhasari Special Economic Zone, Animation Factory). Competencies: pre-production, production, and post-production for audio and video processing.",
      images: ["/images/cert_audiovideo.jpg", "/images/cert_audiovideo.2.jpg"],
      link: "https://www.linkedin.com/in/vitoaditya/details/certifications/",
    },
    {
      title: "Graphic and Multimedia Designer",
      dates: "Dec 2023",
      place: "Badan Nasional Sertifikasi Profesi (BNSP)",
      description:
        "BNSP Certificate of Competence No. 61929 2166 2 0379 2023 (Reg. TIK MM. 1548 00191 2023), issued 18 December 2023, valid until December 2026. KKNI Level II in Multimedia, issued via LSP SMK Negeri 1 Mojokerto. 15 competency units covering multimedia knowledge & requirements, 2D image creation and manipulation, animation frame recording, non-linear editing, and integrating photography, audio, and video into multimedia presentations.",
      images: ["/images/cert_bnsp_gmd.jpg", "/images/cert_bnsp_gmd2.jpg"],
      link: "https://www.linkedin.com/in/vitoaditya/details/certifications/",
    },
  ],

  detailedCertificates: [
    {
      title: "Belajar Dasar AI",
      dates: "Nov 2025",
      place: "Dicoding Indonesia",
      description:
        "Dicoding Academy course completion certificate. Credential ID: KEXL2NED0ZG2, issued 14 November 2025, valid until 14 November 2028.",
      images: ["/images/cert_dasar_ai.png"],
      link: "https://www.dicoding.com/certificates/KEXL2NED0ZG2",
    },
    {
      title: "Belajar Dasar Data Science",
      dates: "Nov 2025",
      place: "Dicoding Indonesia",
      description:
        "Dicoding Academy course completion certificate. Credential ID: 6RPNG9358Z2M, issued 14 November 2025, valid until 14 November 2028.",
      images: ["/images/cert_dasar_data_science.png"],
      link: "https://www.dicoding.com/certificates/6RPNG9358Z2M",
    },
    {
      title: "Belajar Dasar Structured Query Language (SQL)",
      dates: "Nov 2025",
      place: "Dicoding Indonesia",
      description:
        "Dicoding Academy course completion certificate. Credential ID: L4PQ2YRLOZO1, issued 14 November 2025, valid until 14 November 2028.",
      images: ["/images/cert_dasar_sql.png"],
      link: "https://www.dicoding.com/certificates/L4PQ2YRLOZO1",
    },
    {
      title: "Junior Web Developer (Vocational School Graduate Academy)",
      dates: "Sep 2025",
      place: "Digital Talent Scholarship",
      description:
        "Vocational School Graduate Academy (VSGA) training certificate - Intermediate level. Credential ID: 19311071840-600. 54 training hours, 2-16 September 2025, issued 29 September 2025.",
      images: ["/images/course_1.jpg"],
      link: "https://www.linkedin.com/in/vitoaditya/details/certifications/",
    },
    {
      title: "Prompt Engineering untuk Software Developer",
      dates: "Sep 2025",
      place: "Dicoding Indonesia",
      description:
        "Dicoding Academy course completion certificate. Credential ID: KEXL20KQWZG2, issued 24 September 2025, valid until 24 September 2028.",
      images: ["/images/course_6.jpg"],
      link: "https://www.dicoding.com/certificates/KEXL20KQWZG2",
    },
    {
      title: "Memulai Pemrograman Dengan Java",
      dates: "Aug 2025",
      place: "Dicoding Indonesia",
      description:
        "Dicoding Academy course completion certificate. Credential ID: 72ZDKED0LPYW, issued 18 August 2025, valid until 18 August 2028.",
      images: ["/images/cert_memulai_java.png"],
      link: "https://www.dicoding.com/certificates/72ZDKED0LPYW",
    },
    {
      title: "Junior Web Developer (Vocational School Graduate Academy)",
      dates: "Aug 2025",
      place: "Digital Talent Scholarship",
      description:
        "Vocational School Graduate Academy (VSGA) training certificate - Fundamental level. Credential ID: 19310734840-1722. 36 training hours, 7-15 August 2025, issued 17 August 2025.",
      images: ["/images/course_3.jpg"],
      link: "https://www.linkedin.com/in/vitoaditya/details/certifications/",
    },
    {
      title: "Pemrograman (Micro Skill)",
      dates: "Jul 2025",
      place: "Digital Talent Scholarship",
      description:
        "Micro Skill training on programming concepts (Konsep Pemrograman). Credential ID: 2299793850-6947, issued July 2025.",
      images: ["/images/cert_konsep_pemrograman.png"],
      link: "https://www.linkedin.com/in/vitoaditya/details/certifications/",
    },
    {
      title: "Belajar Penggunaan Generative AI",
      dates: "Aug 2025",
      place: "Dicoding Indonesia",
      description:
        "Dicoding Academy course completion certificate. Credential ID: JMZVV2G4RZN9, issued 8 August 2025, valid until 8 August 2028.",
      images: ["/images/course_2.jpg"],
      link: "https://www.dicoding.com/certificates/JMZVV2G4RZN9",
    },
    {
      title: "AI Praktis untuk Produktivitas",
      dates: "Aug 2025",
      place: "Dicoding Indonesia",
      description:
        "Dicoding Academy course completion certificate. Credential ID: JMZVV2G3RZN9, issued 8 August 2025, valid until 8 August 2028.",
      images: ["/images/course_5.jpg"],
      link: "https://www.dicoding.com/certificates/JMZVV2G3RZN9",
    },
    {
      title: "Intensive Camp UI/UX Design",
      dates: "Jul 2025",
      place: "Special Skill Indonesia",
      description:
        "Bootcamp completion certificate with an Excellent grade. Credential ID: SSB17E013, issued 28 July 2025. Verification: specialskill.id/sertifikat.",
      images: ["/images/course_4.jpg"],
      link: "https://specialskill.id/sertifikat",
    },
  ],

  languages: [
    "Mari Bekerja Sama",
    "Let's Work Together",
    "一緒に働こう",
  ],
} as const;
