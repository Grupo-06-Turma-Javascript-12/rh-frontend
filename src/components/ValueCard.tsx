import type { ValueCardProps } from "../types";

export const ValueCard = ({ icon, title, desc }: ValueCardProps) => (
  <div className="bg-white border border-slate-200 p-6 hover:-translate-y-1 transition-transform duration-300 shadow-sm hover:shadow-md">
    <div className="text-2xl mb-3">{icon}</div>
    <h4
      className="font-bold text-slate-800 mb-2"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      {title}
    </h4>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </div>
);
