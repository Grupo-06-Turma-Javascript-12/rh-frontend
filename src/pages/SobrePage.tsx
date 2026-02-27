import { ContactForm, StatCard, TeamMember, ValueCard } from "../components";

export const SobrePage = () => {
  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact-section");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
    <section
      className="pt-32 pb-20 px-6 relative overflow-hidden bg-hero-gradient"
      style={{ background: "linear-gradient(140deg, #1e3a8a 0%, #1d4ed8 60%, #3b82f6 100%)" }}
    >
      <div className="absolute top-[-80px] right-[-40px] w-72 h-72 rounded-full bg-white/5 pointer-events-none" />
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-semibold text-blue-300 tracking-[0.2em] uppercase mb-4">
          Quem somos
        </p>
        <h1
          className="text-white font-black leading-tight mb-6 font-playfair tracking-tighter"
          style={{ fontSize: "clamp(38px, 5vw, 64px)", letterSpacing: "-0.03em" }}
        >
          Uma equipe comprometida
          <br />
          <span className="text-blue-300">com a sua evolução.</span>
        </h1>
        <p className="text-blue-100 text-lg font-light max-w-xl leading-relaxed">
          Na elevate, acreditamos que cada negócio tem um potencial único. Nossa missão é
          desbloquear esse potencial com criatividade, dados e execução precisa.
        </p>
      </div>
    </section>

   
    <section className="bg-slate-100 py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs font-semibold text-blue-600 tracking-[0.2em] uppercase mb-4">
            Nossa história
          </p>
          <h2
            className="text-slate-800 text-3xl font-bold mb-6 font-playfair"
          >
            Com 5 desenvolvedores e uma estratégia de melhoria</h2>
          <p className="text-slate-500 text-base leading-relaxed mb-4">
            O quinteto teve sua origem no Bootcamp Fullstack em Javascript da Generation Brasil, e juntos, compartilhavam um desejo em comum
            para melhorias em sistemas de recursos humanos.  </p>
          <p className="text-slate-500 text-base leading-relaxed mb-4">
            Ao longo do Bootcamp, construímos um portfólio diversificado — de startups de tecnologia a
            grandes empresas de varejo — sempre mantendo o mesmo padrão: entrega excepcional e
            relacionamento próximo.
          </p>
          <p className="text-slate-500 text-base leading-relaxed mb-8">
            Nosso diferencial está na combinação única de visão estratégica com execução técnica
            impecável. Não apenas consultamos, nós construímos lado a lado com nossos clientes.
          </p>
          <button
            onClick={handleScrollToContact}
            className="bg-blue-600 text-white font-semibold px-7 py-3 text-sm tracking-wide hover:bg-blue-700 transition-colors duration-200"
          >
            Fale com a gente
          </button>
        </div>
        <div className="grid grid-cols-2 gap-0.5 shadow-xl">
          <StatCard num="50+" label="Clientes atendidos" dark />
          <StatCard num="90%" label="Taxa de satisfação" />
          <StatCard num="1 ano" label="De experiência" />
          <StatCard num="3×" label="Crescimento médio" dark />
        </div>
      </div>
    </section>

    {/* Valores */}
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-blue-600 tracking-[0.2em] uppercase mb-3">
            O que nos guia
          </p>
          <h2
            className="text-slate-800 text-3xl font-bold font-playfair"
          >
            Nossos valores
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <ValueCard
            icon="🎯"
            title="Resultado"
            desc="Cada decisão é orientada por métricas reais e impacto mensurável."
          />
          <ValueCard
            icon="🤝"
            title="Confiança"
            desc="Relações duradouras construídas com transparência e respeito."
          />
          <ValueCard
            icon="💡"
            title="Inovação"
            desc="Buscamos constantemente novas formas de resolver velhos problemas."
          />
          <ValueCard
            icon="🚀"
            title="Agilidade"
            desc="Entregamos rápido sem abrir mão da qualidade e precisão."
          />
        </div>
      </div>
    </section>

    {/* Time */}
    <section className="bg-slate-100 py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-blue-600 tracking-[0.2em] uppercase mb-3">
            As pessoas por trás da elevate.
          </p>
          <h2
            className="text-slate-800 text-3xl font-bold font-playfair"
          >
            Conheça nosso time
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-md mx-auto">
            Especialistas apaixonados que trabalham lado a lado para entregar resultados
            extraordinários.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <TeamMember
            name="Débora Campos"
            role="Desenvolvedora fullstack"
            initials="DC"
            color="bg-blue-700"
            bio="Desenvoveldora fullstack com experiência em análise de dados e  olhar análitico. Estratégias de alto impacto e com alto retorno positivo nas estratégias de negócios."
            skills={["Typescript", "Estratégia", "Growth"]}
            linkedin="https://www.linkedin.com/in/debora-campos-/"
          />
          <TeamMember
            name="Paulo Brandão"
            role="Desenvolvedor backend"
            initials="PB"
            color="bg-blue-500"
            bio="Responsável pela execução técnica e implementação das soluções do projeto. Trabalha com foco em resolução de problemas e colaboração em equipe."
            skills={["React", "Node.js", "IA"]}
            linkedin="https://www.linkedin.com/in/paulo-brandao-b7386a179/"
          />
          <TeamMember
            name="Rafael Bernardo "
            role="Desenvolvedor backend"
            initials="RB"
            color="bg-slate-600"
            bio="Especialista em análise de dados e inteligência organizacional. Transforma métricas em insights estratégicos para impulsionar decisões mais assertivas na gestão de pessoas."
            skills={["Analytics", "Planejamento", "Gestão"]}
            linkedin="https://www.linkedin.com/in/rafael-bernardo-dev/"
          />
          <TeamMember
            name="Thays Peixoto"
            role="Desenvolvedora fullstack"
            initials="TP"
            color="bg-blue-800"
            bio="Designer com olhar apurado para experiência do usuário e identidade visual. Combina estética e funcionalidade para criar produtos memoráveis e intuitivos."
            skills={["UI/UX", "Branding", "Figma"]}
            linkedin="https://www.linkedin.com/in/thays-peixoto-da-silva/"
          />
          <TeamMember
            name="Wyrms Cordeiro"
            role="Desenvolvedor fullstack"
            initials="WC"
            color="bg-slate-600"
            bio="Desenvolvedor atuando na construção das funcionalidades do sistema, com foco em organização e integração entre front-end e back-end. Demonstra pensamento analítico e trabalho colaborativo"
            skills={["UI/UX", "Branding", "Figma"]}
            linkedin="https://www.linkedin.com/in/wyrms-cordeiro-84374565567o63/"
          />
        </div>
      </div>
    </section>

    {/* CTA */}
    <section id="contact-section" className="bg-zinc-800 py-20 px-6">
      <div className="max-w-xl mx-auto text-center">
        <h2
          className="text-white font-bold mb-3 font-playfair"
          style={{ fontSize: "clamp(24px, 3vw, 38px)" }}
        >
          Vamos trabalhar juntos?
        </h2>
        <p className="text-zinc-400 text-base leading-relaxed mb-8">
          Conte sobre seu projeto e nossa equipe entrará em contato.
        </p>
        <ContactForm dark />
      </div>
    </section>
    </>
  );
};
