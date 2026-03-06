"use client";

import { useEffect, useState } from "react";

const TEXTS = ["VK3", "ALL FOR THE FAM", "STUDIO NAGRAN"];

export default function AnimatedHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % TEXTS.length);
    }, 2000);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-40 w-full overflow-hidden text-center">
      {TEXTS.map((text, i) => (
        <h1
          key={text}
          className={[
            "absolute inset-0 flex items-center justify-center",
            "text-white font-black uppercase tracking-[0.25em]",
            "text-5xl sm:text-7xl md:text-8xl",
            "drop-shadow-[0_6px_40px_rgba(0,0,0,0.95)]",
            "transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]",
            i === index
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-10 scale-95",
          ].join(" ")}
        >
          {text}
        </h1>
      ))}
    </div>
  );
}
