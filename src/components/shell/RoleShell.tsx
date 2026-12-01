import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, X, ArrowLeft, type LucideIcon } from "lucide-react";
import { clsx } from "clsx";
import { useAuthStore } from "@/lib/auth";

export type ShellTheme = "foundation" | "clinic" | "admin";

export interface ShellNavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
  /** Rutas adicionales que también marcan este ítem como activo */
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

/**
 * Colores por rol. Cada panel se reconoce al instante por su barra lateral:
 *  - Fundación: verde bosque con acento terracota
 *  - Clínica: turquesa clínico
 *  - Admin: noche andina (índigo profundo)
 */
const THEMES: Record<
  ShellTheme,
  { aside: string; brandSub: string; item: string; active: string; activeIcon: string; divider: string; userCard: string; topbar: string }
> = {
  foundation: {
    aside: "bg-primary-900 text-primary-50",
    brandSub: "text-primary-300",
    item: "text-primary-100/80 hover:bg-white/5 hover:text-white",
    active: "bg-white/10 text-white shadow-[inset_3px_0_0_theme(colors.accent.400)]",
    activeIcon: "text-accent-300",
    divider: "border-white/10",
    userCard: "bg-white/5",
    topbar: "bg-primary-900 text-white",
  },
  clinic: {
    aside: "bg-clinic-900 text-clinic-50",
    brandSub: "text-clinic-300",
    item: "text-clinic-100/80 hover:bg-white/5 hover:text-white",
    active: "bg-white/10 text-white shadow-[inset_3px_0_0_theme(colors.clinic.300)]",
    activeIcon: "text-clinic-200",
    divider: "border-white/10",
    userCard: "bg-white/5",
    topbar: "bg-clinic-900 text-white",
  },
  admin: {
    aside: "bg-night-950 text-night-50",
    brandSub: "text-night-300",
    item: "text-night-200/80 hover:bg-white/5 hover:text-white",
    active: "bg-white/10 text-white shadow-[inset_3px_0_0_theme(colors.night.300)]",
    activeIcon: "text-night-200",
    divider: "border-white/10",
    userCard: "bg-white/5",
    topbar: "bg-night-950 text-white",
  },
};

export default function RoleShell({ theme, logo, orgName, roleLabel, homeTo, groups }: RoleShellProps) {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const t = THEMES[theme];

  // Cerrar el menú móvil al cambiar de ruta
  useEffect(() => setOpen(false), [pathname]);

  const first = String(user?.profile?.firstName ?? "").trim();
  const last = String(user?.profile?.lastName ?? "").trim();
  const fullName = [first, last].filter(Boolean).join(" ") || String(user?.email ?? "Usuario");
  const initials = fullName
    .split(/\s+/)
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const viewingAsAdmin = user?.role === "ADMIN" && theme !== "admin";

  const handleLogout = async () => {
    try {
      await Promise.resolve(logout());
    } finally {
      navigate("/", { replace: true });
    }
  };

  const nav = (
    <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
      {viewingAsAdmin && (
        <Link
          to="/admin"
          className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al panel de administración
        </Link>
      )}
      {groups.map((group, gi) => (
        <div key={gi}>
          {group.title && (
            <p className={clsx("mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em]", t.brandSub)}>
              {group.title}
            </p>
          )}
          <ul className="space-y-1">
            {group.items.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => {
                    const on = isActive || !!item.alsoActive?.(pathname);
                    return clsx(
                      "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors",
                      on ? t.active : t.item
                    );
                  }}
                >
                  {({ isActive }) => {
                    const on = isActive || !!item.alsoActive?.(pathname);
                    return (
                      <>
                        <item.icon className={clsx("h-[18px] w-[18px] shrink-0", on ? t.activeIcon : "opacity-70 group-hover:opacity-100")} />
                        <span className="truncate">{item.label}</span>
                      </>
                    );
                  }}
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
      <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1 shadow-sm">
        <img src={logo} alt={orgName} className="h-full w-full object-contain" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-display text-[17px] font-semibold text-white">{orgName}</span>
        <span className={clsx("block text-xs font-medium", t.brandSub)}>{roleLabel}</span>
      </span>
    </Link>
  );

  const userCard = (
    <div className={clsx("m-3 flex items-center gap-3 rounded-2xl p-3", t.userCard)}>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 text-sm font-bold text-white">
        {initials}
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate text-sm font-semibold text-white">{fullName}</span>
        <span className={clsx("block truncate text-xs", t.brandSub)}>{String(user?.email ?? "")}</span>
      </span>
      <button
        onClick={handleLogout}
        title="Cerrar sesión"
        aria-label="Cerrar sesión"
        className="grid h-9 w-9 place-items-center rounded-lg text-white/70 transition hover:bg-white/10 hover:text-white"
      >
        <LogOut className="h-[18px] w-[18px]" />
      </button>
    </div>
  );

  return (
    <>
      {/* Barra lateral (escritorio) */}
      <aside
        data-role-shell
        className={clsx("fixed inset-y-0 left-0 z-40 hidden w-[17rem] flex-col lg:flex", t.aside)}
      >
        <div className={clsx("border-b px-5 py-5", t.divider)}>{brand}</div>
        {nav}
        <div className={clsx("border-t", t.divider)}>{userCard}</div>
      </aside>

      {/* Barra superior (móvil / tablet) */}
      <header className={clsx("sticky top-0 z-40 flex h-16 items-center justify-between px-4 lg:hidden", t.topbar)}>
        {brand}
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menú"
          className="grid h-10 w-10 place-items-center rounded-xl hover:bg-white/10"
        >
          <Menu className="h-6 w-6" />
        </button>
      </header>

      {/* Menú móvil */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(false)} />
          <div className={clsx("absolute inset-y-0 left-0 flex w-[85%] max-w-xs flex-col shadow-2xl animate-[slide-in_.25s_ease-out]", t.aside)}>
            <div className={clsx("flex items-center justify-between border-b px-4 py-4", t.divider)}>
              {brand}
              <button onClick={() => setOpen(false)} aria-label="Cerrar menú" className="grid h-9 w-9 place-items-center rounded-lg hover:bg-white/10">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
            <div className={clsx("border-t", t.divider)}>{userCard}</div>
          </div>
        </div>
      )}
    </>
  );
}

/** Encabezado de página reutilizable dentro de los paneles */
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
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}
