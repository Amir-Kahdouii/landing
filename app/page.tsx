import Image from "next/image";
import { Plus } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { SocialGrid } from "@/components/social-grid";
import { FeaturedVideos } from "@/components/featured-videos";
import { AboutSection } from "@/components/about-section";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/lib/site-config";
import { publicAsset } from "@/lib/utils";

const services = [
  [
    "ساخت وب‌اپلیکیشن",
    "برای فروشگاه یا تیم شما پنلی می‌سازم که بتونید سفارش‌ها، اطلاعات مشتری و وضعیت هر درخواست رو یک‌جا ببینید.",
  ],
  [
    "اتوماسیون",
    "ابزارهایی رو که استفاده می‌کنید به هم وصل می‌کنم. مثلاً با ثبت سفارش، اطلاعاتش وارد سیستم فروش می‌شه و تیم ارسال هم خبردار می‌شه.",
  ],
  [
    "دستیار هوش مصنوعی",
    "دستیاری می‌سازم که از روی اطلاعات محصولات شما به سؤال‌های مشتری جواب بده و سؤال‌هایی رو که جوابشون مشخص نیست به تیم پشتیبانی بسپره.",
  ],
];

export default function Home() {
  return (
    <main dir="rtl" lang="fa">
      <a href="#services" className="skip-link">
        رفتن به محتوای اصلی
      </a>
      <HeroSection config={siteConfig} />
      <div className="content">
        <section id="services" className="block-section split">
          <div>
            <h2>چه کمکی ازم برمیاد؟</h2>
            <Image
              src={publicAsset("/layers.webp")}
              alt=""
              width={750}
              height={750}
              className="layers"
            />
          </div>
          <div className="services-list">
            {services.map(([name, detail], i) => (
              <details key={name} open={i === 0}>
                <summary>
                  {name}
                  <Plus size={22} />
                </summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </section>
        <FeaturedVideos config={siteConfig} />
        <SocialGrid config={siteConfig} />
        <AboutSection config={siteConfig} />
        <Contact email={siteConfig.footer?.contactEmail} linkedin={siteConfig.socials.linkedin.url} />
        <Footer config={siteConfig} />
      </div>
    </main>
  );
}
