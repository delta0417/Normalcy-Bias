import Home from "./sites/home";
import Exhibition from "./sites/page";
import "./sites/layout.css";

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return <Home />;
  if (path === "/page") return <Exhibition />;

  return (
    <main className="grid min-h-dvh place-content-center gap-4 px-6 text-center">
      <h1 className="text-3xl">Page not found</h1>
      <a className="grid min-h-11 place-items-center underline" href="/">Home</a>
    </main>
  );
}
