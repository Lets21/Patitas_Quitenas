import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, FileText, Dog, Syringe, ShieldCheck, Building2, AlertCircle, ChevronRight, HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { StatCard } from '@/components/ui/StatCard';
import { PageHeader } from '@/components/shell/RoleShell';
import ClinicHeader from '@/components/admin/ClinicHeader';
import { useClinicAnimals } from './hooks/useMedicalHistory';
import { urlFromBackend } from '@/lib/api';

type Filter = 'todos' | 'sin-esterilizar' | 'sin-vacuna';

const SIZE: Record<string, string> = { SMALL: 'Pequeño', MEDIUM: 'Mediano', LARGE: 'Grande' };
const GENDER: Record<string, string> = { MALE: 'Macho', FEMALE: 'Hembra' };

const ageText = (a: any) => {
  const m = Number(a?.ageMonths ?? (a?.attributes?.age ?? 0) * 12);
  if (!Number.isFinite(m) || m <= 0) return 'Edad s/d';
  if (m < 12) return `${m} ${m === 1 ? 'mes' : 'meses'}`;
  const y = Math.floor(m / 12);
  return `${y} ${y === 1 ? 'año' : 'años'}`;
};

const isSterilized = (a: any) => a?.clinicalHistory?.sterilized === true || String(a?.clinicalHistory?.sterilized) === 'true';
const lastVaccine = (a: any): string | null => a?.clinicalHistory?.lastVaccination || null;

function ClinicDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<Filter>('todos');
  const { data: animals, isLoading, error } = useClinicAnimals();

  const list: any[] = useMemo(() => (Array.isArray(animals) ? animals : []), [animals]);

  const stats = useMemo(() => {
    const sterilized = list.filter(isSterilized).length;
    const noVaccine = list.filter((a) => !lastVaccine(a)).length;
    const foundations = new Set(list.map((a) => a?.foundation?.name).filter(Boolean)).size;
    return { total: list.length, sterilized, noVaccine, foundations };
  }, [list]);

  const filteredAnimals = useMemo(() => {
    let out = list;
    if (filter === 'sin-esterilizar') out = out.filter((a) => !isSterilized(a));
    if (filter === 'sin-vacuna') out = out.filter((a) => !lastVaccine(a));
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      out = out.filter(
        (a) =>
          a.name?.toLowerCase().includes(term) ||
          a.foundation?.name?.toLowerCase().includes(term) ||
          a.attributes?.breed?.toLowerCase().includes(term)
      );
    }
    return out;
  }, [list, searchTerm, filter]);

  const openRecord = (a: any) => navigate(`/clinica/animals/${a.id || a._id}/medical-history`);

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-50">
      <ClinicHeader />

      <main className="page py-8 lg:py-10">
        <PageHeader
          eyebrow="Clínica veterinaria"
          title="Fichas clínicas"
          subtitle="Mantén al día la salud de cada animal de compañía antes de que llegue a su nuevo hogar."
        />

        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-3xl bg-surface-200" />
            ))}
          </div>
        ) : error ? (
          <div className="mx-auto max-w-md rounded-3xl border border-red-100 bg-white p-10 text-center shadow-soft">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-red-50 text-red-500">
              <AlertCircle className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-semibold">No pudimos cargar las fichas</h2>
            <p className="mt-2 text-gray-500">{(error as Error).message}</p>
            <Button className="mt-6" onClick={() => window.location.reload()}>Reintentar</Button>
          </div>
        ) : (
          <>
            {/* Indicadores */}
            <div className="mb-8 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
              <StatCard label="Pacientes" value={stats.total} icon={Dog} tone="teal" hint="Animales de compañía bajo seguimiento" />
              <StatCard
                label="Esterilizados"
                value={stats.sterilized}
                icon={ShieldCheck}
                tone="forest"
                ratio={stats.total ? stats.sterilized / stats.total : 0}
                hint={`${stats.total ? Math.round((stats.sterilized / stats.total) * 100) : 0}% de los pacientes`}
              />
              <StatCard
                label="Sin vacuna registrada"
                value={stats.noVaccine}
                icon={Syringe}
                tone={stats.noVaccine > 0 ? 'clay' : 'forest'}
                hint={stats.noVaccine > 0 ? 'Requieren atención' : 'Todo al día'}
                onClick={stats.noVaccine > 0 ? () => setFilter('sin-vacuna') : undefined}
              />
              <StatCard label="Fundaciones" value={stats.foundations} icon={Building2} tone="night" hint="Organizaciones atendidas" />
            </div>

            {/* Controles */}
            <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex gap-1 overflow-x-auto rounded-full border-2 border-gray-900 bg-white p-1">
                {([
                  ['todos', 'Todos'],
                  ['sin-vacuna', 'Vacuna pendiente'],
                  ['sin-esterilizar', 'Sin esterilizar'],
                ] as [Filter, string][]).map(([v, l]) => (
                  <button
                    key={v}
                    onClick={() => setFilter(v)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 font-display text-[15px] font-medium transition ${
                      filter === v ? 'bg-clinic-500 text-white shadow-toy-sm' : 'text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="relative w-full lg:w-96">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Buscar por nombre, raza o fundación…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="rounded-full pl-11 focus:border-clinic-400 focus:ring-clinic-100"
                />
              </div>
            </div>

            {/* Fichas */}
            {filteredAnimals.length === 0 ? (
              <div className="flex flex-col items-center rounded-3xl border border-dashed border-clinic-200 bg-clinic-50/50 px-6 py-16 text-center">
                <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-clinic-100 text-clinic-600">
                  <HeartPulse className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold">{searchTerm || filter !== 'todos' ? 'Sin coincidencias' : 'No hay pacientes asignados'}</h3>
                <p className="mt-1 text-gray-500">
                  {searchTerm || filter !== 'todos' ? 'Prueba con otro término o filtro.' : 'Cuando una fundación registre animales de compañía aparecerán aquí.'}
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredAnimals.map((animal: any, i: number) => {
                  const photo = animal.photos?.[0] ? urlFromBackend(animal.photos[0]) : null;
                  const breed = animal.attributes?.breed || 'Mestizo';
                  const size = animal.attributes?.size || 'MEDIUM';
                  const gender = animal.attributes?.gender || 'FEMALE';
                  const steril = isSterilized(animal);
                  const vac = lastVaccine(animal);
                  const conditions = animal.clinicalHistory?.conditions;

                  return (
                    <article
                      key={animal.id || animal._id}
                      className="group flex animate-rise flex-col overflow-hidden rounded-[2rem] border-2 border-gray-900 bg-white shadow-toy transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
                      style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
                    >
                      <div className="flex items-center gap-4 p-5">
                        {photo ? (
                          <img src={photo} alt="" className="h-20 w-20 shrink-0 rounded-full border-2 border-gray-900 object-cover" />
                        ) : (
                          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-clinic-50 text-clinic-500">
                            <Dog className="h-8 w-8" />
                          </span>
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-2xl font-semibold text-gray-900">{animal.name}</h3>
                          <p className="truncate text-sm text-gray-500">
                            {breed} · {GENDER[gender] ?? gender}
                          </p>
                          <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-clinic-700">
                            <Building2 className="h-3.5 w-3.5" />
                            {animal.foundation?.name || 'Sin fundación'}
                          </p>
                        </div>
                      </div>

                      <dl className="mx-5 grid grid-cols-2 gap-2 text-sm">
                        <div className="rounded-xl bg-surface-50 px-3 py-2">
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Edad</dt>
                          <dd className="font-semibold text-gray-800">{ageText(animal)}</dd>
                        </div>
                        <div className="rounded-xl bg-surface-50 px-3 py-2">
                          <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Tamaño</dt>
                          <dd className="font-semibold text-gray-800">{SIZE[size] ?? size}</dd>
                        </div>
                      </dl>

                      <ul className="mx-5 mt-3 space-y-1.5 text-sm">
                        <li className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-gray-600">
                            <Syringe className="h-4 w-4 text-gray-400" /> Última vacuna
                          </span>
                          {vac ? (
                            <span className="font-medium text-gray-800">{new Date(vac).toLocaleDateString('es-EC', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                          ) : (
                            <span className="rounded-full bg-accent-50 px-2 py-0.5 text-xs font-semibold text-accent-700">Pendiente</span>
                          )}
                        </li>
                        <li className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-gray-600">
                            <ShieldCheck className="h-4 w-4 text-gray-400" /> Esterilización
                          </span>
                          {steril ? (
                            <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-700">Realizada</span>
                          ) : (
                            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">Pendiente</span>
                          )}
                        </li>
                        {conditions && (
                          <li className="flex items-start gap-2 rounded-xl bg-amber-50/60 px-3 py-2 text-amber-800">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            <span className="line-clamp-2">{conditions}</span>
                          </li>
                        )}
                      </ul>

                      <button
                        onClick={() => openRecord(animal)}
                        className="mt-5 flex items-center justify-between border-t border-gray-100 px-5 py-4 text-sm font-semibold text-clinic-700 transition hover:bg-clinic-50"
                      >
                        <span className="flex items-center gap-2">
                          <FileText className="h-4 w-4" /> Abrir historia clínica
                        </span>
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default ClinicDashboard;
