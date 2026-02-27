import { hrServices } from "../data/services";

interface ServiceDetailModalProps {
  id: string;
  onClose: () => void;
}

export const ServiceDetailModal = ({ id, onClose }: ServiceDetailModalProps) => {
  const service = hrServices.find((s) => s.id === id);
  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(15,23,42,0.8)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-lg shadow-2xl"
        style={{ animation: "fadeUp 0.25s ease both" }}
        onClick={(e) => e.stopPropagation()}
      >
       
        <div className="bg-blue-700 px-7 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{service.icon}</span>
              <div>
                <h3
                  className="text-white text-xl font-bold"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {service.title}
                </h3>
                <p className="text-blue-200 text-sm mt-0.5">{service.desc}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-blue-200 hover:text-white transition-colors ml-4 flex-shrink-0 bg-transparent border-none cursor-pointer"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        
        <div className="p-7">
          <p className="text-xs font-semibold text-blue-600 tracking-[0.15em] uppercase mb-4">
            Funcionalidades incluídas
          </p>
          <ul className="space-y-3">
            {service.features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <svg
                  className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-slate-600 text-sm">{f}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-slate-100">
            {service.tags.map((t) => (
              <span
                key={t}
                className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full border border-blue-100"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
