import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, ListChecks, ChevronDown, Sparkles, CalendarDays, LayoutDashboard } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuthStore } from '../../lib/auth';
import { roleHome, type AppRole } from '@/app/roleHome';
import { Button } from '../ui/Button';
import { PawHeart } from '@/components/pet/Doodles';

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
        className="group flex items-center gap-2 rounded-full border-2 border-gray-900 bg-white py-1 pl-1 pr-3 transition hover:bg-surface-50"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-gray-900 bg-sun-300">
          {avatarUrl ? (
            <img src={avatarUrl} alt={fullName} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <span className="font-display text-xs font-semibold text-gray-900">{initials}</span>
          )}
        </span>
        <span className="hidden max-w-[9rem] truncate text-sm font-semibold text-gray-800 sm:block">{fullName.split(' ')[0]}</span>
        <ChevronDown className={clsx('h-4 w-4 text-gray-500 transition', open && 'rotate-180')} />
      </button>

      {open && (
        <div role="menu" className="absolute right-0 z-50 mt-3 w-64 animate-rise rounded-3xl border-2 border-gray-900 bg-white p-2 shadow-toy">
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
      'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-display text-[15.5px] font-medium transition-colors',
      isActive ? 'bg-sun-300 text-gray-900' : 'text-gray-700 hover:bg-surface-100 hover:text-gray-900'
    );

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={clsx(
          'mx-auto max-w-7xl rounded-full border-2 border-gray-900 bg-white/95 backdrop-blur transition-shadow duration-300',
          scrolled ? 'shadow-toy' : 'shadow-toy-sm'
        )}
      >
        <div className="flex h-16 items-center justify-between gap-4 pl-2 pr-2 sm:pr-3">
          {/* Marca */}
          <Link to="/" className="group flex items-center gap-2.5 select-none">
            <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-gray-900 bg-primary-500 transition-transform duration-500 group-hover:rotate-[-12deg]">
              <img src="/images/logo-256.png" alt="" className="h-10 w-10 object-contain" />
            </span>
            <span className="font-display text-xl font-semibold leading-none text-gray-900 sm:text-[22px]">
              Huellitas <span className="text-primary-600">Quiteñas</span>
            </span>
          </Link>

          {/* Navegación escritorio */}
          <nav className="hidden items-center gap-0.5 lg:flex">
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
                    <PawHeart className="h-4 w-4" /> Quiero adoptar
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-gray-900 bg-sun-300 text-gray-900 lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {isMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl animate-rise lg:hidden">
          <div className="rounded-[2rem] border-2 border-gray-900 bg-white p-3 shadow-toy">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  clsx('flex items-center gap-2 rounded-2xl px-4 py-3 font-display text-lg', isActive ? 'bg-sun-200 text-gray-900' : 'text-gray-700')
                }
              >
                {item.icon && <item.icon className="h-4 w-4" />}
                {item.label}
              </NavLink>
            ))}
            <div className="my-2 border-t-2 border-dashed border-surface-300" />
            {isAuthenticated ? (
              <div className="space-y-1">
                <p className="px-4 pb-1 pt-1 font-hand text-xl font-bold text-gray-500">{fullName}</p>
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
                  <Button variant="outline" className="w-full">Iniciar sesión</Button>
                </Link>
                <Link to="/register">
                  <Button variant="secondary" className="w-full">Registrarme</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
