import type { ComponentType, SVGProps } from "react";
import { LinkedInIcon, WhatsAppIcon } from "@/components/ui/icons";

export type SocialLink = {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  href: string;
};

export const CONTACT_INFO = {
  email: "hello@sumanchatterjee.in",
  phone: "+91 92298 54178",
  location: "Bhubaneswar, Odisha 751030",
};

const whatsappNumber = CONTACT_INFO.phone.replace(/[^\d]/g, "");

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", icon: LinkedInIcon, href: "https://www.linkedin.com/in/iamcsuman/" },
  { label: "WhatsApp", icon: WhatsAppIcon, href: `https://wa.me/${whatsappNumber}` },
];
