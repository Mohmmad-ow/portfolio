import type { IconType } from "react-icons";
import {
  SiGo, SiPhp, SiLaravel, SiPython, SiFastapi, SiNodedotjs, SiExpress, SiOpenjdk,
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiHtml5, SiCss,
  SiPostgresql, SiMysql, SiMongodb, SiRedis, SiSqlite, SiFirebase,
  SiFlutter, SiExpo, SiElectron, SiWails,
  SiDocker, SiGit, SiNginx, SiPostman, SiFlydotio,
  SiGithub, SiTelegram, SiX, SiInstagram,
} from "react-icons/si";
import { LuLinkedin } from "react-icons/lu";

/* Non-translated content: links, tags and icons. Text lives in src/locales. */

export const profile = {
  email: "mohmmadbaqiro31@gmail.com",
  phones: ["+964 776 586 5436", "+964 782 204 7103"],
  github: "https://github.com/Mohmmad-ow",
};

export const socials: { label: string; href: string; icon: IconType }[] = [
  { label: "GitHub", href: profile.github, icon: SiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mohmmad-baqir-al-jabur-94570b226/", icon: LuLinkedin },
  { label: "Telegram", href: "https://t.me/LaDarty19", icon: SiTelegram },
  { label: "X", href: "https://x.com/baqir_mohm28874", icon: SiX },
  { label: "Instagram", href: "https://www.instagram.com/mohmmadbaqiro31/", icon: SiInstagram },
];

export const experienceTags: string[][] = [
  ["Go", "Laravel", "PostgreSQL", "MongoDB", "Redis", "JWT / JWKS"],
  ["Go", "React", "Wails", "RBAC"],
];

export type ProjectId =
  | "clinic" | "swiftscout" | "musicbox" | "hr"
  | "attendance" | "babilog" | "restaurant";

export type Project = {
  id: ProjectId;
  slug: string;          // shown as a path in the card header
  icon: IconType;        // main technology, drawn large in the header
  hue: number;           // oklch hue for the header glow
  tags: string[];
  repo?: string;         // omit when there is no public repository
  featured?: boolean;
  inProgress?: boolean;
};

export const projects: Project[] = [
  {
    id: "clinic", slug: "clinicmanager-iq", icon: SiFlutter, hue: 200, featured: true, inProgress: true,
    tags: ["Go", "Ent", "PostgreSQL", "Flutter", "SQLite", "Twilio", "Docker"],
  },
  {
    id: "swiftscout", slug: "swiftscout", icon: SiGo, hue: 150, featured: true,
    repo: "https://github.com/Mohmmad-ow/SwiftScout",
    tags: ["Go", "Chi", "OpenAPI", "Python", "FastAPI", "Gemini", "Whisper", "Redis", "MySQL", "React"],
  },
  {
    id: "musicbox", slug: "musicbox", icon: SiGo, hue: 300, featured: true,
    tags: ["Go", "Gorilla Mux", "Goroutines", "React Native"],
  },
  {
    id: "hr", slug: "employee-records", icon: SiWails, hue: 30, featured: true,
    repo: "https://github.com/Mohmmad-ow/backend",
    tags: ["Go", "Ent", "MySQL", "React", "Wails"],
  },
  {
    id: "attendance", slug: "feir-attendance", icon: SiPython, hue: 260,
    repo: "https://github.com/Mohmmad-ow/FEIR_API",
    tags: ["Python", "FastAPI", "OpenCV", "DeepFace", "React", "Electron"],
  },
  {
    id: "babilog", slug: "babilog", icon: SiReact, hue: 220,
    repo: "https://github.com/Mohmmad-ow/uni_blog",
    tags: ["React", "Node.js", "Express", "MySQL", "Firebase"],
  },
  {
    id: "restaurant", slug: "restaurant", icon: SiNodedotjs, hue: 120,
    repo: "https://github.com/Mohmmad-ow/resturant_prj",
    tags: ["Node.js", "Express", "MongoDB", "EJS"],
  },
];

export type SkillGroup = {
  key: "backend" | "frontend" | "data" | "mobile" | "devops";
  skills: { label: string; icon: IconType }[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: "backend",
    skills: [
      { label: "Go", icon: SiGo },
      { label: "Laravel", icon: SiLaravel },
      { label: "PHP", icon: SiPhp },
      { label: "Python", icon: SiPython },
      { label: "FastAPI", icon: SiFastapi },
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Express", icon: SiExpress },
      { label: "Java", icon: SiOpenjdk },
    ],
  },
  {
    key: "data",
    skills: [
      { label: "PostgreSQL", icon: SiPostgresql },
      { label: "MySQL", icon: SiMysql },
      { label: "MongoDB", icon: SiMongodb },
      { label: "Redis", icon: SiRedis },
      { label: "SQLite", icon: SiSqlite },
      { label: "Firebase", icon: SiFirebase },
    ],
  },
  {
    key: "frontend",
    skills: [
      { label: "React", icon: SiReact },
      { label: "TypeScript", icon: SiTypescript },
      { label: "JavaScript", icon: SiJavascript },
      { label: "Tailwind CSS", icon: SiTailwindcss },
      { label: "HTML", icon: SiHtml5 },
      { label: "CSS", icon: SiCss },
    ],
  },
  {
    key: "mobile",
    skills: [
      { label: "Flutter", icon: SiFlutter },
      { label: "React Native", icon: SiReact },
      { label: "Expo", icon: SiExpo },
      { label: "Electron", icon: SiElectron },
      { label: "Wails", icon: SiWails },
    ],
  },
  {
    key: "devops",
    skills: [
      { label: "Docker", icon: SiDocker },
      { label: "Git", icon: SiGit },
      { label: "Nginx", icon: SiNginx },
      { label: "Postman", icon: SiPostman },
      { label: "Fly.io", icon: SiFlydotio },
    ],
  },
];
