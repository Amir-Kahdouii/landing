"use client";

import { useState } from "react";
import { Check, Copy, Mail, ArrowUpLeft } from "lucide-react";

export function Contact({ email, linkedin }: { email?: string; linkedin: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  async function copyEmail() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }
  return (
    <section id="contact" className="contact">
      <h2>چه پروژه‌ای در ذهن دارید؟</h2>
      <p>
        برام بنویسید الان کار چطور پیش می‌ره و دوست دارید چه چیزی تغییر کنه. اگه زمان مشخصی برای تحویل
        دارید، اون رو هم بگید.
      </p>
      <div className="contact-actions">
        {email && (
          <div className="email">
            <a href={`mailto:${email}?subject=${encodeURIComponent("گفت‌وگو درباره پروژه")}`}>
              <Mail size={20} />
              <bdi>{email}</bdi>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={status === "copied" ? "آدرس ایمیل کپی شد" : "کپی آدرس ایمیل"}
              title="کپی آدرس ایمیل"
            >
              {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
        )}
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          پیام در لینکدین <ArrowUpLeft size={19} />
        </a>
      </div>
      <span role="status">{status === "error" && "آدرس ایمیل رو انتخاب و کپی کنید."}</span>
    </section>
  );
}
