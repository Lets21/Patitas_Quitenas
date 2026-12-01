import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, ListChecks, ChevronDown, Sparkles, CalendarDays, LayoutDashboard, Heart } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuthStore } from '../../lib/auth';
import { roleHome, type AppRole } from '@/app/roleHome';
import { Button } from '../ui/Button';

/* ── Chip de usuario (avatar + nombre + menú) ── */
function UserChip({
  fullName,
  email,
  avatarUrl,
  isAdopter,
  panelTo,
  onLogout,
}: {
  fullName: string;
  email?: string;
  avatarUrl?: string;
  isAdopter: boolean;
  panelTo?: string;
  onLogout: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const nav = useNavigate();

  const initials = (fullName || email || '?')
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const go = (to: string) => {
    setOpen(false);
    nav(to);
  };

  const item = 'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-surface-100';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="group flex items-center gap-2 rounded-full border border-gray-200 bg-white py-1 pl-1 pr-3 shadow-sm transition hover:shadow-soft"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-accent-100">
          {avatarUrl ? (
            <img src={avatarUrl} alt={fullName} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <span className="text-xs font-bold text-accent-700">{initials}</span>
          )}
        </span>
        <span className="hidden max-w-[9rem] truncate text-sm font-semibold text-gray-800 sm:block">{fullName.split(' ')[0]}</span>
        <ChevronDown className={clsx('h-4 w-4 text-gray-500 transition', open && 'rotate-180')} />
      </button>

      {open && (
        <div role="menu" className="absolute right-0 z-50 mt-2 w-64 animate-rise rounded-2xl border border-gray-200 bg-white p-2 shadow-lift">
          <div className="mb-1 border-b border-gray-100 px-3 pb-3 pt-2">
            <p className="truncate text-sm font-semibold text-gray-900">{fullName}</p>
            {email && <p className="truncate text-xs text-gray-500">{email}</p>}
          </div>
          {panelTo && (
            <button onClick={() => go(panelTo)} className={item}>
              <LayoutDashboard className="h-4 w-4 text-gray-500" /> Ir a mi panel
            </button>
          )}
          <button onClick={() => go('/profile')} className={item}>
            <User className="h-4 w-4 text-gray-500" /> Mi perfil
          </button>
          {isAdopter && (
            <>
              <button onClick={() => go('/recommendations')} className={clsx(item, 'text-accent-700')}>
                <Sparkles className="h-4 w-4" /> Recomendados para mí
              </button>
              <button onClick={() => go('/mis-solicitudes')} className={item}>
                <ListChecks className="h-4 w-4 text-gray-500" /> Mis solicitudes
              </button>
              <button onClick={() => go('/mis-citas')} className={item}>
                <CalendarDays className="h-4 w-4 text-gray-500" /> Mis citas
              </button>
            </>
          )}
          <div className="my-1 h-px bg-gray-100" />
          <button onClick={() => { setOpen(false); onLogout(); }} className={clsx(item, 'text-red-600 hover:bg-red-50')}>
            <LogOut className="h-4 w-4" /> Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}

/* ── HEADER PÚBLICO ── */
export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const nav = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => setIsMenuOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    nav('/login');
  };

  const isAdopter = user?.role === 'ADOPTANTE';
  const panelTo = user && !isAdopter ? roleHome[user.role as AppRole] : undefined;

  const navItems = isAdopter
    ? [
        { to: '/catalog', label: 'Explorar' },
        { to: '/recommendations', label: 'Para ti', icon: Sparkles },
        { to: '/mis-solicitudes', label: 'Mis solicitudes' },
        { to: '/mis-citas', label: 'Mis citas' },
      ]
    : [
        { to: '/catalog', label: 'Adoptar' },
        { to: '/process', label: 'Cómo funciona' },
        { to: '/about', label: 'Nosotros' },
        { to: '/faq', label: 'Preguntas' },
        { to: '/contact', label: 'Contacto' },
      ];

  const fullName = `${user?.profile?.firstName ?? ''} ${user?.profile?.lastName ?? ''}`.trim() || 'Usuario';
  const profile = (user?.profile ?? {}) as Record<string, any>;
  const email: string | undefined = user?.email || profile.email;
  const avatarUrl: string | undefined = profile.avatarUrl || profile.photoUrl;

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors',
      isActive ? 'bg-primary-900 text-white' : 'text-gray-700 hover:bg-gray-900/5 hover:text-gray-900'
    );

  return (
    <header
      className={clsx(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled ? 'border-b border-gray-200/70 bg-surface-50/85 shadow-[0_8px_30px_-18px_rgba(47,40,34,.35)] backdrop-blur-lg' : 'bg-transparent'
      )}
    >
      <div className="page">
        <div className="flex h-[72px] items-center justify-between gap-4">
          {/* Marca */}
          <Link to="/" className="group flex items-center gap-2.5 select-none">
            <img src="/images/logo-256.png" alt="" className="h-11 w-11 object-contain transition-transform duration-500 group-hover:rotate-[-8deg]" />
            <span className="font-display text-[21px] font-semibold leading-none tracking-tight text-gray-900">
              Huellitas <span className="italic text-primary-600">Quiteñas</span>
            </span>
          </Link>

          {/* Navegación escritorio */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkCls}>
                {item.icon && <item.icon className="h-4 w-4" />}
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Acciones */}
          <div className="hidden items-center gap-2 lg:flex">
            {isAuthenticated ? (
              <UserChip fullName={fullName} email={email} avatarUrl={avatarUrl} isAdopter={isAdopter} panelTo={panelTo} onLogout={handleLogout} />
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">Iniciar sesión</Button>
                </Link>
                <Link to="/register">
                  <Button variant="secondary" size="sm">
                    <Heart className="h-4 w-4 fill-current" /> Quiero adoptar
                  </Button>
                </Link>
              </>
            )}
          </div>

          {/* Botón menú móvil */}
          <button
            className="grid h-11 w-11 place-items-center rounded-full text-gray-700 hover:bg-gray-900/5 lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="animate-rise pb-6 lg:hidden">
            <div className="rounded-3xl border border-gray-200 bg-white p-3 shadow-lift">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    clsx('flex items-center gap-2 rounded-2xl px-4 py-3 text-base font-medium', isActive ? 'bg-primary-50 text-primary-800' : 'text-gray-700')
                  }
                >
                  {item.icon && <item.icon className="h-4 w-4" />}
                  {item.label}
                </NavLink>
              ))}
              <div className="my-2 h-px bg-gray-100" />
              {isAuthenticated ? (
                <div className="space-y-1">
                  <p className="px-4 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-gray-400">{fullName}</p>
                  {panelTo && (
                    <Link to={panelTo} className="flex items-center gap-2 rounded-2xl px-4 py-3 text-gray-700">
                      <LayoutDashboard className="h-4 w-4" /> Ir a mi panel
                    </Link>
                  )}
                  <Link to="/profile" className="flex items-center gap-2 rounded-2xl px-4 py-3 text-gray-700">
                    <User className="h-4 w-4" /> Mi perfil
                  </Link>
                  <button onClick={handleLogout} className="flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-red-600">
                    <LogOut className="h-4 w-4" /> Cerrar sesión
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 p-1">
                  <Link to="/login">
                    <Button variant="outline" size="md" className="w-full">Iniciar sesión</Button>
                  </Link>
                  <Link to="/register">
                    <Button variant="secondary" size="md" className="w-full">Registrarme</Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
