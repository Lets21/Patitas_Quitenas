import type { ElementType, ReactNode } from "react";
import { clsx } from "clsx";

export type StatTone = "forest" | "clay" | "teal" | "night" | "amber" | "rose";

const TONES: Record<StatTone, { tag: string; icon: string; bar: string }> = {
  forest: { tag: "bg-primary-100", icon: "bg-primary-500 text-white", bar: "bg-primary-500" },
  clay: { tag: "bg-accent-100", icon: "bg-accent-500 text-white", bar: "bg-accent-500" },
  teal: { tag: "bg-clinic-100", icon: "bg-clinic-500 text-white", bar: "bg-clinic-500" },
  night: { tag: "bg-night-100", icon: "bg-night-500 text-white", bar: "bg-night-500" },
  amber: { tag: "bg-sun-100", icon: "bg-sun-400 text-gray-900", bar: "bg-sun-400" },
  rose: { tag: "bg-rose-100", icon: "bg-rose-500 text-white", bar: "bg-rose-500" },
};

/**
 * Indicador con forma de placa de collar: argolla arriba, borde marcado,
 * se balancea un poco al pasar el cursor.
 */
export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "forest",
  hint,
  ratio,
  onClick,
}: {
  label: string;
  value: ReactNode;
  icon: ElementType;
  tone?: StatTone;
  hint?: ReactNode;
  ratio?: number;
  onClick?: () => void;
}) {
  const t = TONES[tone];
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      onClick={onClick}
      className={clsx(
        "group relative flex origin-top flex-col rounded-[1.75rem] border-2 border-gray-900 p-5 pt-8 text-left shadow-toy transition-transform duration-300 hover:rotate-[-1.5deg]",
        t.tag,
        onClick && "cursor-pointer"
      )}
    >
      {/* argolla */}
      <span aria-hidden className="absolute left-1/2 top-2.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-gray-900 bg-surface-100" />
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-[15px] font-medium leading-tight text-gray-700">{label}</p>
        <span className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-gray-900", t.icon)}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-1 font-display text-[2.6rem] font-semibold leading-none text-gray-900">{value}</p>
      {ratio !== undefined && (
        <div className="mt-4 h-2.5 overflow-hidden rounded-full border-[1.5px] border-gray-900 bg-white">
          <div className={clsx("h-full transition-all duration-700", t.bar)} style={{ width: `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%` }} />
        </div>
      )}
      {hint && <p className="mt-2 text-xs font-semibold text-gray-600">{hint}</p>}
    </Tag>
  );
}

export default StatCard;
