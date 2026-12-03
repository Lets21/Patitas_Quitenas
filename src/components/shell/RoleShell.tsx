import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, X, ArrowLeft, type LucideIcon } from "lucide-react";
import { clsx } from "clsx";
import { useAuthStore } from "@/lib/auth";
import { Paw, DogDoodle, CatDoodle } from "@/components/pet/Doodles";

export type ShellTheme = "foundation" | "clinic" | "admin";

export interface ShellNavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
  alsoActive?: (pathname: string) => boolean;
}
export interface ShellNavGroup {
  title?: string;
  items: ShellNavItem[];
}
interface RoleShellProps {
  theme: ShellTheme;
  logo: string;
  orgName: string;
  roleLabel: string;
  homeTo: string;
  groups: ShellNavGroup[];
}

/** Colores por rol: verde (fundación), turquesa (clínica), noche (admin) */
const THEMES: Record<ShellTheme, { aside: string; sub: string; item: string; paw: string; doodle: string }> = {
  foundation: { aside: "bg-primary-800", sub: "text-primary-200", item: "text-primary-50/85", paw: "text-accent-500", doodle: "text-primary-600" },
  clinic: { aside: "bg-clinic-800", sub: "text-clinic-200", item: "text-clinic-50/85", paw: "text-clinic-500", doodle: "text-clinic-600" },
  admin: { aside: "bg-night-900", sub: "text-night-300", item: "text-night-100/85", paw: "text-sun-500", doodle: "text-night-700" },
};

export default function RoleShell({ theme, logo, orgName, roleLabel, homeTo, groups }: RoleShellProps) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const t = THEMES[theme];

  useEffect(() => setOpen(false), [pathname]);

  const first = String(user?.profile?.firstName ?? "").trim();
  const last = String(user?.profile?.lastName ?? "").trim();
  const fullName = [first, last].filter(Boolean).join(" ") || String(user?.email ?? "Usuario");
  const initials = fullName.split(/\s+/).map((s) => s[0]).join("").slice(0, 2).toUpperCase();
  const viewingAsAdmin = user?.role === "ADMIN" && theme !== "admin";

  const handleLogout = async () => {
    try {
      await Promise.resolve(logout());
    } finally {
      navigate("/", { replace: true });
    }
  };

  const isOn = (item: ShellNavItem, isActive: boolean) => isActive || !!item.alsoActive?.(pathname);

  const nav = (
    <nav className="relative z-10 flex-1 space-y-6 overflow-y-auto px-3 py-4">
      {viewingAsAdmin && (
        <Link to="/admin" className="flex items-center gap-2 rounded-2xl border-2 border-dashed border-white/30 px-3 py-2 text-xs font-bold text-white hover:bg-white/10">
          <ArrowLeft className="h-4 w-4" /> Volver a administración
        </Link>
      )}
      {groups.map((group, gi) => (
        <div key={gi}>
          {group.title && <p className={clsx("mb-1.5 px-3 font-hand text-xl font-bold", t.sub)}>{group.title}</p>}
          <ul className="space-y-1">
            {group.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    clsx(
                      "group flex items-center gap-3 rounded-full px-3 py-2.5 font-display text-[15.5px] font-medium transition-all",
                      isOn(item, isActive)
                        ? "border-2 border-gray-900 bg-white text-gray-900 shadow-toy-sm"
                        : clsx("border-2 border-transparent hover:bg-white/10 hover:text-white", t.item)
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isOn(item, isActive) ? (
                        <Paw className={clsx("h-[18px] w-[18px] shrink-0 -rotate-12", t.paw)} />
                      ) : (
                        <item.icon className="h-[18px] w-[18px] shrink-0 opacity-75 group-hover:opacity-100" />
                      )}
                      <span className="truncate">{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  const brand = (
    <Link to={homeTo} className="flex items-center gap-3 select-none">
      <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-gray-900 bg-white p-1.5 shadow-toy-sm">
        <img src={logo} alt={orgName} className="h-full w-full rounded-full object-contain" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-lg font-semibold text-white">{orgName}</span>
        <span className={clsx("block font-hand text-lg font-bold leading-none", t.sub)}>{roleLabel}</span>
      </span>
    </Link>
  );

  const userCard = (
    <div className="relative z-10 m-3 flex items-center gap-3 rounded-full bg-white/10 p-1.5 pr-2">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-gray-900 bg-sun-300 font-display text-sm font-semibold text-gray-900">
        {initials}
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate font-display text-sm font-semibold text-white">{fullName}</span>
        <span className={clsx("block truncate text-xs", t.sub)}>{String(user?.email ?? "")}</span>
      </span>
      <button onClick={handleLogout} title="Cerrar sesión" aria-label="Cerrar sesión" className="grid h-9 w-9 place-items-center rounded-full text-white/75 hover:bg-white/15 hover:text-white">
        <LogOut className="h-[18px] w-[18px]" />
      </button>
    </div>
  );

  const doodles = (
    <div aria-hidden className={clsx("pointer-events-none absolute bottom-16 right-2 flex items-end opacity-60", t.doodle)}>
      <DogDoodle className="h-24 w-24" />
      <CatDoodle className="-ml-6 h-16 w-16" />
    </div>
  );

  return (
    <>
      {/* Barra lateral flotante (escritorio) */}
      <aside data-role-shell className="fixed inset-y-0 left-0 z-40 hidden w-[17.5rem] p-3 lg:block">
        <div className={clsx("relative flex h-full flex-col overflow-hidden rounded-[2rem] border-2 border-gray-900 shadow-toy", t.aside)}>
          <div className="bg-paws absolute inset-0 opacity-40" />
          <div className="relative z-10 px-4 pb-3 pt-5">{brand}</div>
          {nav}
          {doodles}
          {userCard}
        </div>
      </aside>

      {/* Barra superior (móvil) */}
      <header className={clsx("sticky top-0 z-40 flex h-16 items-center justify-between border-b-2 border-gray-900 px-4 lg:hidden", t.aside)}>
        {brand}
        <button onClick={() => setOpen(true)} aria-label="Abrir menú" className="grid h-10 w-10 place-items-center rounded-full text-white hover:bg-white/10">
          <Menu className="h-6 w-6" />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 animate-fade-in bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className={clsx("absolute inset-y-2 left-2 flex w-[85%] max-w-xs animate-[slide-in_.25s_ease-out] flex-col overflow-hidden rounded-[2rem] border-2 border-gray-900", t.aside)}>
            <div className="flex items-center justify-between px-4 py-4">
              {brand}
              <button onClick={() => setOpen(false)} aria-label="Cerrar menú" className="grid h-9 w-9 place-items-center rounded-full text-white hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
            {userCard}
          </div>
        </div>
      )}
    </>
  );
}

/** Encabezado de página de los paneles: nota manuscrita + título redondeado */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="eyebrow mb-1">
            <Paw className="h-5 w-5 -rotate-12" /> {eyebrow}
          </p>
        )}
        <h1 className="page-title">
          <span className="scribble">{title}</span>
        </h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}
