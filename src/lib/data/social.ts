import type { ComponentType, SVGProps } from "react";
import { LinkedInIcon, GithubIcon } from "@/components/ui/icons";

export type SocialLink = {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", icon: LinkedInIcon, href: "https://www.linkedin.com/in/iamcsuman/" },
  { label: "GitHub", icon: GithubIcon, href: "https://github.com/suman-chatterjee-in/" },
];

export const CONTACT_INFO = {
  email: "hello@sumanchatterjee.com",
  phone: "+91 92298 54179",
  location: "Bhubaneswar, Odisha 751030",
};
