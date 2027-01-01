"use client";

import { useEffect, useRef, useState } from "react";

type InstagramPostEmbedsProps = {
  /** Full Instagram post permalinks — only official URLs supplied in site config */
  postUrls: readonly string[];
  profileUrl: string;
  handleLabel: string;
};

declare global {
  interface Window {
    instgrm?: { Embeds?: { process: () => void } };
  }
}

function loadEmbedScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.instgrm?.Embeds) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="//www.instagram.com/embed.js"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject());
      if (window.instgrm?.Embeds) resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = "//www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject();
    document.body.appendChild(script);
  });
}

export function InstagramPostEmbeds({
  postUrls,
  profileUrl,
  handleLabel,
}: InstagramPostEmbedsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || postUrls.length === 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [postUrls.length]);

  useEffect(() => {
    if (!visible || postUrls.length === 0) return;
    let cancelled = false;

    loadEmbedScript()
      .then(() => {
        if (!cancelled) window.instgrm?.Embeds?.process();
      })
      .catch(() => {
        /* embed script blocked — profile link card remains the fallback */
      });

    return () => {
      cancelled = true;
    };
  }, [visible, postUrls]);

  if (postUrls.length === 0) {
    return null;
  }

  return (
    <div ref={rootRef} className="instagram-embeds">
      <p className="text-sm text-stone-600">
        Recent posts from {handleLabel} on{" "}
        <a
          href={profileUrl}
          className="font-semibold text-amber-900 underline decoration-amber-400/50 underline-offset-2"
          rel="noopener noreferrer"
          target="_blank"
        >
          Instagram
        </a>
        . Metrics and imagery are served by Instagram.
      </p>
      <ul className="instagram-embeds__list">
        {postUrls.map((url) => (
          <li key={url} className="instagram-embeds__item">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={`${url.replace(/\/?$/, "/")}?utm_source=ig_embed&utm_campaign=loading`}
              data-instgrm-version="14"
              style={{
                background: "#fff",
                border: 0,
                borderRadius: 3,
                boxShadow: "0 0 1px rgba(0,0,0,0.5)",
                margin: 1,
                maxWidth: 540,
                minWidth: 326,
                padding: 0,
                width: "calc(100% - 2px)",
              }}
            >
              <a href={url} rel="noopener noreferrer" target="_blank">
                View this post on Instagram
              </a>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
}