// ─── Tipos globais de navegação ───────────────────────────────
export type Page = "home" | "sobre" | "servicos";

// ─── Tipos de serviços de RH ──────────────────────────────────
export interface HrService {
  id: string;
  icon: string;
  title: string;
  desc: string;
  tags: string[];
  features: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  period: string;
  highlight: boolean;
  badge?: string;
  includedServices: string[];
  extras: string[];
}

// ─── Tipos de componentes ─────────────────────────────────────
export interface StatCardProps {
  num: string;
  label: string;
  dark?: boolean;
}

export interface TeamMemberProps {
  name: string;
  role: string;
  initials: string;
  color: string;
  bio: string;
  skills: string[];
  linkedin?: string;
}

export interface ValueCardProps {
  icon: string;
  title: string;
  desc: string;
}
