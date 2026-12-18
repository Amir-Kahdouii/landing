"use client";

import { useState, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { Play, X, ArrowUpLeft } from "lucide-react";
import { SiteConfig, siteConfig as defaultSiteConfig } from "@/lib/site-config";
import { publicAsset } from "@/lib/utils";
import { extractYouTubeVideoId } from "@/lib/youtube";

export interface FeaturedVideosProps {
  config?: SiteConfig;
  className?: string;
}

export function FeaturedVideos({ config = defaultSiteConfig, className = "" }: FeaturedVideosProps) {
  const videos = config.featuredVideos;
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const activeVideo = videos?.find((v) => v.id === activeVideoId);

  useLayoutEffect(() => {
    if (!activeVideo) return;
    const player = dialog.current;
    const trigger = document.activeElement;
    player?.showModal();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideoId(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      player?.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeVideo]);

  if (!videos?.length) return null;
  return (
    <section id="videos" aria-label="ویدیوهای برگزیده آموزشی" className={`block-section ${className}`}>
      <div className="section-header">
        <h2>ویدیوهای من</h2>
        <a href={config.socials.youtube.url} target="_blank" rel="noopener noreferrer">
          همه ویدیوها در یوتیوب <ArrowUpLeft size={19} />
        </a>
      </div>
      <div className="videos">
        {videos.map((video) => (
          <article key={video.id}>
            <button
              className="cover"
              onClick={() => setActiveVideoId(video.id)}
              aria-label={`پخش ویدیوی ${video.title}`}
            >
              <Image
                src={publicAsset(video.thumbnailUrl)}
                alt={video.title}
                width={640}
                height={360}
                unoptimized
                onError={(event) => {
                  event.currentTarget.hidden = true;
                }}
              />
              <Play size={50} fill="currentColor" />
              <span>{video.duration}</span>
            </button>
            <h3>{video.title}</h3>
            <p>{video.description}</p>
            <div>
              <span>{video.tag}</span>
              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`تماشا در یوتیوب — ${video.title}`}
              >
                تماشا در یوتیوب <ArrowUpLeft size={18} />
              </a>
            </div>
          </article>
        ))}
      </div>
      {activeVideo && (
        <dialog
          ref={dialog}
          onCancel={() => setActiveVideoId(null)}
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveVideoId(null);
          }}
        >
          <div>
            <button onClick={() => setActiveVideoId(null)} aria-label="بستن پلیر">
              <X />
            </button>
            <h3>{activeVideo.title}</h3>
          </div>
          <iframe
            src={`https://www.youtube.com/embed/${extractYouTubeVideoId(activeVideo.videoId || activeVideo.youtubeUrl)}?autoplay=1&rel=0`}
            title={activeVideo.title}
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a href={activeVideo.youtubeUrl} target="_blank" rel="noopener noreferrer">
            تماشا در یوتیوب <ArrowUpLeft size={18} />
          </a>
        </dialog>
      )}
    </section>
  );
}
