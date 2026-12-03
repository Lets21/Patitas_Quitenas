import type React from 'react';
import { DogDoodle, CatDoodle } from '@/components/pet/Doodles';

/** Estado vacío con un perrito y un gatito dibujados a mano */
export default function EmptyState({
  title = 'Por aquí no hay nadie todavía',
  description = 'Cuando haya información aparecerá en este espacio.',
  action,
  icon,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border-2 border-dashed border-surface-400 bg-surface-50 px-6 py-14 text-center">
      {icon ?? (
        <div className="mb-4 flex items-end text-surface-600">
          <DogDoodle className="h-20 w-20" />
          <CatDoodle className="-ml-4 h-16 w-16 text-surface-500" />
        </div>
      )}
      <h3 className="text-xl">{title}</h3>
      <p className="mt-2 max-w-sm text-gray-500">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
