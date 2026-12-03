import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Paw, DogDoodle, CatDoodle, PawTrail } from '@/components/pet/Doodles';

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
      title: 'El proyecto',
      links: [
        { to: '/about', label: 'Nosotros' },
        { to: '/contact', label: 'Contacto' },
        { to: '/privacy', label: 'Privacidad' },
        { to: '/terms', label: 'Términos de uso' },
      ],
    },
  ];

  return (
    <footer className="relative mt-10 border-t-2 border-gray-900 bg-primary-700 text-primary-100">
      {/* Perrito y gatito sobre el borde */}
      <div aria-hidden className="absolute -top-[5.2rem] left-8 flex items-end text-gray-900 sm:left-16">
        <DogDoodle className="h-24 w-24" />
        <CatDoodle className="-ml-4 h-[4.5rem] w-[4.5rem]" />
      </div>
      <div className="bg-paws absolute inset-0 opacity-25" />

      <div className="page relative pb-8 pt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-gray-900 bg-primary-500 shadow-toy-sm">
                <img src="/images/logo-256.png" alt="" className="h-14 w-14" loading="lazy" />
              </span>
              <span className="font-display text-2xl font-semibold text-white">
                Huellitas <span className="text-sun-300">Quiteñas</span>
              </span>
            </div>
            <p className="mt-5 max-w-md leading-relaxed text-primary-100">
              Unimos a familias de Quito con animales de compañía que esperan un hogar. Fundaciones, clínicas veterinarias y adoptantes en un
              mismo proceso, transparente y acompañado.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-200">
              <MapPin className="h-4 w-4" /> Quito, Ecuador
            </p>
          </div>

          {cols.map((c, ci) => (
            <div key={c.title} className={ci === 0 ? "lg:col-span-3" : "lg:col-span-2"}>
              <h3 className="font-hand text-2xl font-bold text-sun-300">{c.title}</h3>
              <ul className="mt-3 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="group inline-flex items-center gap-1.5 text-primary-50 transition hover:text-white">
                      <Paw className="h-4 w-4 shrink-0 -rotate-12 text-primary-400 transition group-hover:text-sun-300" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-3">
            <h3 className="font-hand text-2xl font-bold text-sun-300">Escríbenos</h3>
            <ul className="mt-3 space-y-3">
              <li>
                <a href="mailto:lets.crp@outlook.com" className="inline-flex items-center gap-2 hover:text-white">
                  <Mail className="h-4 w-4" /> lets.crp@outlook.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/593960152853" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4" /> +593 96 015 2853
                </a>
              </li>
            </ul>
          </div>
        </div>

        <PawTrail count={12} className="mt-12 h-6 w-full text-primary-500" />
        <div className="mt-4 flex flex-col gap-2 text-sm text-primary-200 sm:flex-row sm:justify-between">
          <p>© {year} Huellitas Quiteñas. Todos los derechos reservados.</p>
          <p className="font-hand text-lg">hecho con cariño para cada huellita de Quito</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
