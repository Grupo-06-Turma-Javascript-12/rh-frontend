import { useState } from "react";

interface ContactFormProps {
  dark?: boolean;
}

export const ContactForm = ({ dark = false }: ContactFormProps) => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  const inputClass = `w-full px-4 py-3 text-sm outline-none transition-all duration-200 border ${
    dark
      ? "bg-zinc-700 border-zinc-600 text-white placeholder-zinc-400 focus:border-blue-500"
      : "bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:border-blue-500"
  }`;

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-10 gap-3">
        <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center mb-2">
          <svg
            className="w-7 h-7 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p
          className="text-white font-bold text-lg"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Mensagem enviada!
        </p>
        <p className="text-zinc-400 text-sm">Em breve nossa equipe entrará em contato.</p>
        <button
          onClick={() => {
            setSent(false);
            setForm({ name: "", email: "", message: "" });
          }}
          className="mt-3 text-xs text-blue-400 hover:text-blue-300 transition-colors"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col gap-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Seu nome"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Seu e-mail"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputClass}
        />
      </div>
      <textarea
        rows={4}
        placeholder="Conte sobre seu projeto ou dúvida..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className={`${inputClass} resize-none`}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white font-semibold px-8 py-3.5 text-sm tracking-wide hover:bg-blue-700 active:scale-95 transition-all duration-200 w-full"
      >
        Enviar mensagem →
      </button>
    </div>
  );
};
