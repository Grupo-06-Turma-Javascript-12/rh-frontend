import { useState } from "react";
import { hrServices, pricingPlans } from "../data/services";
import { ServiceDetailModal } from "../components";

type ServiceTab = "servicos" | "precos";

interface ServicesPageProps {
  onBack: () => void;
}

export const ServicesPage = ({ onBack }: ServicesPageProps) => {
  const [tab, setTab] = useState<ServiceTab>("servicos");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [billingAnnual, setBillingAnnual] = useState(false);

  return (
    <>
      {detailId && <ServiceDetailModal id={detailId} onClose={() => setDetailId(null)} />}

      {/* Header */}
      <section
        className="pt-32 pb-16 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(140deg, #1e3a8a 0%, #1d4ed8 60%, #3b82f6 100%)" }}
      >
        <div className="absolute top-[-80px] right-[-40px] w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
        <div className="max-w-6xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-200 hover:text-white text-sm mb-6 transition-colors duration-200 bg-transparent border-none cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Voltar para Home
          </button>

          <p className="text-xs font-semibold text-blue-300 tracking-[0.2em] uppercase mb-4">
            Sistema de RH
          </p>
          <h1
            className="text-white font-black leading-tight mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 60px)",
              letterSpacing: "-0.03em",
            }}
          >
            Serviços & <span className="text-blue-300">Preços</span>
          </h1>
          <p className="text-blue-100 text-lg font-light max-w-xl leading-relaxed">
            Módulos completos para digitalizar e automatizar toda a gestão de pessoas da sua
            empresa.
          </p>

          {/* Tabs */}
          <div className="flex gap-1 mt-8 bg-blue-900/50 p-1 w-fit">
            {(["servicos", "precos"] as ServiceTab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-2.5 text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer border-none ${
                  tab === t
                    ? "bg-white text-blue-900"
                    : "text-blue-200 hover:text-white bg-transparent"
                }`}
              >
                {t === "servicos" ? "Serviços" : "Preços"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Serviços Tab ── */}
      {tab === "servicos" && (
        <section className="bg-slate-100 py-16 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {hrServices.map((s) => (
              <div
                key={s.id}
                onClick={() => setDetailId(s.id)}
                className="bg-white border border-slate-200 p-6 cursor-pointer hover:border-blue-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3
                  className="text-slate-800 font-bold text-base mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="bg-blue-50 text-blue-700 text-xs px-2.5 py-0.5 rounded-full border border-blue-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="text-blue-600 text-xs font-semibold group-hover:underline">
                  Ver detalhes →
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Preços Tab ── */}
      {tab === "precos" && (
        <section className="bg-slate-100 py-16 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Billing toggle */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <span className={`text-sm font-medium ${!billingAnnual ? "text-slate-800" : "text-slate-400"}`}>
                Mensal
              </span>
              <button
                onClick={() => setBillingAnnual(!billingAnnual)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 border-none cursor-pointer ${
                  billingAnnual ? "bg-blue-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${
                    billingAnnual ? "left-7" : "left-1"
                  }`}
                />
              </button>
              <span className={`text-sm font-medium ${billingAnnual ? "text-slate-800" : "text-slate-400"}`}>
                Anual
              </span>
              {billingAnnual && (
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                  20% OFF
                </span>
              )}
            </div>

            {/* Plans */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {pricingPlans.map((plan) => {
                const finalPrice = billingAnnual ? Math.round(plan.price * 0.8) : plan.price;
                const includedModules = plan.includedServices.map(
                  (id) => hrServices.find((s) => s.id === id)
                );

                return (
                  <div
                    key={plan.id}
                    className={`bg-white border-2 overflow-hidden transition-all duration-300 ${
                      plan.highlight
                        ? "border-blue-600 shadow-xl shadow-blue-100 scale-105"
                        : "border-slate-200 hover:border-blue-300 hover:shadow-md"
                    }`}
                  >
                    {/* Plan header */}
                    <div
                      className={`px-7 py-6 ${
                        plan.highlight ? "bg-blue-600" : "bg-slate-50 border-b border-slate-200"
                      }`}
                    >
                      {plan.badge && (
                        <span
                          className={`text-xs font-bold tracking-wide uppercase px-3 py-1 rounded-full mb-3 inline-block ${
                            plan.highlight ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                      <h3
                        className={`text-2xl font-black mb-1 ${
                          plan.highlight ? "text-white" : "text-slate-800"
                        }`}
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {plan.name}
                      </h3>
                      <p className={`text-sm ${plan.highlight ? "text-blue-100" : "text-slate-500"}`}>
                        {plan.subtitle}
                      </p>
                    </div>

                    <div className="px-7 py-6">
                      {/* Price */}
                      <div className="mb-6 pb-6 border-b border-slate-100">
                        <div className="flex items-end gap-1">
                          <span className="text-slate-400 text-sm mb-1">R$</span>
                          <span
                            className="text-slate-800 font-black leading-none"
                            style={{ fontFamily: "'Playfair Display', serif", fontSize: 48 }}
                          >
                            {finalPrice.toLocaleString("pt-BR")}
                          </span>
                          <span className="text-slate-400 text-sm mb-2">/{plan.period}</span>
                        </div>
                        {billingAnnual && (
                          <p className="text-green-600 text-xs font-medium mt-1">
                            Economia de R${" "}
                            {((plan.price - finalPrice) * 12).toLocaleString("pt-BR")}/ano
                          </p>
                        )}
                      </div>

                      {/* Extras */}
                      <div className="mb-5">
                        {plan.extras.map((e, i) => (
                          <div key={i} className="flex items-center gap-2.5 mb-2.5">
                            <svg
                              className="w-4 h-4 text-blue-600 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2.5}
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-slate-600 text-sm">{e}</span>
                          </div>
                        ))}
                      </div>

                      {/* Modules */}
                      <div className="mb-6">
                        <p className="text-xs font-semibold text-slate-400 tracking-[0.12em] uppercase mb-3">
                          Módulos incluídos
                        </p>
                        <div className="space-y-1.5">
                          {includedModules.map(
                            (s, i) =>
                              s && (
                                <div key={i} className="flex items-center gap-2">
                                  <span className="text-base">{s.icon}</span>
                                  <span className="text-slate-600 text-xs">{s.title}</span>
                                </div>
                              )
                          )}
                        </div>
                      </div>

                      <button
                        className={`w-full py-3 text-sm font-semibold tracking-wide transition-all duration-200 border-none cursor-pointer ${
                          plan.highlight
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white"
                        }`}
                      >
                        Começar com {plan.name}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-center text-slate-400 text-xs mt-10">
              Todos os planos incluem onboarding gratuito, atualizações automáticas e conformidade
              com LGPD e eSocial.{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">
                Precisa de algo customizado? Fale com um especialista.
              </span>
            </p>
          </div>
        </section>
      )}
    </>
  );
};
