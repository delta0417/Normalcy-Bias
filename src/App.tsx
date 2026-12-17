import { useEffect } from "react";
import Exhibition from "./sites/page";
import "./sites/layout.css";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";

  useEffect(() => {
    if (path === "/") {
      const { search, hash } = window.location;
      window.history.replaceState(window.history.state, "", `/page${search}${hash}`);
    }
  }, [path]);

  if (path === "/" || path === "/page") return <Exhibition />;

  return (
    <main className="grid min-h-dvh place-content-center gap-4 px-6 text-center">
      <h1 className="text-3xl">Page not found</h1>
      <a className="grid min-h-11 place-items-center underline" href="/page">View exhibition</a>
    </main>
  );
}
