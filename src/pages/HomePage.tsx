import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Heart,
  ArrowRight,
  Sparkles,
  Home as HomeIcon,
  Clock,
  Baby,
  HeartHandshake,
  Stethoscope,
  ShieldCheck,
  Search,
  FileText,
  CalendarCheck,
  PawPrint,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

/* Perros reales de la Fundación PAE (fotos en /public/images).
   Las fotos son flyers con texto a la izquierda: se recortan hacia la derecha. */
const DOGS = [
  { name: 'Lana', img: '/images/lana.jpg', note: 'Cariñosa y tranquila' },
  { name: 'Bimba', img: '/images/bimba.jpg', note: 'Siempre sonriendo' },
  { name: 'Shasta', img: '/images/shasta.jpg', note: 'Curiosa y juguetona' },
  { name: 'África', img: '/images/africa.jpg', note: 'Cachorra dulce' },
  { name: 'Elena', img: '/images/elena.jpg', note: 'Le encantan las mantas' },
  { name: 'Shanon', img: '/images/shanon.jpg', note: 'Pequeña y leal' },
];

/** Foto de perro recortada para ocultar el texto del flyer */
function DogPhoto({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-surface-200 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full scale-[1.42] object-cover object-[74%_62%] transition-transform duration-700 group-hover:scale-[1.4]"
      />
    </div>
  );
}

export const HomePage: React.FC = () => {
  // Usuario autenticado → su panel correspondiente
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  if (token && userStr) {
    try {
      const user = JSON.parse(userStr);
      if (user?.role) {
        const paths: Record<string, string> = {
          FUNDACION: '/fundacion',
          ADOPTANTE: '/catalog',
          CLINICA: '/clinica',
          ADMIN: '/admin',
        };
        return <Navigate to={paths[user.role] || '/catalog'} replace />;
      }
    } catch (error) {
      console.error('Error parsing user data:', error);
    }
  }

  return (
    <div className="overflow-x-clip">
      {/* ═════════ HERO ═════════ */}
      <section className="relative -mt-[72px] pt-[72px]">
        <div className="absolute inset-0 -z-10 bg-paws opacity-70" />
        <div className="absolute -right-40 -top-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-accent-200/40 blur-3xl" />
        <div className="absolute -left-32 top-1/2 -z-10 h-80 w-80 rounded-full bg-primary-200/40 blur-3xl" />

        <div className="page grid items-center gap-14 pb-20 pt-12 lg:grid-cols-12 lg:pb-28 lg:pt-16">
          <div className="lg:col-span-6">
            <p className="eyebrow animate-rise">
              <PawPrint className="h-4 w-4" /> Adopción responsable en Quito
            </p>
            <h1 className="mt-5 animate-rise text-balance text-5xl font-semibold leading-[1.02] delay-100 sm:text-6xl lg:text-7xl">
              Cada huella merece{' '}
              <span className="relative whitespace-nowrap italic text-primary-600">
                un hogar
                <svg aria-hidden viewBox="0 0 300 20" className="absolute -bottom-2 left-0 h-3 w-full text-accent-400" preserveAspectRatio="none">
                  <path d="M3 14 C 60 4, 140 4, 297 12" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              .
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-gray-600 delay-200 sm:text-xl">
              Te ayudamos a encontrar al animal de compañía que encaja con tu vida: cuéntanos cómo vives y nuestro sistema de inteligencia artificial
              te muestra con quién eres más compatible.
            </p>
            <div className="mt-9 flex animate-rise flex-col gap-3 delay-300 sm:flex-row">
              <Link to="/catalog">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <Heart className="h-5 w-5 fill-current" /> Conocer a los animales de compañía
                </Button>
              </Link>
              <Link to="/process">
                <Button variant="ghost" size="lg" className="w-full sm:w-auto">
                  Cómo funciona <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex animate-rise items-center gap-4 delay-400">
              <div className="flex -space-x-3">
                {DOGS.slice(0, 4).map((d) => (
                  <DogPhoto key={d.name} src={d.img} alt={d.name} className="h-11 w-11 rounded-full ring-4 ring-surface-100" />
                ))}
              </div>
              <p className="text-sm leading-snug text-gray-600">
                En alianza con la <strong className="text-gray-900">Fundación PAE</strong>
                <br />y la <strong className="text-gray-900">Clínica Veterinaria UDLA</strong>
              </p>
            </div>
          </div>

          {/* Collage de polaroids */}
          <div className="relative mx-auto h-[460px] w-full max-w-[520px] sm:h-[540px] lg:col-span-6">
            {[
              { d: DOGS[2], cls: 'left-0 top-10 w-[52%] -rotate-[7deg]', delay: '' },
              { d: DOGS[0], cls: 'right-0 top-0 w-[56%] rotate-[5deg] z-10', delay: 'delay-200' },
              { d: DOGS[1], cls: 'left-[18%] bottom-0 w-[58%] -rotate-[2deg] z-20', delay: 'delay-400' },
            ].map(({ d, cls, delay }) => (
              <figure
                key={d.name}
                className={`group absolute animate-rise rounded-2xl bg-white p-3 pb-4 shadow-lift transition-transform duration-500 hover:z-30 hover:rotate-0 hover:scale-[1.03] ${cls} ${delay}`}
              >
                <DogPhoto src={d.img} alt={`${d.name}, en adopción`} className="aspect-[3/3.6] rounded-xl" />
                <figcaption className="mt-3 flex items-baseline justify-between px-1">
                  <span className="font-display text-xl font-semibold text-gray-900">{d.name}</span>
                  <span className="text-xs text-gray-500">{d.note}</span>
                </figcaption>
              </figure>
            ))}

            {/* Chip de compatibilidad */}
            <div className="absolute -right-6 bottom-2 z-30 hidden w-56 animate-float rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-lift backdrop-blur sm:block">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-600">
                <Sparkles className="h-4 w-4" /> Match con IA
              </div>
              <p className="mt-2 text-sm leading-snug text-gray-700">Compatibilidad según tu vivienda, tiempo libre y familia.</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-200">
                <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-primary-400 to-primary-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ ELLOS TE ESPERAN ═════════ */}
      <section className="border-y border-surface-300 bg-surface-50 py-20">
        <div className="page">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Hoy esperan hogar</p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Ponles nombre a tu próxima foto familiar</h2>
            </div>
            <Link to="/catalog" className="group inline-flex items-center gap-2 font-semibold text-primary-700 hover:text-primary-900">
              Ver a todos <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
            {DOGS.map((d, i) => (
              <Link
                key={d.name}
                to="/catalog"
                className="group w-[62%] shrink-0 snap-start sm:w-auto"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <DogPhoto src={d.img} alt={`${d.name}, en adopción`} className="aspect-[3/4] rounded-3xl shadow-soft" />
                <div className="mt-3 px-1">
                  <p className="font-display text-xl font-semibold text-gray-900 group-hover:text-primary-700">{d.name}</p>
                  <p className="text-sm text-gray-500">{d.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════ CÓMO FUNCIONA EL MATCH ═════════ */}
      <section className="relative overflow-hidden bg-primary-900 py-24 text-primary-100">
        <div className="absolute inset-0 bg-grain opacity-60" />
        <div className="page relative grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-accent-300">
              <Sparkles className="h-4 w-4" /> Nuestro diferencial
            </p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              No adoptas al azar.
              <br />
              <span className="italic text-accent-300">Adoptas con datos.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-primary-200">
              Un modelo de aprendizaje automático compara tu perfil con miles de adopciones previas y con las características de cada
              animal de compañía. Así reduces el riesgo de devoluciones y el animal de compañía llega a un hogar donde sí puede estar bien.
            </p>

            <ol className="mt-10 space-y-6">
              {[
                { icon: HomeIcon, t: 'Cuéntanos cómo vives', d: 'Tipo de vivienda, patio, horarios y experiencia previa.' },
                { icon: Sparkles, t: 'El modelo compara', d: 'Analiza energía, tamaño, edad y convivencia de cada animal de compañía.' },
                { icon: Heart, t: 'Ves tus mejores coincidencias', d: 'Ordenadas por porcentaje de compatibilidad.' },
              ].map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-accent-300 ring-1 ring-white/10">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-white">
                      <span className="mr-2 font-display text-accent-300">0{i + 1}</span>
                      {s.t}
                    </p>
                    <p className="mt-1 text-primary-200">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Tarjeta ilustrativa del resultado */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-accent-400/20 blur-2xl" />
            <div className="relative rounded-[2rem] bg-surface-50 p-5 text-gray-800 shadow-2xl">
              <div className="flex items-center justify-between px-1 pb-4">
                <p className="font-display text-lg font-semibold text-gray-900">Tus recomendaciones</p>
                <span className="rounded-full bg-accent-100 px-2.5 py-1 text-xs font-semibold text-accent-700">Ejemplo</span>
              </div>
              {[
                { d: DOGS[0], p: 92, tags: [HomeIcon, Baby] },
                { d: DOGS[4], p: 85, tags: [Clock, HomeIcon] },
                { d: DOGS[3], p: 74, tags: [Baby] },
              ].map(({ d, p, tags }) => (
                <div key={d.name} className="group mb-3 flex items-center gap-4 rounded-2xl bg-white p-3 shadow-soft last:mb-0">
                  <DogPhoto src={d.img} alt={d.name} className="h-16 w-16 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between">
                      <p className="font-semibold text-gray-900">{d.name}</p>
                      <p className="font-display text-xl font-semibold text-primary-600">{p}%</p>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-200">
                      <div className="h-full rounded-full bg-gradient-to-r from-accent-400 to-primary-500" style={{ width: `${p}%` }} />
                    </div>
                    <div className="mt-2 flex gap-1.5 text-gray-400">
                      {tags.map((T, i) => (
                        <T key={i} className="h-3.5 w-3.5" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ UN PROCESO, VARIOS ACTORES ═════════ */}
      <section className="py-24">
        <div className="page">
          <div className="max-w-2xl">
            <p className="eyebrow">Todo conectado</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Una sola plataforma para todos los que cuidan</h2>
            <p className="mt-5 text-lg text-gray-600">
              El adoptante, la fundación y la clínica veterinaria trabajan sobre la misma información. Nadie repite papeles y cada
              decisión queda registrada.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Heart,
                who: 'Adoptantes',
                title: 'Encuentra, aplica y sigue tu proceso',
                points: ['Recomendaciones personalizadas', 'Solicitud guiada paso a paso', 'Agenda tu visita en línea'],
                cls: 'bg-accent-50 ring-accent-200',
                iconCls: 'bg-accent-500 text-white',
              },
              {
                icon: HeartHandshake,
                who: 'Fundaciones',
                title: 'Gestiona animales de compañía y solicitudes sin hojas sueltas',
                points: ['Ficha completa de cada animal de compañía', 'Evaluación con puntaje y semáforo', 'Estadísticas de adopción'],
                cls: 'bg-primary-50 ring-primary-200',
                iconCls: 'bg-primary-600 text-white',
              },
              {
                icon: Stethoscope,
                who: 'Clínicas veterinarias',
                title: 'Historial médico al alcance de todos',
                points: ['Vacunas y esterilización al día', 'Citas coordinadas', 'Validación médica de cada adopción'],
                cls: 'bg-clinic-50 ring-clinic-200',
                iconCls: 'bg-clinic-600 text-white',
              },
            ].map((c) => (
              <article key={c.who} className={`group rounded-3xl p-7 ring-1 ring-inset transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${c.cls}`}>
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${c.iconCls}`}>
                  <c.icon className="h-6 w-6" />
                </span>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">{c.who}</p>
                <h3 className="mt-2 text-2xl font-semibold leading-snug">{c.title}</h3>
                <ul className="mt-5 space-y-2.5">
                  {c.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-gray-700">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" /> {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════ CAMINO DE ADOPCIÓN ═════════ */}
      <section className="border-t border-surface-300 bg-surface-50 py-24">
        <div className="page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">El camino</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">De la primera mirada a casa</h2>
          </div>

          <div className="relative mt-16">
            {/* Rastro de huellas */}
            <div aria-hidden className="absolute left-[12%] right-[12%] top-8 hidden border-t-2 border-dashed border-surface-400 md:block" />
            <ol className="relative grid gap-10 md:grid-cols-4">
              {[
                { icon: Search, t: 'Explora', d: 'Mira perfiles reales y filtra por lo que buscas.' },
                { icon: FileText, t: 'Solicita', d: 'Completa un formulario guiado, sin papeles.' },
                { icon: CalendarCheck, t: 'Conócelo', d: 'La fundación te evalúa y agendan una visita.' },
                { icon: Heart, t: 'Adopta', d: 'Firma, llévalo a casa y recibe seguimiento.' },
              ].map((s, i) => (
                <li key={s.t} className="text-center">
                  <span
                    className={`relative mx-auto grid h-16 w-16 place-items-center rounded-full ring-8 ring-surface-50 ${
                      i === 3 ? 'bg-accent-500 text-white' : 'bg-white text-primary-600 shadow-soft'
                    }`}
                  >
                    <s.icon className={`h-6 w-6 ${i === 3 ? 'fill-current' : ''}`} />
                  </span>
                  <p className="mt-5 font-display text-2xl font-semibold text-gray-900">{s.t}</p>
                  <p className="mx-auto mt-2 max-w-[15rem] text-gray-600">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ═════════ CTA FINAL ═════════ */}
      <section className="py-24">
        <div className="page">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-accent-500 px-8 py-16 text-white shadow-lift sm:px-14 lg:py-20">
            <div className="absolute inset-0 bg-grain opacity-50" />
            <svg aria-hidden className="absolute -bottom-1 left-0 w-full text-accent-600/60" viewBox="0 0 1200 160" preserveAspectRatio="none" fill="currentColor">
              <path d="M0 160V110l140-60 90 40 160-80 120 70 170-60 110 50 150-70 140 70 120-30v130z" />
            </svg>
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-4xl font-semibold text-white sm:text-5xl">¿Listo para cambiar dos vidas?</h2>
                <p className="mt-4 max-w-xl text-lg text-accent-50">
                  La tuya y la de un animal de compañía que lleva tiempo esperando. Crea tu cuenta en dos minutos y descubre tus coincidencias.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link to="/register">
                  <Button variant="dark" size="lg" className="w-full">
                    Crear mi cuenta <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/catalog">
                  <Button size="lg" className="w-full !bg-white !text-accent-700 hover:!bg-accent-50">
                    Ver animales de compañía disponibles
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default HomePage;
