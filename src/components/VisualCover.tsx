import type { AccentTheme } from "@/data/types";
import { ACCENT_STYLES } from "./DivisionIcon";

export function VisualCover({
  accent,
  label,
  metric,
  tag,
}: {
  accent: AccentTheme;
  label: string;
  metric?: string;
  tag?: string;
}) {
  const style = ACCENT_STYLES[accent] || ACCENT_STYLES.amber;

  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-2xl border-b border-white/10 bg-[#0A0F1A]">
      <div className={`absolute inset-0 bg-gradient-to-br ${style.glow}`} />
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 400 180"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${accent}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="rgba(255,255,255,0.16)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="400" height="180" fill={`url(#grid-${accent})`} />
        <circle cx="320" cy="48" r="64" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <circle cx="320" cy="48" r="36" stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeDasharray="4 4" />
        <path
          d="M 24 148 Q 110 92 190 120 T 372 52"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.75"
          fill="none"
        />
      </svg>

      <div className="relative z-10 flex h-full flex-col justify-between p-5">
        <div className="flex items-center justify-between gap-2">
          {tag && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.badge}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
              {tag}
            </span>
          )}
          <span className="font-kpi text-xs uppercase tracking-widest text-slate-400">
            MADAR 360°
          </span>
        </div>

        <div className="flex items-end justify-between gap-3">
          {metric ? (
            <div>
              <div className="font-kpi text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {metric}
              </div>
              <div className="text-xs text-slate-300 mt-0.5 line-clamp-1">{label}</div>
            </div>
          ) : (
            <div className="text-sm font-semibold text-slate-200 line-clamp-2">{label}</div>
          )}
        </div>
      </div>
    </div>
  );
}
