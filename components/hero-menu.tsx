"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, Menu, X } from "lucide-react";

export function HeroMenu({ videos, about }: { videos: boolean; about: boolean }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }
  return (
    <nav
      ref={nav}
      className="hero-menu"
      aria-label="منوی اصلی"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-items"
        ref={toggle}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={21} /> : <Menu size={21} />} منو
      </button>
      <div id="menu-items" data-open={open}>
        <div>
          <a onClick={close} href="#home">
            خانه
          </a>
          <a onClick={close} href="#services">
            خدمات
          </a>
          {videos && (
            <a onClick={close} href="#videos">
              ویدیوها
            </a>
          )}
        </div>
        <div>
          <a onClick={close} href="#socials">
            شبکه‌های اجتماعی
          </a>
          {about && (
            <a onClick={close} href="#about">
              درباره من
            </a>
          )}
          <a onClick={close} href="#contact">
            تماس با من <ArrowUpLeft size={18} />
          </a>
        </div>
      </div>
      <a href="#contact" onClick={close}>
        تماس <ArrowUpLeft size={18} />
      </a>
    </nav>
  );
}
