import type { TeamMemberProps } from "../types";

export const TeamMember = ({
  name,
  role,
  initials,
  color,
  bio,
  skills,
  linkedin,
}: TeamMemberProps) => (
  <div className="bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group">
    <div className={`h-2 w-full ${color}`} />

    <div className="p-7 flex flex-col flex-1">
      <div className="flex items-center gap-4 mb-5">
        <div
          className={`w-16 h-16 rounded-full flex-shrink-0 flex items-center justify-center text-white text-lg font-bold shadow-md ${color}`}
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {initials}
        </div>
        <div>
          <h4
            className="text-slate-800 font-bold text-lg leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {name}
          </h4>
          <p className="text-blue-600 text-sm font-medium mt-0.5">{role}</p>
        </div>
      </div>

  
      <div className="border-t border-slate-100 mb-4" />

      <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">{bio}</p>

  
      <div className="flex flex-wrap gap-2 mb-5">
        {skills.map((s) => (
          <span
            key={s}
            className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full border border-blue-100"
          >
            {s}
          </span>
        ))}
      </div>

      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors duration-200 flex items-center gap-1.5 mt-auto"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
          </svg>
          Ver LinkedIn
        </a>
      )}
    </div>
  </div>
);
