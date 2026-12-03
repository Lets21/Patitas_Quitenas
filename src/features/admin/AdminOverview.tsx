import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  TrendingUp,
  TrendingDown,
  Building2,
  Stethoscope,
  Heart,
  Dog,
  ClipboardList,
  BarChart3,
  Settings,
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { http } from "@/lib/http";
import { StatCard } from "@/components/ui/StatCard";
import { PageHeader } from "@/components/shell/RoleShell";
import { Button } from "@/components/ui/Button";

interface SystemStats {
  totalUsers: number;
  activeUsers: number;
  adoptionsThisMonth: number;
  totalAnimals: number;
  availableAnimals: number;
  pendingApplications: number;
  totalApplications: number;
  activeFundations: number;
  activeClinics: number;
}

interface StatsGrowth {
  users: number;
  activeUsers: number;
  adoptions: number;
}

function Growth({ value, label = "este mes" }: { value: number; label?: string }) {
  if (!value) return <span className="text-gray-400">Sin cambios {label}</span>;
  const up = value > 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span className={`inline-flex items-center gap-1 font-semibold ${up ? "text-primary-600" : "text-red-600"}`}>
      <Icon className="h-3.5 w-3.5" />
      {up ? "+" : ""}
      {value}% <span className="font-normal text-gray-400">{label}</span>
    </span>
  );
}

export default function AdminOverview() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<SystemStats>({
    totalUsers: 0,
    activeUsers: 0,
    adoptionsThisMonth: 0,
    totalAnimals: 0,
    availableAnimals: 0,
    pendingApplications: 0,
    totalApplications: 0,
    activeFundations: 0,
    activeClinics: 0,
  });
  const [growth, setGrowth] = useState<StatsGrowth>({ users: 0, activeUsers: 0, adoptions: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await http.get("/admin/overview");
        if (response.data.ok) {
          setStats(response.data.stats);
          if (response.data.stats.growth) setGrowth(response.data.stats.growth);
        }
      } catch (err) {
        console.error("Error fetching admin stats:", err);
        setError("No se pudieron cargar las estadísticas del sistema");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="page py-10">
        <div className="mb-8 h-12 w-96 animate-pulse rounded-2xl bg-surface-200" />
        <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-36 animate-pulse rounded-2xl bg-surface-200" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page py-16">
        <div className="mx-auto max-w-md rounded-3xl border border-red-100 bg-white p-10 text-center shadow-soft">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-red-50 text-red-500">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h2 className="text-2xl font-semibold">{error}</h2>
          <Button className="mt-6" onClick={() => window.location.reload()}>Reintentar</Button>
        </div>
      </div>
    );
  }

  // Embudo de adopción (datos reales del backend)
  const funnelMax = Math.max(1, stats.totalAnimals, stats.totalApplications);
  const funnel = [
    { label: "Animales de compañía registrados", value: stats.totalAnimals, cls: "bg-night-200" },
    { label: "Disponibles para adopción", value: stats.availableAnimals, cls: "bg-night-300" },
    { label: "Solicitudes recibidas", value: stats.totalApplications, cls: "bg-night-400" },
    { label: "Solicitudes pendientes", value: stats.pendingApplications, cls: "bg-accent-400" },
    { label: "Adopciones este mes", value: stats.adoptionsThisMonth, cls: "bg-primary-500" },
  ];

  // Puntos de atención calculados a partir de los datos
  const inactive = Math.max(0, stats.totalUsers - stats.activeUsers);
  const attention = [
    stats.pendingApplications > 0 && {
      tone: "warn",
      text: `${stats.pendingApplications} solicitud${stats.pendingApplications === 1 ? "" : "es"} esperan respuesta de las fundaciones`,
      to: "/fundacion/solicitudes",
    },
    inactive > 0 && {
      tone: "info",
      text: `${inactive} cuenta${inactive === 1 ? "" : "s"} inactiva${inactive === 1 ? "" : "s"}`,
      to: "/admin/usuarios",
    },
    stats.activeClinics === 0 && { tone: "warn", text: "No hay clínicas veterinarias activas", to: "/admin/usuarios" },
  ].filter(Boolean) as { tone: "warn" | "info"; text: string; to: string }[];

  const actions = [
    { icon: Users, title: "Usuarios", desc: "Cuentas, roles y accesos", to: "/admin/usuarios" },
    { icon: BarChart3, title: "Analítica", desc: "Tendencias y reportes", to: "/analitica" },
    { icon: Mail, title: "Mensajes", desc: "Formulario de contacto", to: "/admin/contactos" },
    { icon: Settings, title: "Sistema", desc: "Parámetros de la plataforma", to: "/admin/sistema" },
  ];

  return (
    <div className="page py-8 lg:py-10">
      <PageHeader
        eyebrow="Administración"
        title="Resumen de la plataforma"
        subtitle="Cómo está funcionando Huellitas Quiteñas hoy."
      />

      {/* Indicadores */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
        <StatCard label="Usuarios" value={stats.totalUsers} icon={Users} tone="night" hint={<Growth value={growth.users} />} />
        <StatCard
          label="Usuarios activos"
          value={stats.activeUsers}
          icon={UserCheck}
          tone="forest"
          ratio={stats.totalUsers ? stats.activeUsers / stats.totalUsers : 0}
          hint={<Growth value={growth.activeUsers} />}
        />
        <StatCard label="Animales de compañía" value={stats.totalAnimals} icon={Dog} tone="clay" hint={`${stats.availableAnimals} disponibles`} />
        <StatCard label="Adopciones del mes" value={stats.adoptionsThisMonth} icon={Heart} tone="teal" hint={<Growth value={growth.adoptions} label="vs. mes anterior" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Embudo */}
        <section className="rounded-[2rem] border-2 border-gray-900 bg-white p-6 shadow-toy lg:col-span-3">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Embudo de adopción</h2>
              <p className="text-sm text-gray-500">Del registro del animal de compañía a su nuevo hogar</p>
            </div>
            <button onClick={() => navigate("/analitica")} className="text-sm font-semibold text-night-600 hover:text-night-800">
              Ver analítica →
            </button>
          </div>
          <ul className="space-y-4">
            {funnel.map((f) => (
              <li key={f.label}>
                <div className="mb-1.5 flex items-baseline justify-between text-sm">
                  <span className="text-gray-600">{f.label}</span>
                  <span className="font-display text-xl font-semibold text-gray-900">{f.value}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div className={`h-full rounded-full ${f.cls} transition-all duration-700`} style={{ width: `${Math.max(2, (f.value / funnelMax) * 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-6 lg:col-span-2">
          {/* Ecosistema */}
          <section className="rounded-[2rem] border-2 border-gray-900 bg-night-900 p-6 text-night-100 shadow-toy">
            <h2 className="text-xl font-semibold text-white">Red de aliados</h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/5 p-4">
                <Building2 className="h-5 w-5 text-night-300" />
                <p className="mt-3 font-display text-3xl font-semibold text-white">{stats.activeFundations}</p>
                <p className="text-sm text-night-300">Fundaciones activas</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <Stethoscope className="h-5 w-5 text-night-300" />
                <p className="mt-3 font-display text-3xl font-semibold text-white">{stats.activeClinics}</p>
                <p className="text-sm text-night-300">Clínicas activas</p>
              </div>
            </div>
          </section>

          {/* Atención */}
          <section className="rounded-[2rem] border-2 border-gray-900 bg-white p-6 shadow-toy">
            <h2 className="text-xl font-semibold">Requiere atención</h2>
            {attention.length === 0 ? (
              <p className="mt-4 flex items-center gap-2 text-sm text-primary-700">
                <CheckCircle2 className="h-5 w-5" /> Todo en orden por ahora.
              </p>
            ) : (
              <ul className="mt-4 space-y-2">
                {attention.map((a) => (
                  <li key={a.text}>
                    <button
                      onClick={() => navigate(a.to)}
                      className="group flex w-full items-center gap-3 rounded-2xl bg-surface-50 p-3 text-left text-sm transition hover:bg-surface-100"
                    >
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${a.tone === "warn" ? "bg-accent-100 text-accent-600" : "bg-night-50 text-night-600"}`}>
                        {a.tone === "warn" ? <ClipboardList className="h-4 w-4" /> : <Users className="h-4 w-4" />}
                      </span>
                      <span className="flex-1 text-gray-700">{a.text}</span>
                      <ArrowRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      {/* Accesos rápidos */}
      <section className="mt-8">
        <h2 className="mb-4 text-xl font-semibold">Accesos rápidos</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {actions.map((a) => (
            <button
              key={a.title}
              onClick={() => navigate(a.to)}
              className="group rounded-[1.6rem] border-2 border-gray-900 bg-white p-5 text-left shadow-toy-sm transition-all hover:-translate-y-1 hover:shadow-toy"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-night-50 text-night-600 transition group-hover:bg-night-600 group-hover:text-white">
                <a.icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold text-gray-900">{a.title}</p>
              <p className="text-sm text-gray-500">{a.desc}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
