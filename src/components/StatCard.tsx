import type { StatCardProps } from "../types";

export const StatCard = ({ num, label, dark = false }: StatCardProps) => (
  <div className={`p-8 flex flex-col justify-center ${dark ? "bg-blue-900" : "bg-blue-600"}`}>
    <span
      className="text-4xl font-black text-white tracking-tight"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      {num}
    </span>
    <span className="text-sm text-blue-200 mt-2 font-light">{label}</span>
  </div>
);
