import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  Dog,
  Activity,
  CheckCircle,
  AlertCircle,
  X,
  Clock,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { StatCard } from "@/components/ui/StatCard";
import { PageHeader } from "@/components/shell/RoleShell";
import { useAuthStore } from "@/lib/auth";
import FoundationHeader from "@/components/admin/FoundationHeader";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// 🔽 IMPORTAMOS LOS HOOKS
import { useFoundationStats } from "./useFoundationStats";
import { useFoundationAnimals } from "./useFoundationAnimals";
import { urlFromBackend, apiClient } from "@/lib/api";

function FoundationDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("todos");
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const { user } = useAuthStore();
  
  // Estado para confirmación de eliminación
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    animalId?: string;
    animalName?: string;
  }>({ isOpen: false });
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  // Estado para modal de vista rápida
  const [viewModal, setViewModal] = useState<{
    isOpen: boolean;
    animal?: any;
  }>({ isOpen: false });

  // Debounce del search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1); // Reset a página 1 cuando se busca
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Reset página cuando cambia el filtro
  useEffect(() => {
    setCurrentPage(1);
  }, [filterStatus]);

  // 📊 1) Traemos las estadísticas reales desde el backend
  const { data: statsData, isLoading: statsLoading, isError: statsError } = useFoundationStats();

  // 🐶 2) Traemos los animales reales con paginación y filtros
  const { 
    data: animalsData, 
    isLoading: animalsLoading, 
    isError: animalsError 
  } = useFoundationAnimals({
    page: currentPage,
    limit: 10,
    search: debouncedSearch,
    status: filterStatus,
  });

  // ⏳ 2) Mientras cargan stats mostramos algo visualmente limpio
  if (statsLoading) {
    return (
      <div className="min-h-screen bg-gray-50 overflow-x-hidden">
        <FoundationHeader />
        <div className="page py-10">
          <div className="mb-8 h-12 w-80 animate-pulse rounded-2xl bg-surface-200" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-36 animate-pulse rounded-2xl bg-surface-200" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ❌ 3) Si hubo error (por ejemplo token inválido / no hay token)
  if (statsError || !statsData) {
    return (
      <div className="min-h-screen bg-gray-50 overflow-x-hidden">
        <FoundationHeader />
        <div className="page py-16">
          <div className="mx-auto max-w-md rounded-3xl border border-red-100 bg-white p-10 text-center shadow-soft">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-red-50 text-red-500">
              <AlertCircle className="h-7 w-7" />
            </div>
            <h2 className="text-2xl font-semibold">No pudimos cargar tu panel</h2>
            <p className="mt-2 text-gray-500">Revisa tu conexión o vuelve a iniciar sesión.</p>
            <Button className="mt-6" onClick={() => window.location.reload()}>Reintentar</Button>
          </div>
        </div>
      </div>
    );
  }

  // Datos de animales (con loading y error handling)
  const animals = animalsData?.animals || [];
  const pagination = animalsData?.pagination || { page: 1, limit: 10, total: 0, totalPages: 1 };

  // Funciones para manejar acciones
  const handleViewAnimal = (animalId: string) => {
    const animal = animals.find(a => a.id === animalId);
    if (animal) {
      setViewModal({ isOpen: true, animal });
    }
  };

  const handleEditAnimal = (animalId: string) => {
    // Navegar al CRUD de animales con scroll al animal específico
    navigate(`/fundacion/animales`, { state: { editAnimalId: animalId } });
  };

  const handleDeleteAnimal = (animalId: string, animalName: string) => {
    setConfirmDialog({ isOpen: true, animalId, animalName });
  };

  const confirmDelete = async () => {
    const { animalId, animalName } = confirmDialog;
    if (!animalId) return;
    
    try {
      setDeletingId(animalId);
      await apiClient.foundationDeleteAnimal(animalId);
      toast.success(`${animalName || "El animal"} ha sido eliminado correctamente`);
      setConfirmDialog({ isOpen: false });
      // Recargar la lista
      window.location.reload();
    } catch (err: any) {
      toast.error(err?.message || "Error al eliminar el animal de compañía");
    } finally {
      setDeletingId(null);
    }
  };

  const total = Math.max(1, statsData.totalDogs || 0);
  const firstName = String(user?.profile?.firstName ?? "").trim();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Buenos días" : hour < 19 ? "Buenas tardes" : "Buenas noches";
  const STATUS_TABS = [
    { value: "todos", label: "Todos" },
    { value: "disponible", label: "Disponibles" },
    { value: "en-proceso", label: "En proceso" },
    { value: "adoptado", label: "Adoptados" },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-50">
      <FoundationHeader />

      <main className="page py-8 lg:py-10">
        <PageHeader
          eyebrow={`${greeting}${firstName ? `, ${firstName}` : ""}`}
          title="Tus animales de compañía"
          subtitle="Gestiona los animales de compañía de la fundación y revisa cómo avanzan sus adopciones."
          actions={
            <Button onClick={() => navigate("/fundacion/animales")}>
              <Plus className="h-5 w-5" /> Registrar animal de compañía
            </Button>
          }
        />

        {/* Prioridad del día */}
        {statsData.activeRequests > 0 && (
          <button
            onClick={() => navigate("/fundacion/solicitudes")}
            className="group mb-8 flex w-full items-center gap-4 rounded-2xl border-2 border-gray-900 bg-sun-200 p-4 text-left shadow-toy-sm transition hover:-translate-y-0.5 hover:shadow-toy sm:p-5"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-gray-900 bg-accent-500 text-white">
              <ClipboardList className="h-6 w-6" />
            </span>
            <span className="flex-1">
              <span className="block font-semibold text-gray-900">
                Tienes {statsData.activeRequests} solicitud{statsData.activeRequests === 1 ? "" : "es"} de adopción por revisar
              </span>
              <span className="block text-sm text-gray-600">Responder pronto aumenta la probabilidad de una adopción exitosa.</span>
            </span>
            <ArrowRight className="h-5 w-5 text-accent-600 transition-transform group-hover:translate-x-1" />
          </button>
        )}

        {/* Indicadores */}
        <div className="mb-10 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
          <StatCard label="Animales de compañía registrados" value={statsData.totalDogs} icon={Dog} tone="forest" hint="Total en la fundación" />
          <StatCard
            label="Solicitudes activas"
            value={statsData.activeRequests}
            icon={Activity}
            tone="clay"
            hint="Pendientes de revisión"
            onClick={() => navigate("/fundacion/solicitudes")}
          />
          <StatCard
            label="Adoptados"
            value={statsData.adoptedDogs}
            icon={CheckCircle}
            tone="teal"
            ratio={(statsData.adoptedDogs || 0) / total}
            hint={`${Math.round(((statsData.adoptedDogs || 0) / total) * 100)}% del total`}
          />
          <StatCard
            label="Esperando hogar"
            value={statsData.waitingDogs}
            icon={Clock}
            tone="amber"
            ratio={(statsData.waitingDogs || 0) / total}
            hint={`${Math.round(((statsData.waitingDogs || 0) / total) * 100)}% del total`}
          />
        </div>

        {/* Listado */}
        <section className="rounded-[2rem] border-2 border-gray-900 bg-white shadow-toy">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-1 overflow-x-auto rounded-full border-2 border-gray-900 bg-surface-100 p-1">
              {STATUS_TABS.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setFilterStatus(t.value)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 font-display text-[15px] font-medium transition ${
                    filterStatus === t.value ? "bg-sun-300 text-gray-900 shadow-toy-sm" : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Buscar por nombre…"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="rounded-full border-gray-900 pl-11"
              />
            </div>
          </div>

          {animalsLoading ? (
            <ul className="divide-y divide-gray-100">
              {Array.from({ length: 5 }).map((_, i) => (
                <li key={i} className="flex items-center gap-4 p-5">
                  <div className="h-14 w-14 animate-pulse rounded-2xl bg-surface-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-40 animate-pulse rounded bg-surface-200" />
                    <div className="h-3 w-56 animate-pulse rounded bg-surface-200" />
                  </div>
                </li>
              ))}
            </ul>
          ) : animalsError ? (
            <p className="p-10 text-center text-red-600">No pudimos cargar los animales de compañía. Intenta nuevamente.</p>
          ) : animals.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-surface-200 text-surface-700">
                <Dog className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold">{debouncedSearch || filterStatus !== "todos" ? "Sin resultados" : "Aún no registras animales de compañía"}</h3>
              <p className="mt-1 text-gray-500">
                {debouncedSearch || filterStatus !== "todos" ? "Prueba con otro nombre o estado." : "Registra el primero para que los adoptantes lo conozcan."}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-100">
              {animals.map((dog) => (
                <li key={dog.id} className="group flex items-center gap-4 px-5 py-4 transition hover:bg-surface-50 sm:px-6">
                  <button onClick={() => handleViewAnimal(dog.id)} className="shrink-0" aria-label={`Ver ${dog.name}`}>
                    {dog.photo ? (
                      <img src={urlFromBackend(dog.photo)} alt="" className="h-14 w-14 rounded-full border-2 border-gray-900 object-cover" />
                    ) : (
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-surface-200 text-surface-700">
                        <Dog className="h-6 w-6" />
                      </span>
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button onClick={() => handleViewAnimal(dog.id)} className="font-display text-xl font-semibold text-gray-900 hover:text-primary-700">
                        {dog.name}
                      </button>
                      <Badge variant={dog.statusColor as any} size="sm" dot>
                        {dog.statusLabel}
                      </Badge>
                    </div>
                    <p className="mt-0.5 truncate text-sm text-gray-500">
                      {dog.ageDisplay} · {dog.breed} · {dog.size}
                    </p>
                  </div>

                  <div className="hidden max-w-[16rem] flex-wrap justify-end gap-1 lg:flex">
                    {Array.isArray(dog.health) && dog.health.length > 0 ? (
                      dog.health.slice(0, 3).map((h, i) => (
                        <span key={i} className="rounded-full bg-clinic-50 px-2.5 py-0.5 text-xs font-medium text-clinic-700">
                          {h}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-gray-400">Sin datos de salud</span>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1 sm:opacity-60 sm:transition sm:group-hover:opacity-100">
                    <button onClick={() => handleViewAnimal(dog.id)} title="Ver detalles" className="grid h-9 w-9 place-items-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleEditAnimal(dog.id)} title="Editar" className="grid h-9 w-9 place-items-center rounded-lg text-gray-500 hover:bg-primary-50 hover:text-primary-700">
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteAnimal(dog.id, dog.name)}
                      title="Eliminar"
                      disabled={!!deletingId}
                      className="grid h-9 w-9 place-items-center rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Paginación */}
          {!animalsLoading && !animalsError && pagination.total > 0 && (
            <div className="flex flex-col items-center justify-between gap-3 border-t border-gray-100 px-6 py-4 sm:flex-row">
              <p className="text-sm text-gray-500">
                Mostrando <strong className="text-gray-800">{animals.length}</strong> de <strong className="text-gray-800">{pagination.total}</strong> animales de compañía
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={pagination.page === 1}
                  className="grid h-9 w-9 place-items-center rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                  aria-label="Página anterior"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    onClick={() => setCurrentPage(n)}
                    className={`h-9 min-w-[2.25rem] rounded-lg px-2 text-sm font-semibold ${
                      pagination.page === n ? "bg-primary-600 text-white" : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={pagination.page === pagination.totalPages}
                  className="grid h-9 w-9 place-items-center rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-30"
                  aria-label="Página siguiente"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Modal de vista rápida del animal */}
      {viewModal.isOpen && viewModal.animal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setViewModal({ isOpen: false })}
        >
          <div 
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl animate-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-3xl font-semibold text-gray-900">{viewModal.animal.name}</h2>
                  <p className="text-sm text-gray-600 mt-1">{viewModal.animal.breed}</p>
                </div>
                <button
                  onClick={() => setViewModal({ isOpen: false })}
                  className="grid h-10 w-10 place-items-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Foto */}
              {viewModal.animal.photo && (
                <div className="mb-5 overflow-hidden rounded-2xl">
                  <img
                    src={urlFromBackend(viewModal.animal.photo)}
                    alt={viewModal.animal.name}
                    className="h-72 w-full object-cover"
                  />
                </div>
              )}

              {/* Información básica */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="rounded-xl bg-surface-50 p-3">
                  <p className="text-xs text-gray-600 mb-1">Edad</p>
                  <p className="font-semibold text-gray-900">{viewModal.animal.ageDisplay}</p>
                </div>
                <div className="rounded-xl bg-surface-50 p-3">
                  <p className="text-xs text-gray-600 mb-1">Tamaño</p>
                  <p className="font-semibold text-gray-900">{viewModal.animal.size}</p>
                </div>
                <div className="rounded-xl bg-surface-50 p-3">
                  <p className="text-xs text-gray-600 mb-1">Género</p>
                  <p className="font-semibold text-gray-900">{viewModal.animal.gender === 'MALE' ? 'Macho' : 'Hembra'}</p>
                </div>
                <div className="rounded-xl bg-surface-50 p-3">
                  <p className="text-xs text-gray-600 mb-1">Energía</p>
                  <p className="font-semibold text-gray-900">{viewModal.animal.energy}</p>
                </div>
              </div>

              {/* Estado de salud */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Estado de salud</h3>
                <div className="flex flex-wrap gap-2">
                  {viewModal.animal.health && Array.isArray(viewModal.animal.health) && viewModal.animal.health.length > 0 ? (
                    viewModal.animal.health.map((h: string, i: number) => (
                      <Badge key={i} variant="info" size="sm">{h}</Badge>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500">Sin datos</span>
                  )}
                </div>
              </div>

              {/* Estado */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Disponibilidad</h3>
                <Badge variant={viewModal.animal.statusColor as any} size="sm">
                  {viewModal.animal.statusLabel}
                </Badge>
              </div>

              {/* Resumen clínico */}
              {viewModal.animal.clinicalSummary && (
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Resumen clínico</h3>
                  <p className="text-sm text-gray-700">{viewModal.animal.clinicalSummary}</p>
                </div>
              )}

              {/* Acciones */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  className="flex-1"
                  onClick={() => {
                    setViewModal({ isOpen: false });
                    handleEditAnimal(viewModal.animal.id);
                  }}
                >
                  <Edit className="h-4 w-4" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setViewModal({ isOpen: false })}
                >
                  Cerrar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Diálogo de confirmación para eliminar */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={() => setConfirmDialog({ isOpen: false })}
        onConfirm={confirmDelete}
        title="Eliminar animal de compañía"
        message={`¿Estás seguro de que deseas eliminar a ${confirmDialog.animalName || "este animal"}? Esta acción no se puede deshacer.`}
        confirmText="Sí, eliminar"
        cancelText="Cancelar"
        variant="danger"
        isLoading={!!deletingId}
      />
    </div>
  );
}

export default FoundationDashboard;
