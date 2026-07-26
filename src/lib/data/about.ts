import type { LucideIcon } from "lucide-react";
import { Compass, TrendingUp, Target, Users, Sparkles, LineChart } from "lucide-react";

export type Principle = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const PRINCIPLES: Principle[] = [
  {
    icon: Compass,
    title: "Strategic Thinking",
    description:
      "Decisions are framed against long-term business and career trajectories, not quick fixes.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description: "Systems, resumes, and brands are iterated deliberately, never left static.",
  },
  {
    icon: Target,
    title: "Quality & Precision",
    description: "Attention to detail across strategy, copy, and pixels alike.",
  },
  {
    icon: Users,
    title: "Client-Focused Collaboration",
    description: "Outcomes are shaped together. Your context defines the priorities.",
  },
  {
    icon: Sparkles,
    title: "Innovation",
    description: "Modern methods and tools are applied where they genuinely improve the outcome.",
  },
  {
    icon: LineChart,
    title: "Measurable Results",
    description:
      "Success is defined in business results, career offers, and brand traction, not activity.",
  },
];

export type SkillGroup = {
  category: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Business Consulting",
    skills: [
      "Business Strategy",
      "Process Improvement",
      "Operations Consulting",
      "Digital Transformation",
      "Market Analysis",
      "Project Management",
    ],
  },
  {
    category: "Career Consulting",
    skills: [
      "ATS Resume Writing",
      "Resume Optimization",
      "LinkedIn Branding",
      "Interview Coaching",
      "Career Planning",
      "Job Search Strategy",
    ],
  },
  {
    category: "Creative Design",
    skills: [
      "Graphic Design",
      "Logo Design",
      "Brand Identity",
      "UI/UX Design",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Figma",
    ],
  },
  {
    category: "Web Design",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive Web Design",
      "WordPress",
      "Modern User Interface Design",
    ],
  },
];
