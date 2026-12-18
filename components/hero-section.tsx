import Image from "next/image";
import { ArrowDown, ArrowUpLeft } from "lucide-react";
import { SiteConfig, siteConfig as defaultSiteConfig } from "@/lib/site-config";
import { publicAsset } from "@/lib/utils";
import { HeroMenu } from "./hero-menu";
import { socialIcons } from "./icons";

export interface HeroSectionProps {
  config?: SiteConfig;
  className?: string;
}

export function HeroSection({ config = defaultSiteConfig, className = "" }: HeroSectionProps) {
  const heroName = config.heroName?.trim() || config.name;
  const [given, ...family] = heroName.split(/\s+/);
  const links = [
    { ...config.socials.instagram, Icon: socialIcons.instagram },
    { ...config.secondaryCta, Icon: socialIcons.telegram },
    { ...config.primaryCta, Icon: socialIcons.youtube },
    { ...config.socials.linkedin, Icon: socialIcons.linkedin },
    { ...config.socials.github, Icon: socialIcons.github },
  ];
  return (
    <section id="home" aria-label="بخش معرفی اصلی" className={`hero ${className}`}>
      <div className="poster">
        <HeroMenu videos={!!config.featuredVideos?.length} about={!!config.about?.paragraphs.length} />
        <div className="availability">آماده برای همکاری</div>
        <Image
          className="code-art"
          loading="eager"
          alt=""
          src={publicAsset("/code.webp")}
          width={520}
          height={390}
        />
        <h1 className="hero-name" dir="auto" translate="no" aria-label={heroName}>
          <span>{given}</span> <span>{family.join(" ")}</span>
        </h1>
        <Image
          className="portrait"
          src={publicAsset(config.avatar.src)}
          alt={config.avatar.alt}
          width={1086}
          height={1448}
          preload
          unoptimized
        />
        <p className="occupation" translate="no" dir="auto">
          {config.title}
        </p>
        <div className="hero-socials" dir="ltr">
          {links.map(({ Icon, ...link }) => {
            const url = "href" in link ? link.href : link.url;
            return (
              url && (
                <a
                  key={url}
                  href={url}
                  aria-label={link.label}
                  title={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon />
                </a>
              )
            );
          })}
        </div>
        <div className="hero-intro">
          <p>{config.bio}</p>
          <a className="gold-button" href="#contact">
            گفت‌وگو درباره پروژه <ArrowUpLeft size={21} />
          </a>
        </div>
        <a className="scroll-link" href="#services" aria-label="رفتن به خدمات">
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
