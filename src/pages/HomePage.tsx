import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Home as HomeIcon, Clock, Baby, HeartHandshake, Stethoscope, Search, FileText, CalendarCheck, Check } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Paw, Bone, Ball, PawHeart, DogDoodle, CatDoodle, HandArrow, PawTrail } from '@/components/pet/Doodles';

/* Animales de compañía reales de la Fundación PAE (fotos en /public/images).
   Las fotos son flyers con texto a la izquierda: se recortan hacia la derecha. */
const PETS = [
  { name: 'Lana', img: '/images/lana.jpg', note: 'amo las siestas' },
  { name: 'Bimba', img: '/images/bimba.jpg', note: 'siempre sonrío' },
  { name: 'Shasta', img: '/images/shasta.jpg', note: '¡a jugar!' },
  { name: 'África', img: '/images/africa.jpg', note: 'soy pequeñita' },
  { name: 'Elena', img: '/images/elena.jpg', note: 'experta en mimos' },
  { name: 'Shanon', img: '/images/shanon.jpg', note: 'leal hasta el fin' },
];

function Photo({ src, alt, className = '', zoom = 'scale-[1.42] group-hover:scale-[1.5]' }: { src: string; alt: string; className?: string; zoom?: string }) {
  return (
    <div className={`overflow-hidden bg-surface-200 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover object-[74%_62%] transition-transform duration-700 ${zoom}`}
      />
    </div>
  );
}

/** Pinza de ropa para el tendedero */
function Clothespin() {
  return (
    <span aria-hidden className="absolute -top-4 left-1/2 z-20 h-8 w-3.5 -translate-x-1/2 rounded-sm border-2 border-gray-900 bg-sun-300">
      <span className="absolute left-1/2 top-2.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-gray-900" />
    </span>
  );
}

export const HomePage: React.FC = () => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  if (token && userStr) {
    try {
      const user = JSON.parse(userStr);
      if (user?.role) {
        const paths: Record<string, string> = { FUNDACION: '/fundacion', ADOPTANTE: '/catalog', CLINICA: '/clinica', ADMIN: '/admin' };
        return <Navigate to={paths[user.role] || '/catalog'} replace />;
      }
    } catch (error) {
      console.error('Error parsing user data:', error);
    }
  }

  return (
    <div className="overflow-x-clip">
      {/* ═════════ HERO ═════════ */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-paws" />
        <div className="page grid items-center gap-12 pb-20 pt-10 lg:grid-cols-12 lg:pb-28 lg:pt-14">
          <div className="lg:col-span-6">
            <p className="eyebrow animate-rise text-[1.7rem]">
              <Paw className="h-6 w-6 -rotate-12" /> ¡Hola, futura familia!
            </p>
            <h1 className="mt-3 animate-rise text-balance text-5xl font-semibold leading-[1.02] delay-100 sm:text-6xl lg:text-[4.6rem]">
              Encuentra a tu nuevo <span className="scribble text-primary-600">mejor amigo</span> en Quito
            </h1>
            <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-gray-600 delay-200 sm:text-xl">
              Cuéntanos cómo vives y nuestra inteligencia artificial te muestra con qué animal de compañía eres más compatible. Sin
              adivinanzas: un hogar que dure para siempre.
            </p>
            <div className="mt-9 flex animate-rise flex-col gap-4 delay-300 sm:flex-row">
              <Link to="/catalog">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  <PawHeart className="h-6 w-6" /> Conocerlos
                </Button>
              </Link>
              <Link to="/process">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  ¿Cómo funciona? <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </div>
            <div className="mt-10 flex animate-rise items-center gap-4 delay-400">
              <div className="flex -space-x-3">
                {PETS.slice(0, 4).map((d) => (
                  <Photo key={d.name} src={d.img} alt={d.name} className="h-12 w-12 rounded-full border-2 border-gray-900" />
                ))}
              </div>
              <p className="text-sm leading-snug text-gray-600">
                Junto a la <strong className="text-gray-900">Fundación PAE</strong>
                <br />y la <strong className="text-gray-900">Clínica Veterinaria UDLA</strong>
              </p>
            </div>
          </div>

          {/* Collage */}
          <div className="relative mx-auto h-[480px] w-full max-w-[540px] sm:h-[560px] lg:col-span-6">
            {/* Foto principal con forma orgánica */}
            <div className="group absolute right-2 top-6 h-[78%] w-[74%] animate-rise">
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-primary-500 blob-1" />
              <Photo src={PETS[1].img} alt="Bimba, en adopción" className="relative h-full w-full border-[3px] border-gray-900 blob-1" />
              {/* Globo de diálogo */}
              <div className="absolute -left-6 top-6 z-20 animate-hop rounded-[1.4rem] border-2 border-gray-900 bg-white px-4 py-2 shadow-toy-sm">
                <p className="font-hand text-2xl font-bold leading-none text-accent-600">¡Adóptame!</p>
                <span className="absolute -bottom-[9px] right-6 h-4 w-4 rotate-45 border-b-2 border-r-2 border-gray-900 bg-white" />
              </div>
            </div>

            {/* Polaroid con cinta */}
            <figure className="group polaroid absolute bottom-0 left-0 z-10 w-[44%] rotate-[-7deg] animate-rise delay-200 transition-transform hover:rotate-[-2deg]">
              <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
              <Photo src={PETS[0].img} alt="Lana, en adopción" className="aspect-square" zoom="scale-[1.75] group-hover:scale-[1.85]" />
              <figcaption className="mt-2 text-center font-hand text-2xl font-bold leading-none text-gray-800">
                Lana <span className="text-accent-500">♥</span> {PETS[0].note}
              </figcaption>
            </figure>

            {/* Placa de compatibilidad */}
            <div className="absolute bottom-10 right-0 z-20 hidden w-44 origin-top rotate-[6deg] animate-wiggle sm:block">
              <div className="mx-auto h-6 w-0.5 bg-gray-900" />
              <div className="rounded-[1.6rem] border-2 border-gray-900 bg-sun-300 p-4 pt-6 text-center shadow-toy">
                <span className="absolute left-1/2 top-[1.85rem] h-3 w-3 -translate-x-1/2 rounded-full border-2 border-gray-900 bg-white" />
                <p className="font-display text-4xl font-semibold leading-none text-gray-900">92%</p>
                <p className="mt-1 text-xs font-bold text-gray-800">compatibles</p>
                <p className="font-hand text-base leading-none text-gray-700">(ejemplo)</p>
              </div>
            </div>

            {/* Adornos */}
            <Ball className="absolute left-[8%] top-2 h-12 w-12 animate-hop text-sun-400 [animation-delay:.4s]" />
            <Bone className="absolute bottom-[40%] left-[-2%] h-8 w-16 rotate-[-20deg] text-accent-300" />
            <Paw className="absolute right-[46%] top-0 h-7 w-7 rotate-12 text-primary-300" />
          </div>
        </div>
      </section>

      {/* ═════════ EL TENDEDERO ═════════ */}
      <section className="relative overflow-hidden border-y-2 border-gray-900 bg-sun-100 py-20">
        <div className="absolute inset-0 bg-dots opacity-70" />
        <div className="page relative">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Hoy esperan un hogar</p>
              <h2 className="mt-2 text-4xl sm:text-5xl">Cuelga su foto en tu refri</h2>
            </div>
            <Link to="/catalog">
              <Button variant="dark">
                Ver a todos <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="relative mt-14">
            {/* Cuerda */}
            <svg aria-hidden className="absolute -left-10 -right-10 top-0 h-10 w-[calc(100%+5rem)] text-gray-900" viewBox="0 0 1200 40" preserveAspectRatio="none">
              <path d="M0 4 Q 600 46 1200 4" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
            <div className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 pt-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
              {PETS.map((d, i) => (
                <Link
                  key={d.name}
                  to="/catalog"
                  className="group polaroid relative w-[58%] shrink-0 snap-start transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-105 sm:w-auto"
                  style={{ transform: `rotate(${[-4, 3, -2, 4, -3, 2][i]}deg)`, marginTop: `${[10, 22, 30, 30, 22, 10][i]}px` }}
                >
                  <Clothespin />
                  <Photo src={d.img} alt={`${d.name}, en adopción`} className="aspect-[4/5]" />
                  <p className="mt-2 text-center font-hand text-[1.6rem] font-bold leading-none text-gray-900">{d.name}</p>
                  <p className="text-center font-hand text-lg leading-tight text-gray-500">{d.note}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ MATCH CON IA ═════════ */}
      <section className="relative bg-primary-700 py-24 text-primary-50">
        <div className="absolute inset-0 bg-paws opacity-30" />
        <div className="page relative grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-sun-300">
              <Sparkles className="h-5 w-5" /> nuestro superpoder
            </p>
            <h2 className="mt-2 text-4xl text-white sm:text-5xl">
              No es suerte.
              <br />
              <span className="text-sun-300">Es compatibilidad.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-primary-100">
              Un modelo de aprendizaje automático compara tu estilo de vida con las características de cada animal de compañía y con miles
              de adopciones previas. Así hay menos devoluciones y más colas felices.
            </p>

            <ol className="mt-10 space-y-5">
              {[
                { icon: HomeIcon, t: 'Cuéntanos cómo vives', d: 'Vivienda, patio, horarios, niños y experiencia.' },
                { icon: Sparkles, t: 'El modelo compara', d: 'Energía, tamaño, edad y convivencia de cada uno.' },
                { icon: PawHeart, t: 'Conoces a tus favoritos', d: 'Ordenados por porcentaje de compatibilidad.' },
              ].map((s, i) => (
                <li key={s.t} className="flex items-center gap-4">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-gray-900 bg-sun-300 text-gray-900 shadow-toy-sm">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-display text-xl font-semibold text-white">
                      <span className="mr-2 font-hand text-2xl text-sun-300">{i + 1}.</span>
                      {s.t}
                    </p>
                    <p className="text-primary-100">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Ficha de compatibilidad */}
          <div className="relative mx-auto w-full max-w-md">
            <DogDoodle className="absolute -top-20 right-6 h-24 w-24 text-primary-300" />
            <div className="relative rotate-[1.5deg] rounded-[2rem] border-2 border-gray-900 bg-surface-50 p-6 text-gray-800 shadow-toy">
              <span className="tape -top-3 left-10 rotate-[-6deg]" />
              <div className="flex items-center gap-4 border-b-2 border-dashed border-surface-300 pb-5">
                <Photo src={PETS[0].img} alt="Lana" className="h-20 w-20 shrink-0 rounded-full border-2 border-gray-900" />
                <div className="flex-1">
                  <p className="font-hand text-xl leading-none text-gray-500">ficha de compatibilidad</p>
                  <p className="font-display text-3xl font-semibold text-gray-900">Lana y tú</p>
                </div>
                <div className="grid h-16 w-16 place-items-center rounded-full border-2 border-gray-900 bg-sun-300 font-display text-xl font-semibold">92%</div>
              </div>
              <ul className="mt-5 space-y-3">
                {[
                  { icon: HomeIcon, l: 'Tu vivienda', v: 5 },
                  { icon: Clock, l: 'Tiempo disponible', v: 4 },
                  { icon: Baby, l: 'Niños en casa', v: 5 },
                  { icon: Sparkles, l: 'Nivel de energía', v: 4 },
                ].map((r) => (
                  <li key={r.l} className="flex items-center justify-between">
                    <span className="flex items-center gap-2.5 font-semibold text-gray-700">
                      <r.icon className="h-4 w-4 text-gray-400" /> {r.l}
                    </span>
                    <span className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Paw key={k} className={`h-5 w-5 ${k < r.v ? 'text-accent-500' : 'text-surface-300'}`} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-right font-hand text-lg text-gray-500">*ejemplo ilustrativo</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═════════ UNA CASITA PARA CADA ROL ═════════ */}
      <section className="py-24">
        <div className="page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">todos bajo el mismo techo</p>
            <h2 className="mt-2 text-4xl sm:text-5xl">Una casita para cada uno</h2>
            <p className="mt-4 text-lg text-gray-600">
              Adoptantes, fundaciones y clínicas veterinarias trabajan sobre la misma información. Nadie repite papeles.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              {
                icon: PawHeart,
                who: 'Adoptantes',
                title: 'Encuentra, aplica y sigue tu proceso',
                points: ['Recomendaciones con IA', 'Solicitud guiada paso a paso', 'Agenda tu visita en línea'],
                roof: 'bg-accent-500',
                body: 'bg-accent-50',
              },
              {
                icon: HeartHandshake,
                who: 'Fundaciones',
                title: 'Gestiona animales de compañía y solicitudes',
                points: ['Ficha completa de cada uno', 'Evaluación con puntaje y semáforo', 'Estadísticas de adopción'],
                roof: 'bg-primary-500',
                body: 'bg-primary-50',
              },
              {
                icon: Stethoscope,
                who: 'Clínicas veterinarias',
                title: 'Historial médico al alcance de todos',
                points: ['Vacunas y esterilización al día', 'Citas coordinadas', 'Aval veterinario de cada adopción'],
                roof: 'bg-clinic-500',
                body: 'bg-clinic-50',
              },
            ].map((c) => (
              <article key={c.who} className="group transition-transform duration-300 hover:-translate-y-2">
                {/* Techo */}
                <div className="relative mx-auto h-20 w-[86%]">
                  <div className={`absolute inset-0 border-2 border-gray-900 ${c.roof}`} style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />
                  <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                    <polyline points="0,40 50,1 100,40" fill="none" stroke="#1D1A17" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className="absolute bottom-2 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border-2 border-gray-900 bg-white">
                    <c.icon className="h-5 w-5 text-gray-900" />
                  </span>
                </div>
                {/* Casa */}
                <div className={`-mt-0.5 rounded-b-[2rem] border-2 border-gray-900 p-7 shadow-toy ${c.body}`}>
                  <p className="font-hand text-2xl font-bold leading-none text-gray-500">{c.who}</p>
                  <h3 className="mt-2 text-2xl leading-snug">{c.title}</h3>
                  <ul className="mt-5 space-y-2.5">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 font-semibold text-gray-700">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-gray-900 bg-white">
                          <Check className="h-3 w-3" strokeWidth={3.5} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════ CAMINO DE HUELLAS ═════════ */}
      <section className="border-t-2 border-dashed border-surface-400 bg-surface-50 py-24">
        <div className="page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">paso a pasito</p>
            <h2 className="mt-2 text-4xl sm:text-5xl">De la primera mirada a casa</h2>
          </div>

          <ol className="relative mt-16 grid gap-12 md:grid-cols-4 md:gap-6">
            {[
              { icon: Search, t: 'Explora', d: 'Mira perfiles reales y filtra por lo que buscas.' },
              { icon: FileText, t: 'Solicita', d: 'Un formulario guiado, sin papeles.' },
              { icon: CalendarCheck, t: 'Conócelo', d: 'La fundación te evalúa y agendan una visita.' },
              { icon: HomeIcon, t: '¡A casa!', d: 'Firma, llévalo contigo y recibe seguimiento.' },
            ].map((s, i) => (
              <li key={s.t} className="relative text-center">
                {i < 3 && <PawTrail count={4} className="absolute left-[64%] top-4 hidden h-10 w-[72%] text-accent-300 md:block" />}
                <span
                  className={`relative mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-gray-900 shadow-toy ${
                    i === 3 ? 'bg-accent-500 text-white' : 'bg-white text-gray-900'
                  }`}
                >
                  <s.icon className="h-8 w-8" />
                  <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full border-2 border-gray-900 bg-sun-300 font-display text-sm font-semibold text-gray-900">
                    {i + 1}
                  </span>
                </span>
                <p className="mt-5 font-display text-2xl font-semibold text-gray-900">{s.t}</p>
                <p className="mx-auto mt-1 max-w-[15rem] text-gray-600">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ═════════ CTA FINAL ═════════ */}
      <section className="pb-28 pt-28">
        <div className="page">
          <div className="relative rounded-[2.5rem] border-2 border-gray-900 bg-sun-300 px-8 py-14 shadow-toy sm:px-14 lg:py-16">
            {/* Perrito y gatito asomándose */}
            <div aria-hidden className="absolute -top-[4.6rem] right-10 flex items-end text-gray-900 sm:right-20">
              <CatDoodle className="h-20 w-20" />
              <DogDoodle className="-ml-3 h-24 w-24" />
            </div>
            <div className="absolute inset-0 overflow-hidden rounded-[2.4rem]">
              <PawTrail count={9} className="absolute -bottom-2 left-0 h-10 w-full text-sun-500/40" />
            </div>
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-4xl text-gray-900 sm:text-5xl">¿Listo para llenar tu casa de huellitas?</h2>
                <p className="mt-4 max-w-xl text-lg text-gray-800">
                  Crea tu cuenta en dos minutos y descubre con quién eres más compatible.
                </p>
                <HandArrow className="mt-2 hidden h-12 w-20 rotate-[-10deg] text-gray-900 lg:ml-[60%] lg:block" />
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link to="/register">
                  <Button variant="dark" size="lg" className="w-full">
                    Crear mi cuenta <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/catalog">
                  <Button variant="outline" size="lg" className="w-full">
                    <Paw className="h-5 w-5" /> Solo quiero mirar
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
