import { SiteConfig, siteConfig as defaultSiteConfig } from "@/lib/site-config";

export interface AboutSectionProps {
  config?: SiteConfig;
  className?: string;
}

export function AboutSection({ config = defaultSiteConfig, className = "" }: AboutSectionProps) {
  const about = config.about;
  if (!about?.paragraphs?.length) return null;

  return (
    <section id="about" aria-label="درباره من" className={`block-section split ${className}`}>
      <h2>{about.heading}</h2>
      <div>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {!!about.focusAreas?.length && (
          <ul className="focus-areas">
            {about.focusAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
