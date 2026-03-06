"use client";

import { useEffect, useRef, useState } from "react";

type Source = { src: string; type: string };

export default function VideoHero({
  poster,
  sources,
  children,
}: {
  poster?: string;
  sources: Source[];
  children?: React.ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [saveData, setSaveData] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean };
      }
    ).connection;

    const update = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      setSaveData(!!connection?.saveData);
    };

    update();

    const handleChange = () => update();
    mediaQuery.addEventListener?.("change", handleChange);

    return () => {
      mediaQuery.removeEventListener?.("change", handleChange);
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (prefersReducedMotion || saveData) return;

    el.play().catch(() => {});
  }, [prefersReducedMotion, saveData]);

  return (
    <section className="relative isolate h-[100dvh] w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        autoPlay={!prefersReducedMotion && !saveData}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
      >
        {sources.map((s) => (
          <source key={s.src} src={s.src} type={s.type} />
        ))}
      </video>

      <div className="pointer-events-none absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        {children}
      </div>
    </section>
  );
}
