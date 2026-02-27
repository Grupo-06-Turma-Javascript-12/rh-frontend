import type { Page } from "../types";

interface NavbarProps {
  page: Page;
  scrolled: boolean;
  onNavigate: (p: Page) => void;
}

export const Navbar = ({ page, scrolled, onNavigate }: NavbarProps) => {
  const navBtnBase =
    "relative text-base font-medium tracking-wide transition-colors duration-200 bg-transparent border-none cursor-pointer " +
    "after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:bg-blue-400 " +
    "after:transition-all after:duration-300";

  const activeClass = "after:w-full";
  const inactiveClass = "after:w-0 hover:after:w-full";
  const lightText = "text-white hover:text-blue-200";
  const darkText = "text-slate-700 hover:text-blue-600";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md border-b border-slate-200"
          : "bg-blue-900/95 backdrop-blur-sm border-b border-blue-800"
      }`}
    >
      <div className="max-w-6xl mx-auto px-8 flex items-center justify-between h-20">

        {/* Brand */}
        <button
          onClick={() => onNavigate("home")}
          className={`text-3xl font-black tracking-tight transition-colors duration-300 bg-transparent border-none cursor-pointer ${
            scrolled ? "text-slate-800" : "text-white"
          }`}
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          elevate<span className="text-blue-500">.</span>
        </button>

        {/* Links */}
        <div className="flex items-center gap-10">
          <button
            onClick={() => onNavigate("home")}
            className={`${navBtnBase} ${page === "home" ? activeClass : inactiveClass} ${scrolled ? darkText : lightText}`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate("sobre")}
            className={`${navBtnBase} ${page === "sobre" ? activeClass : inactiveClass} ${scrolled ? darkText : lightText}`}
          >
            Sobre nós
          </button>
        </div>

      </div>
    </nav>
  );
};