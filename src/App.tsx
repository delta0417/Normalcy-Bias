import { useEffect } from "react";
import Exhibition from "./sites/page";
import "./sites/layout.css";

const basePath = new URL(import.meta.env.BASE_URL, window.location.origin).pathname;
const exhibitionPath = `${basePath}page/`;

export default function App() {
  const pathname = window.location.pathname;
  const path = pathname === basePath.slice(0, -1)
    ? "/"
    : pathname.startsWith(basePath)
      ? `/${pathname.slice(basePath.length).replace(/\/+$/, "")}`
      : pathname;

  useEffect(() => {
    if (path === "/") {
      const { search, hash } = window.location;
      window.history.replaceState(window.history.state, "", `${exhibitionPath}${search}${hash}`);
    }
  }, [path]);

  if (path === "/" || path === "/page") return <Exhibition />;

  return (
    <main className="grid min-h-dvh place-content-center gap-4 px-6 text-center">
      <h1 className="text-3xl">Page not found</h1>
      <a className="grid min-h-11 place-items-center underline" href={exhibitionPath}>View exhibition</a>
    </main>
  );
}
