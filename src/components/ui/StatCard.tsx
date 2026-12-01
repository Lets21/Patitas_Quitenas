import type { ElementType, ReactNode } from "react";
import { clsx } from "clsx";

export type StatTone = "forest" | "clay" | "teal" | "night" | "amber" | "rose";

const TONES: Record<StatTone, { icon: string; bar: string }> = {
  forest: { icon: "bg-primary-50 text-primary-600", bar: "bg-primary-500" },
  clay: { icon: "bg-accent-50 text-accent-600", bar: "bg-accent-500" },
  teal: { icon: "bg-clinic-50 text-clinic-600", bar: "bg-clinic-500" },
  night: { icon: "bg-night-50 text-night-600", bar: "bg-night-500" },
  amber: { icon: "bg-amber-50 text-amber-600", bar: "bg-amber-500" },
  rose: { icon: "bg-rose-50 text-rose-600", bar: "bg-rose-500" },
};

/**
 * Indicador (KPI) común a los paneles de Fundación, Clínica y Admin.
 * `ratio` (0–1) dibuja una barra de proporción bajo el número.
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
        "stat group flex flex-col text-left",
        onClick && "transition-all hover:-translate-y-0.5 hover:shadow-lift"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <span className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-xl", t.icon)}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-2 font-display text-4xl font-semibold tracking-tight text-gray-900">{value}</p>
      {ratio !== undefined && (
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-gray-100">
          <div className={clsx("h-full rounded-full transition-all duration-700", t.bar)} style={{ width: `${Math.round(Math.max(0, Math.min(1, ratio)) * 100)}%` }} />
        </div>
      )}
      {hint && <p className="mt-2 text-xs text-gray-500">{hint}</p>}
    </Tag>
  );
}

export default StatCard;
