import { useEffect, useRef, useState } from "react";

export function useVariant(delay: number) {
  const [active, setActive] = useState(false);
  const pointer = useRef(false);
  const focused = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  function reveal() {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(true), delay);
  }

  function reset() {
    if (pointer.current || focused.current) return;
    window.clearTimeout(timer.current);
    setActive(false);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return [active, {
    tabIndex: 0,
    onPointerEnter(event: React.PointerEvent) {
      if (event.pointerType === "touch") return;
      pointer.current = true;
      reveal();
    },
    onPointerLeave(event: React.PointerEvent) {
      if (event.pointerType === "touch") return;
      pointer.current = false;
      reset();
    },
    onPointerDown(event: React.PointerEvent<HTMLElement>) {
      if (event.pointerType !== "touch") return;
      if (document.activeElement === event.currentTarget) {
        event.preventDefault();
        event.currentTarget.blur();
      } else {
        event.currentTarget.focus({ preventScroll: true });
      }
    },
    onFocus() {
      focused.current = true;
      reveal();
    },
    onBlur() {
      focused.current = false;
      reset();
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
