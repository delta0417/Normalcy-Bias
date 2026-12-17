"use client";
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void): () => void {
  window.addEventListener("resize", onChange);
  const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(onChange);
  observer?.observe(document.documentElement);
  return () => {
    window.removeEventListener("resize", onChange);
    observer?.disconnect();
  };
}

function getWidth(): number {
  return document.documentElement.clientWidth;
}

function getServerWidth(): number {
  return 1920;
}

function getCompact(): boolean {
  return window.matchMedia("(max-width: 767px)").matches;
}

export function useActiveBreakpoint(): { width: number; compact: boolean } {
  const width = useSyncExternalStore(subscribe, getWidth, getServerWidth);
  const compact = useSyncExternalStore(subscribe, getCompact, () => false);
  return { width, compact };
}
