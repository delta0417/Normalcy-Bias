import { useEffect, useRef, useState } from "react";

export function useVariant() {
  const [active, setActive] = useState(false);
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element || active) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setActive(true);
      return;
    }

    let revealTimer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      revealTimer = window.setTimeout(() => setActive(true), 400);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearTimeout(revealTimer);
    };
  }, [active]);

  return [active, {
    ref: section,
    tabIndex: 0,
    onFocus() {
      setActive(true);
    },
  }] as const;
}

export function SiteImage({ alt, src, className }: {
  alt: string;
  src: string;
  className: string;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className={`${className} grid place-items-center bg-neutral-900 p-2 text-center text-sm text-white`}>
      {alt}
    </span>
  ) : (
    <img alt={alt} className={className} src={src} onError={() => setFailed(true)} />
  );
}
