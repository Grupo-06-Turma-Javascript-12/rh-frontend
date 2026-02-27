import type { Page } from "../types";

interface FooterProps {
  onNavigate: (p: Page) => void;
}

export const Footer = ({ onNavigate }: FooterProps) => (
  <footer className="bg-zinc-900 text-zinc-400 py-10 px-6">
    <div className="max-w-6xl mx-auto">

      {/* Linha principal */}
      <div className="flex flex-wrap justify-between gap-10 pb-8 border-b border-zinc-800 mb-6">

        {/* Brand + tagline */}
        <div className="flex flex-col gap-2">
          <span
            className="text-white text-2xl font-black"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            elevate<span className="text-blue-500">.</span>
          </span>
          <p className="text-zinc-500 text-xs max-w-[200px] leading-relaxed">
            Elevando negócios com estratégia, tecnologia e propósito.
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-zinc-600 tracking-[0.15em] uppercase mb-1">
            Navegação
          </p>
          {(["Home", "Sobre nós", "Serviços"] as const).map((l) => (
            <button
              key={l}
              onClick={() =>
                onNavigate(
                  l === "Home" ? "home" : l === "Sobre nós" ? "sobre" : "servicos"
                )
              }
              className="text-sm text-left hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer"
            >
              {l}
            </button>
          ))}
        </div>

        {/* Contato */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-zinc-600 tracking-[0.15em] uppercase mb-1">
            Contato
          </p>
          <a
            href="mailto:grupo06turmajavascript12@gmail.com"
            className="flex items-center gap-2 text-sm hover:text-white transition-colors duration-200"
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            grupo06turmajavascript12@gmail.com
          </a>
          <div className="flex items-center gap-2 text-sm">
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Recife, PE
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-wrap justify-between items-center gap-3">
        <p className="text-xs text-zinc-600">
          © elevate. {new Date().getFullYear()} — Todos os direitos reservados.
        </p>
        <p className="text-xs text-zinc-700">
          Feito com 💙 pelo Grupo 06 · Turma JavaScript 12
        </p>
      </div>

    </div>
  </footer>
);