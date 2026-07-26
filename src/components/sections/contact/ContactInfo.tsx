import { Mail, Phone, MapPin } from "lucide-react";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/data/social";

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-5">
        <a
          href={`mailto:${CONTACT_INFO.email}`}
          className="magic-border border-border bg-surface text-text-muted duration-base ease-editorial hover:border-border-strong hover:text-text-primary flex items-center gap-4 rounded-sm border p-4 text-sm transition-all hover:scale-[1.02]"
        >
          <Mail size={18} strokeWidth={1.5} className="text-accent" />
          {CONTACT_INFO.email}
        </a>
        <a
          href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, "")}`}
          className="magic-border border-border bg-surface text-text-muted duration-base ease-editorial hover:border-border-strong hover:text-text-primary flex items-center gap-4 rounded-sm border p-4 text-sm transition-all hover:scale-[1.02]"
        >
          <Phone size={18} strokeWidth={1.5} className="text-accent" />
          {CONTACT_INFO.phone}
        </a>
        <div className="border-border bg-surface text-text-muted flex items-center gap-4 rounded-sm border p-4 text-sm">
          <MapPin size={18} strokeWidth={1.5} className="text-accent" />
          {CONTACT_INFO.location}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-accent text-xs font-medium tracking-[0.28em] uppercase">Connect</h3>
        <div className="flex flex-wrap gap-3">
          {SOCIAL_LINKS.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="magic-border border-border-strong bg-surface text-text-primary duration-base ease-editorial hover:border-accent hover:text-accent flex h-12 w-12 items-center justify-center rounded-full border transition-all hover:scale-[1.08]"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
