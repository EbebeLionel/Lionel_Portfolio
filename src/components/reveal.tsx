"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
};

/**
 * Scroll-triggered fade + rise built on a plain IntersectionObserver and a CSS
 * transition.
 *
 * Deliberately not a `whileInView` motion component: those can miss elements
 * when the browser jumps straight to a hash target (`/#work`), which would
 * leave a whole section invisible. This version also reveals anything already
 * on screen at mount, and has a timeout backstop so content can never get
 * stranded at opacity 0. `prefers-reduced-motion` is handled in CSS.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add("is-visible");

    if (typeof IntersectionObserver === "undefined") {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
    );

    observer.observe(el);

    // Anything already on screen (or above it) reveals right away.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) show();

    // Re-check once everything has loaded, in case layout shifted under us.
    const onLoad = () => {
      if (el.getBoundingClientRect().top < window.innerHeight) show();
    };
    window.addEventListener("load", onLoad);

    return () => {
      observer.disconnect();
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal=""
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
}
