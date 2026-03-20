export type Project = {
  title: string;
  description: string;
  category: string;
  tech: string[];
  previewLabel: string;
  previewDescription: string;
  repoUrl: string;
  demoUrl?: string;
};

export const siteConfig = {
  name: "Pedro Santos",
  role: "Network Engineer & Developer",
  location: "Lisbon, Portugal",
  url: "https://pjsantos.dev",
  avatarUrl: "https://avatars.githubusercontent.com/u/90897030?v=4",
  description:
    "Portfolio of Pedro Santos, a Lisbon-based network engineer and developer focused on networking, cybersecurity, distributed systems, and clean modern products.",
  bio: "Portuguese Computer Engineering graduate currently pursuing a Master's in Telecommunications and Computer Science Engineering.",
  currentRole: "Associate Connectivity & Network Engineer @ Capgemini Engineering",
  currentRoleShort: "Capgemini Engineering",
  education: "Master's in Telecommunications and Computer Science Engineering",
  heroSummary:
    "Pedro Santos builds across networking, cybersecurity, distributed systems, and modern web experiences, with a profile designed for recruiters, technical teams, and collaborators who value clarity as much as execution.",
  heroDetail:
    "Public work ranges from IoT labs to security tooling and frontend delivery, anchored by a strong interest in secure infrastructure and distributed architecture.",
  aboutPreview:
    "Pedro uses GitHub to document technical projects, academic work, networking experiments, and software exploration. The combination is important: it shows both infrastructure depth and the ability to ship user-facing work.",
  aboutDetail:
    "His current focus areas include networking, network security, cybersecurity, and distributed systems, while his broader engineering interests continue expanding through frontend projects, IoT environments, and practical learning labs.",
  socials: {
    github: "https://github.com/psantos19",
    linkedin: "https://www.linkedin.com/in/pedro-santos-b05076268/",
    twitterHandle: "@santossfse",
  },
} as const;

export const siteNavigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const profileHighlights = [
  {
    label: "Current focus",
    value: "Networking, network security, cybersecurity, and distributed systems.",
  },
  {
    label: "Based in",
    value: siteConfig.location,
  },
  {
    label: "Now doing",
    value: "Master's studies plus connectivity engineering at Capgemini Engineering.",
  },
] as const;

export const featuredProjects: Project[] = [
  {
    title: "Smart IoT Lab",
    category: "IoT & Automation",
    description:
      "A smart environment built with openHAB to simulate home automation, device orchestration, and connected-system behavior.",
    tech: ["openHAB", "IoT", "Automation"],
    previewLabel: "Smart Lab",
    previewDescription: "Connected devices, automation flows, and orchestration logic in one controlled environment.",
    repoUrl: "https://github.com/psantos19/openhab-4.1.0",
  },
  {
    title: "Anti-Ransomware App",
    category: "Cybersecurity",
    description:
      "A security-focused application designed to detect and prevent ransomware activity.",
    tech: ["Java", "Cybersecurity", "Threat Detection"],
    previewLabel: "Threat Shield",
    previewDescription: "Application-level protection with a clear defensive purpose and security-first framing.",
    repoUrl: "https://github.com/luissilva60/AntiRansomwareApp",
  },
  {
    title: "ADAD Frontend",
    category: "Distributed Systems",
    description:
      "A frontend application developed as part of a distributed applications architecture project.",
    tech: ["React", "JavaScript", "Distributed Systems"],
    previewLabel: "Distributed UI",
    previewDescription: "User-facing delivery shaped by architecture, collaboration, and multi-system thinking.",
    repoUrl: "https://github.com/luissilva60/ADAD-Front-end",
  },
];

export const skillGroups = [
  {
    title: "Core Engineering",
    description:
      "The technical domains that define Pedro's current direction and strongest interests.",
    items: ["Networking", "Network Security", "Cybersecurity", "Distributed Systems", "IoT"],
  },
  {
    title: "Programming",
    description:
      "Languages reflected across public repositories, labs, and academic delivery.",
    items: ["Python", "Java", "C", "JavaScript", "Bash"],
  },
  {
    title: "Frontend & Interfaces",
    description:
      "The product-facing side of the portfolio, used to present technical work with clarity.",
    items: ["React", "HTML", "CSS", "Responsive UI", "Clean Interaction Design"],
  },
] as const;
