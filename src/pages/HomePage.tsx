import type { Page } from "../types";
import { ContactForm } from "../components";

interface HomePageProps {
  onNavigate: (p: Page) => void;
}

export const HomePage = ({ onNavigate }: HomePageProps) => (
  <>
    
    <section
      className="min-h-screen flex items-center relative overflow-hidden pt-16"
      style={{ background: "linear-gradient(140deg, #1e3a8a 0%, #1d4ed8 50%, #3b82f6 100%)" }}
    >
      <div className="absolute top-[-100px] right-[-60px] w-96 h-96 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute bottom-[-80px] left-[-80px] w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-blue-400/10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full py-20">
        <div className="max-w-2xl">
          <p className="anim-1 text-xs font-semibold text-blue-300 tracking-[0.2em] uppercase mb-6">
            Bem-vindo à elevate.
          </p>
          <h1
            className="anim-2 text-white font-black leading-tight mb-7"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(44px, 6.5vw, 80px)",
              letterSpacing: "-0.03em",
            }}
          >
            Eleve seu negócio
            <br />
            <span className="text-blue-300">ao próximo nível.</span>
          </h1>
          <p className="anim-3 text-blue-100 text-lg font-light leading-relaxed mb-10 max-w-lg">
            Soluções estratégicas que transformam ideias em resultados reais. Crescimento
            inteligente, tecnologia moderna e visão de futuro.
          </p>
          <div className="anim-4 flex gap-4 flex-wrap">
            <button
              onClick={() => onNavigate("servicos")}
              className="bg-white text-blue-900 font-semibold px-8 py-3.5 text-sm tracking-wide hover:bg-blue-50 transition-colors duration-200"
            >
              Explorar serviços
            </button>
            <button
              onClick={() => onNavigate("sobre")}
              className="border-2 border-white/50 text-white font-semibold px-8 py-3.5 text-sm tracking-wide hover:bg-white/10 transition-colors duration-200"
            >
              Sobre nós →
            </button>
          </div>
        </div>
      </div>
    </section>

   
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-blue-600 tracking-[0.2em] uppercase mb-4">
            O que oferecemos
          </p>
          <h2
            className="text-slate-900 font-bold"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(28px, 4vw, 44px)",
            }}
          >
            Feito para crescer com você
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "◆",
              title: "ESTRATÉGIA",
              desc: "Planejamento orientado a dados para decisões mais inteligentes e impacto mensurável no seu negócio.",
            },
            {
              icon: "●",
              title: "TECNOLOGIA",
              desc: "Soluções digitais modernas que escalam com o crescimento e as demandas da sua empresa.",
            },
            {
              icon: "▲",
              title: "CRESCIMENTO",
              desc: "Metodologias comprovadas para acelerar resultados e superar metas de forma consistente.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-10 bg-slate-50 shadow-2xl rounded-lg border border-slate-200 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-blue-600 text-xl mb-5">{item.icon}</div>
              <h3
                className="text-slate-800 text-xl font-bold mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    
    <section className="bg-slate-100 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-blue-600 tracking-[0.2em] uppercase mb-4">
            Sistema de RH
          </p>
          <h2
            className="text-slate-800 font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 44px)" }}
          >
            Conheça nossos serviços
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            Ferramentas completas para digitalizar e automatizar toda a gestão de pessoas da sua empresa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {[
            { icon: "👤", title: "Recrutamento & Seleção", desc: "Pipeline completo de candidatos com triagem automatizada por IA." },
            { icon: "💰", title: "Folha de Pagamento", desc: "Cálculo automático de salários, encargos e geração de holerites digitais." },
            { icon: "📅", title: "Ponto & Jornada", desc: "Controle de frequência, banco de horas e escalas de trabalho." },
            { icon: "📊", title: "Relatórios & Analytics", desc: "Dashboards em tempo real com indicadores de turnover e headcount." },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 p-6 hover:border-blue-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-200"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3
                className="text-slate-800 font-bold text-base mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => onNavigate("servicos")}
            className="bg-blue-600 text-white font-semibold px-10 py-3.5 text-sm tracking-wide hover:bg-blue-700 transition-colors duration-200 border-none cursor-pointer"
          >
            Ver todos os serviços e preços →
          </button>
        </div>
      </div>
    </section>
          
    
    <section className="bg-zinc-800 py-20 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h2
          className="text-white font-bold mb-3"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(26px, 3.5vw, 42px)",
          }}
        >
          Pronto para elevar seu negócio?
        </h2>
        <p className="text-zinc-400 text-base leading-relaxed mb-8">
          Preencha o formulário e nosso especialista retornará em breve.
        </p>
        <ContactForm dark />
      </div>
    </section>
  </>
);
