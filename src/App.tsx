import { useState, useEffect } from "react";
import type { Page } from "./types";
import { Navbar, Footer } from "./components";
import { HomePage, SobrePage, ServicesPage } from "./pages";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = (p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-slate-100 min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        .anim-1 { animation: fadeUp 0.8s ease both; }
        .anim-2 { animation: fadeUp 0.8s 0.15s ease both; }
        .anim-3 { animation: fadeUp 0.8s 0.3s ease both; }
        .anim-4 { animation: fadeUp 0.8s 0.45s ease both; }
        .page-enter { animation: fadeIn 0.35s ease both; }
      `}</style>

      <Navbar page={page} scrolled={scrolled} onNavigate={navigate} />

      <div key={page} className="page-enter">
        {page === "home"     && <HomePage    onNavigate={navigate} />}
        {page === "sobre"    && <SobrePage   />}
        {page === "servicos" && <ServicesPage onBack={() => navigate("home")} />}
      </div>

      <Footer onNavigate={navigate} />
    </div>
  );
}
