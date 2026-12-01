import type React from 'react';

/** Estado vacío con ilustración de huella, cálido y reutilizable */
export default function EmptyState({
  title = 'Sin datos',
  description = 'No hay información para mostrar',
  action,
  icon,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-surface-400 bg-surface-50 px-6 py-14 text-center">
      <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-surface-200 text-surface-700">
        {icon ?? (
          <svg viewBox="0 0 64 64" className="h-10 w-10" fill="currentColor" aria-hidden>
            <ellipse cx="32" cy="42" rx="12" ry="10" />
            <ellipse cx="16" cy="28" rx="5" ry="6.5" />
            <ellipse cx="25" cy="18" rx="5" ry="6.5" />
            <ellipse cx="39" cy="18" rx="5" ry="6.5" />
            <ellipse cx="48" cy="28" rx="5" ry="6.5" />
          </svg>
        )}
      </div>
      <h3 className="font-display text-xl font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 max-w-sm text-gray-500">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
