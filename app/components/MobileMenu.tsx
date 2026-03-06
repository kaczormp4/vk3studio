"use client";

import { useEffect, useRef, useState } from "react";

type Item = { href: string; label: string };

export default function MobileMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);

      if (e.key === "Tab") {
        const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
          'a,button,[tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    setTimeout(
      () => panelRef.current?.querySelector<HTMLElement>("a")?.focus(),
      0,
    );

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      btnRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        onClick={() => setOpen(true)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/90 hover:bg-white/10"
        aria-label="Open menu"
        aria-expanded={open}
      >
        <span className="block h-4 w-5">
          <span className="block h-[2px] w-5 bg-white/90" />
          <span className="mt-[5px] block h-[2px] w-5 bg-white/70" />
          <span className="mt-[5px] block h-[2px] w-5 bg-white/50" />
        </span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[999]">
          {/* OVERLAY — przyciemnia stronę + pomaga czytelności */}
          <button
            className="absolute inset-0 bg-black/75 backdrop-blur-[2px]"
            aria-label="Close menu overlay"
            onClick={() => setOpen(false)}
          />

          {/* PANEL — solidne tło + blur + border + shadow */}
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            className="absolute right-0 top-0 h-full w-[86vw] max-w-sm
                       border-l border-white/15
                       bg-neutral-950/95
                       shadow-[-30px_0_60px_rgba(0,0,0,0.65)]
                       backdrop-blur-xl"
          >
            <div className="flex items-center justify-between px-5 pt-4 pb-2">
              <div className="text-sm font-semibold tracking-wide text-white/95">
                Menu
              </div>
              <button
                onClick={() => setOpen(false)}
                className="h-10 w-10 rounded-xl border border-white/15 bg-white/5 text-white/90 hover:bg-white/10"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            <nav className="h-[100dvh] p-2 bg-neutral-950/95">
              <ul className="flex flex-col gap-2">
                {items.map((it) => (
                  <li key={it.href}>
                    <a
                      href={it.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-3 py-3
                                 text-white/90
                                 bg-white/[0.03]
                                 hover:bg-white/[0.08]
                                 focus:outline-none focus:ring-2 focus:ring-white/25"
                    >
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto px-5 pb-6 pt-2 text-xs text-white/60">
              VK3 • ALL FOR THE FAM
            </div>
          </div>
        </div>
      )}
    </>
  );
}
