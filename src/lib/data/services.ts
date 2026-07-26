import type { LucideIcon } from "lucide-react";
import { Briefcase, Compass, FileText, Palette, PenTool, LayoutGrid } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "Business Consulting",
    title: "Business Consulting",
    description:
      "Strategic and operational guidance to improve processes, navigate digital transformation, and drive measurable business performance.",
    icon: Briefcase,
  },
  {
    slug: "Career Consulting",
    title: "Career Consulting",
    description:
      "Personalized career planning, interview coaching, and job search strategy to help you move confidently toward your next role.",
    icon: Compass,
  },
  {
    slug: "Professional Resume Writing",
    title: "Professional Resume Writing",
    description:
      "ATS-optimized resumes and LinkedIn profiles built to get past filters and in front of the people who make hiring decisions.",
    icon: FileText,
  },
  {
    slug: "Graphic & Brand Identity Design",
    title: "Graphic & Brand Identity Design",
    description:
      "Cohesive visual identities, from brand systems to marketing collateral, built to communicate credibility at a glance.",
    icon: Palette,
  },
  {
    slug: "Logo Design",
    title: "Logo Design",
    description:
      "Distinctive, versatile logo marks designed to hold up across every touchpoint, from a favicon to a storefront sign.",
    icon: PenTool,
  },
  {
    slug: "Website Design & Development",
    title: "Website Design & Development",
    description:
      "Modern, responsive websites that translate your brand into a fast, accessible, conversion-focused online presence.",
    icon: LayoutGrid,
  },
];
