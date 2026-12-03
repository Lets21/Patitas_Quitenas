// src/pages/CatalogPage.tsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Heart,
  Eye,
  SlidersHorizontal,
  Ruler,
  Cake,
  Stethoscope,
  Users,
  Zap,
  X,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Baby,
  Cat,
  Dog,
  Building2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { apiClient, urlFromBackend } from "@/lib/api";
import { useAuthStore } from "@/lib/auth";

// ========= Tipos “seguros para UI” =========
type Size = "SMALL" | "MEDIUM" | "LARGE";
type Energy = "LOW" | "MEDIUM" | "HIGH";
type AState = "AVAILABLE" | "RESERVED" | "ADOPTED" | "RESCUED" | "QUARANTINE";

type DisplayAnimal = {
  id: string;
  name: string;
  photos: string[];
  clinicalSummary: string;
  state: AState;
  attributes: {
    age: number;
    size: Size;
    breed: string;
    gender: "MALE" | "FEMALE";
    energy: Energy;
    coexistence: { children: boolean; cats: boolean; dogs: boolean };
  };
  personality?: { sociability?: number; energy?: number; training?: number; adaptability?: number };
  compatibility?: { kids?: boolean; cats?: boolean; dogs?: boolean; apartment?: boolean };
  clinicalHistory?: { lastVaccination?: string | null; sterilized?: boolean; conditions?: string | null };
  matchScore?: number; // Score de compatibilidad del sistema de matching (0-100)
};

type LocalFilters = {
  size?: Size[];
  energy?: Energy[];
  q?: string;
  ageGroup?: string[];
  sterilized?: boolean;
  hasConditions?: boolean;
  compatibility?: string[];
  personalityMin?: { sociability?: number; adaptability?: number; training?: number };
};

// ========= Utilidades de UI =========
const SIZE_OPTIONS: Size[] = ["SMALL", "MEDIUM", "LARGE"];
const ENERGY_OPTIONS: Energy[] = ["LOW", "MEDIUM", "HIGH"];
const AGE_GROUPS = [
  { value: "PUPPY", label: "Cachorro (< 1 año)", min: 0, max: 11 },     // 0-11 meses
  { value: "YOUNG", label: "Joven (1-2 años)", min: 12, max: 35 },      // 12-35 meses
  { value: "ADULT", label: "Adulto (3-6 años)", min: 36, max: 83 },     // 36-83 meses
  { value: "SENIOR", label: "Senior (7+ años)", min: 84, max: 300 },    // 84+ meses
];
const COMPATIBILITY_OPTIONS = [
  { value: "kids", label: "Niños" },
  { value: "cats", label: "Gatos" },
  { value: "dogs", label: "Otros animales de compañía" },
  { value: "apartment", label: "Apartamento" },
];

const sizeLabel = (s: Size) => (s === "SMALL" ? "Pequeño" : s === "MEDIUM" ? "Mediano" : "Grande");
const energyLabel = (e: Energy) => (e === "LOW" ? "Tranquilo" : e === "MEDIUM" ? "Moderado" : "Activo");

// Convertir meses a formato legible
const formatAge = (months: number): string => {
  if (months < 12) {
    return `${months} ${months === 1 ? "mes" : "meses"}`;
  }
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  if (remainingMonths === 0) {
    return `${years} ${years === 1 ? "año" : "años"}`;
  }
  return `${years} ${years === 1 ? "año" : "años"} y ${remainingMonths} ${remainingMonths === 1 ? "mes" : "meses"}`;
};

// Bucket de edad basado en meses
const ageBucket = (months: number): string => {
  if (months < 12) return "Cachorro";
  if (months < 36) return "Joven";
  if (months < 84) return "Adulto";
  return "Senior";
};

const stateBadge = (state: AState) => {
  switch (state) {
    case "AVAILABLE":
      return { label: "Disponible", variant: "success" as const };
    case "RESERVED":
      return { label: "Reservado", variant: "warning" as const };
    case "ADOPTED":
      return { label: "Adoptado", variant: "default" as const };
    default:
      return { label: state, variant: "info" as const };
  }
};

// ========= Normalizador para UI =========
const PLACEHOLDER =
  "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=1200";

function normalizeAnimal(raw: any): DisplayAnimal | null {
  const realId = raw?.id ?? raw?._id;
  if (!realId) return null; // sin id, no mostramos esta tarjeta
  
  // Convertir ObjectId a string si es necesario
  const stringId = String(realId);

  const attrs = raw?.attributes ?? {};
  
  // CORRECCIÓN: Priorizar ageMonths (edad real en meses) sobre attributes.age (años)
  let ageInMonths: number;
  if (raw?.ageMonths !== undefined && raw.ageMonths !== null) {
    // Usar ageMonths directamente si existe
    ageInMonths = Number(raw.ageMonths);
  } else if (attrs?.age !== undefined && attrs.age !== null) {
    // Convertir años a meses si solo tenemos años
    ageInMonths = Number(attrs.age) * 12;
  } else {
    // Fallback a 0 meses
    ageInMonths = 0;
  }
  
  if (!Number.isFinite(ageInMonths) || ageInMonths < 0) return null;

  const photos: string[] =
    Array.isArray(raw?.photos) && raw.photos.length ? raw.photos : [PLACEHOLDER];

  const clamp5 = (n: number | undefined) => Math.max(0, Math.min(5, Number(n ?? 0)));
  const toBool = (v: any) => {
    if (v === true || v === 1 || String(v).toLowerCase() === "true") return true;
    if (v === false || v === 0 || String(v).toLowerCase() === "false") return false;
    return undefined;
  };

  return {
    id: stringId,
    name: String(raw?.name ?? "Sin nombre"),
    photos,
    clinicalSummary: String(raw?.clinicalSummary ?? ""),
    state: (raw?.state ?? "AVAILABLE") as AState,
    attributes: {
      age: ageInMonths, // Ahora en meses, no años
      size: (attrs?.size ?? raw?.size ?? "MEDIUM") as Size,
      breed: String(attrs?.breed ?? raw?.breed ?? "Mestizo"),
      gender: (attrs?.gender ?? raw?.gender ?? "FEMALE") as "MALE" | "FEMALE",
      energy: (attrs?.energy ?? raw?.energy ?? "MEDIUM") as Energy,
      coexistence: {
        children: Boolean(attrs?.coexistence?.children ?? raw?.goodWith?.children ?? false),
        cats: Boolean(attrs?.coexistence?.cats ?? raw?.goodWith?.cats ?? false),
        dogs: Boolean(attrs?.coexistence?.dogs ?? raw?.goodWith?.dogs ?? false),
      },
    },
    personality: raw.personality
      ? {
          sociability: clamp5(raw.personality.sociability),
          energy: clamp5(raw.personality.energy),
          training: clamp5(raw.personality.training),
          adaptability: clamp5(raw.personality.adaptability),
        }
      : undefined,
    compatibility: raw.compatibility
      ? {
          kids: toBool(raw.compatibility.kids),
          cats: toBool(raw.compatibility.cats),
          dogs: toBool(raw.compatibility.dogs),
          apartment: toBool(raw.compatibility.apartment),
        }
      : undefined,
    clinicalHistory: raw.clinicalHistory
      ? {
          lastVaccination: raw.clinicalHistory.lastVaccination ?? null,
          sterilized: toBool(raw.clinicalHistory.sterilized),
          conditions: raw.clinicalHistory.conditions ?? null,
        }
      : undefined,
  };
}

const CatalogPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [userLoaded, setUserLoaded] = useState(false);
  
  
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<LocalFilters>({});

  const [animals, setAnimals] = useState<DisplayAnimal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [skipped, setSkipped] = useState(0);
  const [hasUserPreferences, setHasUserPreferences] = useState(false);
  const [matchScores, setMatchScores] = useState<Map<string, number>>(new Map());
  const [matchDistances, setMatchDistances] = useState<Map<string, number>>(new Map());
  const [matchRankings, setMatchRankings] = useState<Map<string, number>>(new Map());

  // Estados para secciones colapsables
  const [openSections, setOpenSections] = useState({
    size: true,
    age: true,
    health: true,
    compatibility: true,
    energy: true,
  });

  // Estado para bottom sheet móvil
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Esperar a que el usuario se cargue desde localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      setUserLoaded(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [user]);

  // Función para manejar el click en "Adoptar"
  function handleAdoptClick(animalId: string) {
    const nextPath = `/adoptar/${animalId}/aplicar`;
    if (!user || user.role !== "ADOPTANTE") {
      navigate(`/login?next=${encodeURIComponent(nextPath)}`, { replace: true });
    } else {
      navigate(nextPath);
    }
  }

  // Carga desde API
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await apiClient.getAnimals();
        const list = (res as any)?.animals ?? (res as any)?.data?.animals ?? res;

        if (!Array.isArray(list)) {
          throw new Error("Respuesta inesperada del servidor.");
        }

        const normalized: DisplayAnimal[] = [];
        let skippedCount = 0;

        for (const item of list) {
          const n = normalizeAnimal(item);
          if (n) normalized.push(n);
          else skippedCount++;
        }

        if (mounted) {
          setAnimals(normalized);
          setSkipped(skippedCount);
        }
      } catch (e: any) {
        if (mounted) setError(e?.message || "Error cargando catálogo");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // Cargar recomendaciones si el usuario tiene preferencias completadas (ordenamiento silencioso)
  useEffect(() => {
    if (!userLoaded) return;
    if (!user || user.role !== "ADOPTANTE") return;
    if (animals.length === 0) return;
    
    (async () => {
      try {
        // Verificar preferencias directamente del usuario
        const prefs = (user as any)?.profile?.preferences;
        
        if (!prefs || !prefs.completed) return;
        
        setHasUserPreferences(true);
        
        // Cargar recomendaciones del sistema de matching (para ordenamiento silencioso)
        try {
          const response = await apiClient.getRecommendations();
          const matches = response?.matches || [];
          
          if (Array.isArray(matches) && matches.length > 0) {
            // Crear mapas de datos de matching por ID de animal (para ordenamiento silencioso)
            const scoresMap = new Map<string, number>();
            const distancesMap = new Map<string, number>();
            const rankingsMap = new Map<string, number>();
            
            matches.forEach((match: any) => {
              // El backend devuelve animalId directamente, o dentro de animal
              const animalId = String(match.animalId || match.animal?.id || match.animal?._id);
              // Usar datos del sistema de matching
              const score = match.score || match.matchScore || 0;
              const distance = match.distance || 0;
              const rank = match.rank || 0;
              
              scoresMap.set(animalId, score);
              distancesMap.set(animalId, distance);
              rankingsMap.set(animalId, rank);
            });
            
            // Guardar datos para ordenamiento silencioso (sin mostrar al usuario)
            setMatchScores(scoresMap);
            setMatchDistances(distancesMap);
            setMatchRankings(rankingsMap);
          }
        } catch (err) {
          // Falló el matching, continuar mostrando catálogo sin ordenamiento
        }
      } catch (err) {
        // Error general, continuar mostrando catálogo
      }
    })();
  }, [user, animals.length, userLoaded]);

  // Filtro en memoria y aplicar datos de matching
  const filteredAnimals = useMemo(() => {
    let list = animals.map(animal => ({
      ...animal,
      matchScore: matchScores.get(animal.id),
      matchDistance: matchDistances.get(animal.id),
      matchRank: matchRankings.get(animal.id)
    }));

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.attributes.breed.toLowerCase().includes(q)
      );
    }

    if (filters.size?.length) {
      list = list.filter((a) => filters.size!.includes(a.attributes.size));
    }

    if (filters.energy?.length) {
      list = list.filter((a) => filters.energy!.includes(a.attributes.energy));
    }

    // Filtro por grupo de edad
    if (filters.ageGroup?.length) {
      list = list.filter((a) => {
        return filters.ageGroup!.some((groupValue) => {
          const group = AGE_GROUPS.find((g) => g.value === groupValue);
          if (!group) return false;
          return a.attributes.age >= group.min && a.attributes.age <= group.max;
        });
      });
    }

    // Filtro por esterilización
    if (filters.sterilized !== undefined) {
      list = list.filter((a) => a.clinicalHistory?.sterilized === filters.sterilized);
    }

    // Filtro por condiciones médicas
    if (filters.hasConditions !== undefined) {
      list = list.filter((a) => {
        const hasConditions = !!a.clinicalHistory?.conditions && a.clinicalHistory.conditions.trim() !== "";
        return filters.hasConditions ? hasConditions : !hasConditions;
      });
    }

    // Filtro por compatibilidad
    if (filters.compatibility?.length) {
      list = list.filter((a) => {
        return filters.compatibility!.every((comp) => {
          if (comp === "kids") return a.compatibility?.kids === true;
          if (comp === "cats") return a.compatibility?.cats === true;
          if (comp === "dogs") return a.compatibility?.dogs === true;
          if (comp === "apartment") return a.compatibility?.apartment === true;
          return true;
        });
      });
    }

    // (personalityMin existe en el tipo, pero todavía no lo usas visualmente)

    // Ordenamiento silencioso por compatibilidad (si el usuario tiene preferencias)
    if (hasUserPreferences && matchScores.size > 0) {
      list.sort((a, b) => {
        const scoreA = a.matchScore || 0;
        const scoreB = b.matchScore || 0;
        return scoreB - scoreA; // Mayor score primero
      });
    }

    return list;
  }, [animals, searchTerm, filters, hasUserPreferences, matchScores, matchDistances, matchRankings]);

  const toggleFilter = <T extends string>(key: keyof LocalFilters, value: T) => {
    setFilters((prev) => {
      const arr = (prev[key] as T[] | undefined) ?? [];
      const exists = arr.includes(value);
      const next = exists ? arr.filter((v) => v !== value) : [...arr, value];
      return { ...prev, [key]: next.length ? next : undefined };
    });
  };

  // Contar filtros activos
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.size?.length) count += filters.size.length;
    if (filters.energy?.length) count += filters.energy.length;
    if (filters.ageGroup?.length) count += filters.ageGroup.length;
    if (filters.sterilized !== undefined) count++;
    if (filters.hasConditions !== undefined) count++;
    if (filters.compatibility?.length) count += filters.compatibility.length;
    return count;
  }, [filters]);

  const clearAllFilters = () => {
    setSearchTerm("");
    setFilters({});
  };

  // ── Piezas de UI de filtros ──
  const chip = (active: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all ${
      active
        ? "border-primary-600 bg-primary-600 text-white shadow-sm"
        : "border-gray-200 bg-white text-gray-700 hover:border-primary-300 hover:text-primary-700"
    }`;

  const FilterGroup = ({
    id,
    icon: Icon,
    title,
    children,
  }: {
    id: keyof typeof openSections;
    icon: React.ElementType;
    title: string;
    children: React.ReactNode;
  }) => (
    <div className="border-b border-gray-100 py-5 first:pt-0 last:border-0">
      <button onClick={() => toggleSection(id)} className="group flex w-full items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
          <Icon className="h-4 w-4 text-accent-500" />
          {title}
        </span>
        {openSections[id] ? (
          <ChevronUp className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
        )}
      </button>
      {openSections[id] && <div className="mt-3 flex flex-wrap gap-2">{children}</div>}
    </div>
  );

  const compatIcon: Record<string, React.ElementType> = { kids: Baby, cats: Cat, dogs: Dog, apartment: Building2 };

  // Render común del contenido de filtros (se reutiliza en desktop y móvil)
  const renderFiltersContent = (isMobile = false) => (
    <div className={isMobile ? "p-5" : ""}>
      <FilterGroup id="size" icon={Ruler} title="Tamaño">
        {SIZE_OPTIONS.map((size) => (
          <button key={size} className={chip(!!filters.size?.includes(size))} onClick={() => toggleFilter("size", size)}>
            {sizeLabel(size)}
          </button>
        ))}
      </FilterGroup>

      <FilterGroup id="age" icon={Cake} title="Edad">
        {AGE_GROUPS.map((g) => (
          <button key={g.value} className={chip(!!filters.ageGroup?.includes(g.value))} onClick={() => toggleFilter("ageGroup", g.value)}>
            {g.label}
          </button>
        ))}
      </FilterGroup>

      <FilterGroup id="energy" icon={Zap} title="Nivel de energía">
        {ENERGY_OPTIONS.map((e) => (
          <button key={e} className={chip(!!filters.energy?.includes(e))} onClick={() => toggleFilter("energy", e)}>
            {energyLabel(e)}
          </button>
        ))}
      </FilterGroup>

      <FilterGroup id="compatibility" icon={Users} title="Se lleva bien con">
        {COMPATIBILITY_OPTIONS.map((c) => {
          const I = compatIcon[c.value];
          return (
            <button key={c.value} className={chip(!!filters.compatibility?.includes(c.value))} onClick={() => toggleFilter("compatibility", c.value)}>
              {I && <I className="h-4 w-4" />}
              {c.label}
            </button>
          );
        })}
      </FilterGroup>

      <FilterGroup id="health" icon={Stethoscope} title="Salud">
        <button
          className={chip(filters.sterilized === true)}
          onClick={() => setFilters((prev) => ({ ...prev, sterilized: prev.sterilized === true ? undefined : true }))}
        >
          Esterilizado
        </button>
        <button
          className={chip(filters.hasConditions === false)}
          onClick={() => setFilters((prev) => ({ ...prev, hasConditions: prev.hasConditions === false ? undefined : false }))}
        >
          Sin condiciones médicas
        </button>
      </FilterGroup>

      <div className={`flex gap-2 ${isMobile ? "sticky bottom-0 -mx-5 -mb-5 border-t border-gray-100 bg-white p-4" : "pt-2"}`}>
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" className={isMobile ? "flex-1" : "w-full"} onClick={clearAllFilters}>
            <X className="h-4 w-4" /> Limpiar ({activeFiltersCount})
          </Button>
        )}
        {isMobile && (
          <Button size="md" className="flex-1" onClick={() => setMobileFiltersOpen(false)}>
            Ver {filteredAnimals.length} resultado{filteredAnimals.length !== 1 ? "s" : ""}
          </Button>
        )}
      </div>
    </div>
  );

  // Recorta razas muy largas
  const formatBreed = (breedName: string) => {
    if (breedName.length <= 30) return breedName;
    const withoutParens = breedName.split("(")[0].trim();
    if (withoutParens.length <= 30) return withoutParens;
    if (breedName.includes("+")) {
      const parts = breedName.split("+").map((p) => p.trim());
      return `${parts[0].split(" ")[0]} + ${parts[1].split(" ")[0]}`;
    }
    return breedName.substring(0, 27) + "…";
  };

  // ── Estados de carga y error ──
  if (loading) {
    return (
      <div className="page py-12">
        <div className="mb-10 h-14 w-2/3 animate-pulse rounded-2xl bg-surface-200" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-3xl bg-white shadow-soft">
              <div className="aspect-[4/5] animate-pulse bg-surface-200" />
              <div className="space-y-3 p-5">
                <div className="h-6 w-1/2 animate-pulse rounded-lg bg-surface-200" />
                <div className="h-4 w-3/4 animate-pulse rounded-lg bg-surface-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page grid min-h-[70vh] place-items-center py-12">
        <div className="max-w-md rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-soft">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-accent-50 text-accent-500">
            <Dog className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-semibold">No pudimos cargar a los animales de compañía</h2>
          <p className="mb-6 mt-2 text-gray-500">{error}</p>
          <Button onClick={() => window.location.reload()}>Reintentar</Button>
        </div>
      </div>
    );
  }

  const showMatch = hasUserPreferences && matchScores.size > 0;

  return (
    <>
      {/* Hoja de filtros (móvil) */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/40 backdrop-blur-sm lg:hidden" onClick={() => setMobileFiltersOpen(false)}>
          <div
            className="max-h-[88vh] w-full animate-slide-up overflow-y-auto rounded-t-[2rem] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-5 py-4">
              <div className="mx-auto absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-gray-200" />
              <h2 className="font-display text-xl font-semibold">Filtros</h2>
              <button onClick={() => setMobileFiltersOpen(false)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-gray-100" aria-label="Cerrar filtros">
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderFiltersContent(true)}
          </div>
        </div>
      )}

      <div className="pb-24">
        {/* Encabezado */}
        <section className="relative overflow-hidden border-b border-surface-300 bg-surface-50">
          <div className="absolute inset-0 bg-paws opacity-60" />
          <div className="page relative py-12 lg:py-16">
            <p className="eyebrow">
              <Heart className="h-4 w-4" /> Animales de compañía en adopción
            </p>
            <h1 className="mt-3 max-w-3xl text-balance text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {filteredAnimals.length} {filteredAnimals.length === 1 ? "animal de compañía espera" : "animales de compañía esperan"}{" "}
              <span className="italic text-primary-600">conocerte</span>
            </h1>
            {showMatch ? (
              <p className="mt-4 flex max-w-2xl items-start gap-2 text-lg text-gray-600">
                <Sparkles className="mt-1 h-5 w-5 shrink-0 text-accent-500" />
                Los ordenamos según tu compatibilidad, calculada por nuestro modelo de IA a partir de tus preferencias.
              </p>
            ) : user?.role === "ADOPTANTE" ? (
              <p className="mt-4 max-w-2xl text-lg text-gray-600">
                Completa tus preferencias para ver tu porcentaje de compatibilidad con cada animal de compañía.
              </p>
            ) : (
              <p className="mt-4 max-w-2xl text-lg text-gray-600">
                <Link to="/register" className="font-semibold text-accent-600 underline decoration-accent-300 underline-offset-4 hover:text-accent-700">
                  Crea tu cuenta
                </Link>{" "}
                y nuestro modelo de IA te dirá con quién eres más compatible.
              </p>
            )}

            {/* Búsqueda */}
            <div className="mt-8 flex max-w-2xl gap-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Busca por nombre o raza…"
                  aria-label="Buscar animales de compañía"
                  className="h-14 w-full rounded-full border border-gray-200 bg-white pl-14 pr-5 text-base shadow-soft outline-none transition focus:border-primary-400 focus:ring-4 focus:ring-primary-100"
                />
              </div>
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full border border-gray-200 bg-white shadow-soft lg:hidden"
                aria-label="Abrir filtros"
              >
                <SlidersHorizontal className="h-5 w-5 text-gray-700" />
                {activeFiltersCount > 0 && (
                  <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-accent-500 text-xs font-bold text-white">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>

            {skipped > 0 && (
              <p className="mt-4 text-sm text-gray-400">
                {skipped} registro{skipped === 1 ? "" : "s"} no se muestra{skipped === 1 ? "" : "n"} por datos incompletos.
              </p>
            )}
          </div>
        </section>

        <div className="page mt-10 flex flex-col gap-10 lg:flex-row">
          {/* Filtros (escritorio) */}
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="sticky top-24 rounded-3xl border border-gray-200/70 bg-white p-6 shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                  <SlidersHorizontal className="h-5 w-5 text-gray-500" /> Filtros
                </h2>
                {activeFiltersCount > 0 && (
                  <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-xs font-bold text-accent-700">{activeFiltersCount}</span>
                )}
              </div>
              {renderFiltersContent(false)}
            </div>
          </aside>

          {/* Resultados */}
          <div className="min-w-0 flex-1">
            {filteredAnimals.length === 0 ? (
              <div className="flex flex-col items-center rounded-3xl border border-dashed border-surface-400 bg-surface-50 px-6 py-20 text-center">
                <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-surface-200 text-surface-700">
                  <Search className="h-9 w-9" />
                </div>
                <h3 className="text-2xl font-semibold">Nadie coincide con esa búsqueda</h3>
                <p className="mt-2 max-w-sm text-gray-500">Prueba quitando algún filtro: a veces el compañero ideal no es el que imaginabas.</p>
                <Button variant="outline" className="mt-6" onClick={clearAllFilters}>
                  Limpiar filtros
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredAnimals.map((animal, index) => {
                  const b = stateBadge(animal.state);
                  const { age, breed, size, energy, gender } = animal.attributes;
                  const score = animal.matchScore;
                  const pct = score !== undefined ? Math.round(score > 1 ? score : score * 100) : undefined;
                  const adopted = animal.state === "ADOPTED";
                  const traits = [
                    animal.clinicalHistory?.sterilized && { icon: ShieldCheck, label: "Esterilizado" },
                    animal.compatibility?.kids && { icon: Baby, label: "Niños" },
                    animal.compatibility?.cats && { icon: Cat, label: "Gatos" },
                    animal.compatibility?.dogs && { icon: Dog, label: "Otros animales" },
                    animal.compatibility?.apartment && { icon: Building2, label: "Depto." },
                  ].filter(Boolean) as { icon: React.ElementType; label: string }[];

                  return (
                    <article
                      key={animal.id}
                      className="group flex animate-rise flex-col overflow-hidden rounded-3xl border border-gray-200/70 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
                    >
                      <Link to={`/adoptar/${animal.id}`} className="relative block aspect-[4/5] overflow-hidden bg-surface-200">
                        <img
                          src={urlFromBackend(animal.photos?.[0] || "")}
                          alt={`Foto de ${animal.name}`}
                          loading="lazy"
                          className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${adopted ? "grayscale" : ""}`}
                        />
                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-950/85 via-gray-950/30 to-transparent" />

                        <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-2">
                          {animal.state !== "AVAILABLE" ? (
                            <Badge variant={b.variant} dot className="bg-white/95 shadow-sm">{b.label}</Badge>
                          ) : <span />}
                          {showMatch && pct !== undefined && (
                            <span
                              className="flex items-center gap-1.5 rounded-full bg-white/95 py-1 pl-1.5 pr-3 text-sm font-bold text-primary-800 shadow-sm backdrop-blur"
                              title="Compatibilidad calculada por el modelo de IA"
                            >
                              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent-500 text-white">
                                <Sparkles className="h-3.5 w-3.5" />
                              </span>
                              {pct}%
                            </span>
                          )}
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                          <div className="flex items-baseline gap-2">
                            <h3 className="font-display text-3xl font-semibold text-white">{animal.name}</h3>
                            <span className="text-lg text-white/80" aria-label={gender === "MALE" ? "Macho" : "Hembra"}>
                              {gender === "MALE" ? "♂" : "♀"}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-sm text-white/80" title={breed}>{formatBreed(breed)}</p>
                        </div>
                      </Link>

                      <div className="flex flex-1 flex-col p-5">
                        <dl className="grid grid-cols-3 divide-x divide-gray-100 rounded-2xl bg-surface-50 py-3 text-center">
                          <div>
                            <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Edad</dt>
                            <dd className="mt-0.5 text-sm font-semibold text-gray-800" title={formatAge(age)}>{ageBucket(age)}</dd>
                          </div>
                          <div>
                            <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Tamaño</dt>
                            <dd className="mt-0.5 text-sm font-semibold text-gray-800">{sizeLabel(size)}</dd>
                          </div>
                          <div>
                            <dt className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">Energía</dt>
                            <dd className="mt-0.5 text-sm font-semibold text-gray-800">{energyLabel(energy)}</dd>
                          </div>
                        </dl>

                        {traits.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {traits.map((t) => (
                              <span key={t.label} className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700">
                                <t.icon className="h-3.5 w-3.5" /> {t.label}
                              </span>
                            ))}
                          </div>
                        )}

                        {animal.clinicalSummary && (
                          <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-gray-500">{animal.clinicalSummary}</p>
                        )}

                        <div className="mt-auto flex gap-2 pt-5">
                          <Link to={`/adoptar/${animal.id}`} className="flex-1">
                            <Button variant="ghost" size="sm" className="w-full bg-gray-100 hover:bg-gray-200">
                              <Eye className="h-4 w-4" /> Conocer
                            </Button>
                          </Link>
                          <Button
                            variant="secondary"
                            size="sm"
                            className="flex-1"
                            onClick={() => handleAdoptClick(animal.id)}
                            disabled={adopted}
                            title={adopted ? "Este animal de compañía ya fue adoptado" : `Iniciar adopción de ${animal.name}`}
                          >
                            <Heart className="h-4 w-4" /> Adoptar
                          </Button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {!user && filteredAnimals.length > 0 && (
              <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl bg-primary-900 p-8 text-white sm:flex-row">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-accent-300">
                    <Sparkles className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-white">¿No sabes por quién empezar?</p>
                    <p className="text-primary-200">Responde unas preguntas y te mostramos tu compatibilidad con cada uno.</p>
                  </div>
                </div>
                <Link to="/register">
                  <Button variant="secondary">
                    Descubrir mi match <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CatalogPage;
