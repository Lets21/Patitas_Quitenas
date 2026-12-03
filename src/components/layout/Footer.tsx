import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const cols = [
    {
      title: 'Adopción',
      links: [
        { to: '/catalog', label: 'Animales de compañía en adopción' },
        { to: '/process', label: 'Cómo funciona' },
        { to: '/register', label: 'Crear mi cuenta' },
        { to: '/faq', label: 'Preguntas frecuentes' },
      ],
    },
    {
      title: 'Proyecto',
      links: [
        { to: '/about', label: 'Nosotros' },
        { to: '/contact', label: 'Contacto' },
        { to: '/privacy', label: 'Privacidad' },
        { to: '/terms', label: 'Términos de uso' },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-primary-900 text-primary-100">
      {/* Silueta de montañas (Pichincha) */}
      <svg aria-hidden className="absolute inset-x-0 top-0 h-10 w-full text-surface-100" viewBox="0 0 1440 40" preserveAspectRatio="none" fill="currentColor">
        <path d="M0 0h1440v8l-120 22-90-14-140 26-110-30-160 28-120-18-150 20-130-26-140 24-110-16L0 30z" />
      </svg>

      <div className="page relative pb-10 pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <img src="/images/logo-256.png" alt="" className="h-16 w-16" loading="lazy" />
              <span className="font-display text-2xl font-semibold text-white">
                Huellitas <span className="italic text-accent-300">Quiteñas</span>
              </span>
            </div>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-primary-200">
              Unimos a familias de Quito con animales de compañía que esperan un hogar. Fundaciones, clínicas veterinarias y adoptantes en un mismo
              proceso, transparente y acompañado.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-primary-300">
              <MapPin className="h-4 w-4" /> Quito, Ecuador
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent-300">{c.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-[15px] text-primary-100 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-accent-300">Escríbenos</h3>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <a href="mailto:lets.crp@outlook.com" className="inline-flex items-center gap-2 hover:text-white">
                  <Mail className="h-4 w-4" /> lets.crp@outlook.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/593960152853" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4" /> +593 96 015 2853 <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-primary-300 sm:flex-row sm:justify-between">
          <p>© {year} Huellitas Quiteñas. Todos los derechos reservados.</p>
          <p>Hecho con cariño para los animales de compañía de Quito 🐾</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
