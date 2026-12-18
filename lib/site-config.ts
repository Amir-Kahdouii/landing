import featuredVideosData from "@/data/featured-videos.json";

export interface CtaAction {
  label: string;
  href: string;
  icon?: string;
  description?: string;
}

export interface SocialChannelConfig {
  url: string;
  handle: string;
  label: string;
  channelId?: string;
  stat?: string;
  description?: string;
}

export interface FeaturedVideoConfig {
  id: string;
  videoId?: string;
  title: string;
  description: string;
  youtubeUrl: string;
  embedUrl?: string;
  thumbnailUrl: string;
  duration: string;
  tag: string;
}

export interface SiteConfig {
  name: string;
  heroName?: string;
  title: string;
  pageTitle?: string;
  headline: string;
  bio: string;
  siteUrl: string;
  avatar: {
    src: string;
    alt: string;
    fallbackText?: string;
  };
  ogImage: string;
  primaryCta: CtaAction;
  secondaryCta: CtaAction;
  socials: {
    youtube: SocialChannelConfig;
    telegram: SocialChannelConfig;
    linkedin: SocialChannelConfig;
    instagram?: SocialChannelConfig;
    github?: SocialChannelConfig;
  };
  featuredVideos?: FeaturedVideoConfig[];
  about?: {
    heading: string;
    paragraphs: string[];
    focusAreas?: string[];
  };
  footer?: {
    copyright: string;
    contactEmail?: string;
    links: Array<{ label: string; href: string; icon?: string }>;
  };
}

function parseJsonEnv<T>(value: string | undefined, fallback: T): T {
  if (!value || typeof value !== "string" || value.trim() === "") {
    return fallback;
  }
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

const rawFeaturedVideos = (featuredVideosData || []) as FeaturedVideoConfig[];
const loadedFeaturedVideos: FeaturedVideoConfig[] | undefined =
  Array.isArray(rawFeaturedVideos) && rawFeaturedVideos.length > 0 ? rawFeaturedVideos : undefined;

const defaultAboutParagraphs = [
  "من امیرم، مهندس نرم‌افزار. وقتی کسی می‌گه «یه پنل می‌خوایم»، اول ازش می‌خوام نشونم بده امروز چطور کارش رو انجام می‌ده. گاهی مشکل اصلی اینه که برای پیگیری یک سفارش باید بین چند تا ابزار جابه‌جا بشه.",
  "از همین‌جا شروع می‌کنیم. با هم مشخص می‌کنیم کدوم بخش بیشترین وقت تیم رو می‌گیره و اول همون رو می‌سازم. بعد با سفارش‌های واقعی امتحانش می‌کنیم و می‌بینیم قدم بعدی چیه.",
];

const defaultFocusAreas = ["توسعه وب", "معماری نرم‌افزار", "هوش مصنوعی"];

export function getSiteConfig(): SiteConfig {
  const name = process.env.NEXT_PUBLIC_SITE_NAME || "امیر کهدویی";
  const title = process.env.NEXT_PUBLIC_SITE_TITLE || "Software Engineer";
  const pageTitle = process.env.NEXT_PUBLIC_PAGE_TITLE || `${name} | ${title}`;
  const headline = process.env.NEXT_PUBLIC_SITE_HEADLINE || "طراحی و توسعه نرم‌افزار برای کسب‌وکارها";
  const bio =
    process.env.NEXT_PUBLIC_SITE_BIO ||
    "برای کسب‌وکارها وب‌اپلیکیشن می‌سازم و کارهای تکراری تیم‌ها رو خودکار می‌کنم.";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://amirkahdouii.com";
  const avatarSrc = process.env.NEXT_PUBLIC_AVATAR_SRC || "/amir-portrait.webp";
  const avatarAlt = process.env.NEXT_PUBLIC_AVATAR_ALT || `تصویر پرتره ${name}`;
  const avatarFallback =
    process.env.NEXT_PUBLIC_AVATAR_FALLBACK ||
    name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("") ||
    "اک";

  const ogImage = process.env.NEXT_PUBLIC_OG_IMAGE || "/og-image.png";

  const youtubeUrl = process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://youtube.com/@amirkahdouii";
  const youtubeHandle = process.env.NEXT_PUBLIC_YOUTUBE_HANDLE || "@amirkahdouii";
  const youtubeChannelId = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || "UC41IeMVmX2vUWKENtGb7ewQ";
  const youtubeLabel = process.env.NEXT_PUBLIC_YOUTUBE_LABEL || "یوتیوب";
  const youtubeStat = process.env.NEXT_PUBLIC_YOUTUBE_STAT || "آموزش";
  const youtubeDesc =
    process.env.NEXT_PUBLIC_YOUTUBE_DESC ||
    "در ویدیوها با مثال‌های واقعی سراغ مهندسی نرم‌افزار و هوش مصنوعی می‌رم.";

  const telegramUrl = process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/amirkahdouii";
  const telegramHandle = process.env.NEXT_PUBLIC_TELEGRAM_HANDLE || "@amirkahdouii";
  const telegramLabel = process.env.NEXT_PUBLIC_TELEGRAM_LABEL || "تلگرام";
  const telegramStat = process.env.NEXT_PUBLIC_TELEGRAM_STAT || "یادداشت‌ها";
  const telegramDesc =
    process.env.NEXT_PUBLIC_TELEGRAM_DESC ||
    "اینجا از چیزهایی می‌نویسم که موقع کار یاد می‌گیرم و لینک منابع رو می‌ذارم.";

  const instagramHandle = process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || telegramHandle;
  const instagramUrl =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    `https://www.instagram.com/${instagramHandle.replace(/^@/, "")}/`;

  const linkedinUrl =
    process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/in/amir-mahdi-kahdouii";
  const linkedinHandle = process.env.NEXT_PUBLIC_LINKEDIN_HANDLE || "in/amir-mahdi-kahdouii";
  const linkedinLabel = process.env.NEXT_PUBLIC_LINKEDIN_LABEL || "لینکدین";
  const linkedinStat = process.env.NEXT_PUBLIC_LINKEDIN_STAT || "همکاری";
  const linkedinDesc =
    process.env.NEXT_PUBLIC_LINKEDIN_DESC || "برای صحبت درباره‌ی پروژه می‌تونید همین‌جا بهم پیام بدید.";

  const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/amir-kahdouii";
  const githubHandle = process.env.NEXT_PUBLIC_GITHUB_HANDLE || "amir-kahdouii";
  const githubLabel = process.env.NEXT_PUBLIC_GITHUB_LABEL || "گیت‌هاب";
  const githubStat = process.env.NEXT_PUBLIC_GITHUB_STAT || "کد";
  const githubDesc =
    process.env.NEXT_PUBLIC_GITHUB_DESC || "کد پروژه‌های عمومی و مثال‌های آموزشی رو اینجا می‌ذارم.";

  const primaryCta: CtaAction = {
    label: process.env.NEXT_PUBLIC_PRIMARY_CTA_LABEL || "کانال یوتیوب",
    href: process.env.NEXT_PUBLIC_PRIMARY_CTA_URL || youtubeUrl,
    icon: process.env.NEXT_PUBLIC_PRIMARY_CTA_ICON || "youtube",
    description: process.env.NEXT_PUBLIC_PRIMARY_CTA_DESC || "ویدیوهای مهندسی نرم‌افزار و هوش مصنوعی",
  };

  const secondaryCta: CtaAction = {
    label: process.env.NEXT_PUBLIC_SECONDARY_CTA_LABEL || "کانال تلگرام",
    href: process.env.NEXT_PUBLIC_SECONDARY_CTA_URL || telegramUrl,
    icon: process.env.NEXT_PUBLIC_SECONDARY_CTA_ICON || "send",
    description: process.env.NEXT_PUBLIC_SECONDARY_CTA_DESC || "یادداشت‌ها و منابع برنامه‌نویسی",
  };

  const featuredVideos = loadedFeaturedVideos;

  const aboutHeading = process.env.NEXT_PUBLIC_ABOUT_HEADING || "درباره من";
  const aboutParagraphs = parseJsonEnv<string[]>(
    process.env.NEXT_PUBLIC_ABOUT_PARAGRAPHS_JSON,
    defaultAboutParagraphs,
  );
  const aboutFocusAreas = parseJsonEnv<string[]>(
    process.env.NEXT_PUBLIC_ABOUT_FOCUS_AREAS_JSON,
    defaultFocusAreas,
  );

  const copyright = process.env.NEXT_PUBLIC_FOOTER_COPYRIGHT || `تمامی حقوق برای ${name} محفوظ است.`;
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@amirkahdouii.com";

  return {
    name,
    heroName: process.env.NEXT_PUBLIC_HERO_NAME || (name === "امیر کهدویی" ? "Amir Kahdouii" : name),
    title,
    pageTitle,
    headline,
    bio,
    siteUrl,
    avatar: {
      src: avatarSrc,
      alt: avatarAlt,
      fallbackText: avatarFallback,
    },
    ogImage,
    primaryCta,
    secondaryCta,
    socials: {
      youtube: {
        url: youtubeUrl,
        handle: youtubeHandle,
        channelId: youtubeChannelId,
        label: youtubeLabel,
        stat: youtubeStat,
        description: youtubeDesc,
      },
      telegram: {
        url: telegramUrl,
        handle: telegramHandle,
        label: telegramLabel,
        stat: telegramStat,
        description: telegramDesc,
      },
      instagram: {
        url: instagramUrl,
        handle: instagramHandle,
        label: process.env.NEXT_PUBLIC_INSTAGRAM_LABEL || "اینستاگرام",
        stat: process.env.NEXT_PUBLIC_INSTAGRAM_STAT || "ریلز",
        description:
          process.env.NEXT_PUBLIC_INSTAGRAM_DESC ||
          "توی ویدیوهای کوتاه، ابزارهایی رو نشون می‌دم که برای برنامه‌نویسی امتحان می‌کنم.",
      },
      linkedin: {
        url: linkedinUrl,
        handle: linkedinHandle,
        label: linkedinLabel,
        stat: linkedinStat,
        description: linkedinDesc,
      },
      github: {
        url: githubUrl,
        handle: githubHandle,
        label: githubLabel,
        stat: githubStat,
        description: githubDesc,
      },
    },
    featuredVideos,
    about: {
      heading: aboutHeading,
      paragraphs: aboutParagraphs,
      focusAreas: aboutFocusAreas,
    },
    footer: {
      copyright,
      contactEmail,
      links: [
        { label: "یوتیوب", href: youtubeUrl, icon: "youtube" },
        { label: "تلگرام", href: telegramUrl, icon: "telegram" },
        {
          label: process.env.NEXT_PUBLIC_INSTAGRAM_LABEL || "اینستاگرام",
          href: instagramUrl,
          icon: "instagram",
        },
        { label: "لینکدین", href: linkedinUrl, icon: "linkedin" },
        { label: "گیت‌هاب", href: githubUrl, icon: "github" },
      ],
    },
  };
}

export const siteConfig: SiteConfig = getSiteConfig();
