import { ArrowUpLeft } from "lucide-react";
import { SiteConfig, siteConfig as defaultSiteConfig } from "@/lib/site-config";
import { socialIcons } from "./icons";

export interface SocialGridProps {
  config?: SiteConfig;
  className?: string;
  showGithub?: boolean;
}

export function SocialGrid({
  config = defaultSiteConfig,
  className = "",
  showGithub = true,
}: SocialGridProps) {
  return (
    <section
      id="socials"
      aria-label="کانال‌ها و شبکه‌های اجتماعی"
      className={`block-section ${className}`}
    >
      <h2>شبکه‌های اجتماعی</h2>
      <ul className="networks">
        {(["instagram", "telegram", "youtube", "linkedin", "github"] as const).map((key) => {
          const channel = config.socials[key];
          if (!channel || (key === "github" && !showGithub)) return null;
          const Icon = socialIcons[key];
          return (
            <li key={key}>
              <a href={channel.url} target="_blank" rel="noopener noreferrer">
                <Icon />
                <strong>{channel.label}</strong>
                <span>{channel.stat}</span>
                <p>{channel.description}</p>
                <bdi dir="ltr">{channel.handle}</bdi>
                <ArrowUpLeft size={20} />
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
