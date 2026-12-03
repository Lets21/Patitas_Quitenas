import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Stethoscope, Heart, Sparkles, ShieldCheck, ClipboardCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Paw, PawTrail, DogDoodle, CatDoodle, Bone } from '@/components/pet/Doodles';

const actores = [
  {
    icon: Home,
    tone: 'bg-primary-100 text-primary-700',
    title: 'Fundaciones de rescate',
    text: 'Publican a sus animales de compañía, reciben solicitudes ordenadas y le dan seguimiento a cada adopción desde un solo panel.',
  },
  {
    icon: Stethoscope,
    tone: 'bg-clinic-100 text-clinic-700',
    title: 'Clínicas veterinarias',
    text: 'Agendan citas, registran el historial médico y respaldan con datos de salud a cada animal que busca hogar.',
  },
  {
    icon: Heart,
    tone: 'bg-sun-100 text-sun-700',
    title: 'Adoptantes responsables',
    text: 'Descubren compañeros compatibles con su estilo de vida, aplican en línea y siguen el proceso paso a paso.',
  },
];

const pasos = [
  {
    title: 'El problema',
    text: 'En Quito hay muchos animales de compañía rescatados esperando un hogar, y muchas familias dispuestas a adoptar. Pero la información estaba dispersa: chats, formularios sueltos, historiales médicos en papel y adopciones que se caían por falta de seguimiento.',
  },
  {
    title: 'La idea',
    text: 'Huellitas Quiteñas nació como proyecto de titulación con una pregunta simple: ¿y si fundaciones, clínicas y adoptantes trabajaran en un mismo lugar? Una web app que conecte a los tres y haga que cada adopción sea informada, trazable y responsable.',
  },
  {
    title: 'La solución',
    text: 'Una plataforma con un panel para cada actor y un sistema de recomendación con inteligencia artificial, que sugiere qué animal de compañía encaja mejor con cada persona según su hogar, tiempo y experiencia.',
  },
];

const valores = [
  { icon: ShieldCheck, title: 'Adopción responsable', text: 'Una adopción es para toda la vida. Evaluamos compatibilidad, no solo disponibilidad.' },
  { icon: ClipboardCheck, title: 'Transparencia', text: 'Historial médico, estado de la solicitud y seguimiento visibles para quien corresponde.' },
  { icon: Sparkles, title: 'Tecnología con sentido', text: 'La IA sugiere, las personas deciden. Siempre hay una fundación detrás de cada decisión.' },
  { icon: Users, title: 'Trabajo en comunidad', text: 'Ningún actor puede solo: el bienestar animal se logra en conjunto.' },
];

const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden">
      {/* Encabezado */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 bg-paws" />
        <div className="page grid items-center gap-10 py-14 lg:grid-cols-[1.3fr_1fr] lg:py-20">
          <div>
            <p className="eyebrow text-[1.7rem]">
              <Paw className="h-6 w-6" /> sobre nosotros
            </p>
            <h1 className="page-title mt-3 sm:text-5xl">
              Somos el <span className="scribble text-primary-600">puente</span> entre quienes rescatan, quienes cuidan y quienes adoptan
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-gray-600">
              <strong className="text-gray-900">Huellitas Quiteñas</strong> es una aplicación web que conecta a fundaciones de rescate,
              clínicas veterinarias y adoptantes responsables para que cada animal de compañía encuentre un hogar que de verdad le calce.
            </p>
          </div>
          <div className="relative mx-auto hidden h-64 w-full max-w-sm lg:block">
            <DogDoodle className="absolute left-0 top-4 h-44 w-44 text-primary-600" />
            <CatDoodle className="absolute bottom-0 right-0 h-40 w-40 text-accent-500" />
            <Bone className="absolute right-6 top-2 h-10 w-10 rotate-12 text-sun-400" />
          </div>
        </div>
      </section>

      {/* Historia */}
      <section className="page py-12">
        <div className="mb-10 text-center">
          <p className="eyebrow justify-center">nuestra historia</p>
          <h2 className="page-title mt-2">De una idea a una plataforma</h2>
        </div>
        <ol className="relative mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {pasos.map((p, i) => (
            <li key={p.title} className="pet-tag" style={{ transform: `rotate(${[-1.2, 0.8, -0.6][i]}deg)` }}>
              <span className="font-hand text-3xl font-bold text-accent-600">0{i + 1}</span>
              <h3 className="font-display text-xl font-semibold text-gray-900">{p.title}</h3>
              <p className="mt-2 text-gray-600">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Los tres actores */}
      <section className="bg-surface-100 py-14">
        <div className="page">
          <div className="mb-10 text-center">
            <p className="eyebrow justify-center">todos bajo el mismo techo</p>
            <h2 className="page-title mt-2">Tres mundos, una sola plataforma</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Cada rol tiene su propio espacio con las herramientas que necesita, y todos comparten la misma información.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {actores.map(({ icon: Icon, tone, title, text }) => (
              <div key={title} className="stitched p-8 text-center shadow-toy-sm">
                <span className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full ${tone}`}>
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="font-display text-xl font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-gray-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IA */}
      <section className="page py-14">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">el match perfecto</p>
            <h2 className="page-title mt-2">Una recomendación pensada para cada hogar</h2>
            <p className="mt-4 text-gray-600">
              Al completar tu perfil, nuestro modelo de inteligencia artificial compara tu vivienda, tiempo disponible y experiencia con la
              personalidad, energía y necesidades de cada animal de compañía. El resultado es un porcentaje de compatibilidad que te ayuda a
              elegir mejor, y reduce los abandonos y devoluciones.
            </p>
            <p className="mt-3 text-gray-600">
              La decisión final siempre la toma una fundación, que conoce a cada animal y valida cada solicitud.
            </p>
          </div>
          <div className="pet-tag mx-auto w-full max-w-md rotate-[1.5deg]">
            <p className="font-hand text-2xl font-bold text-accent-600">ficha de compatibilidad</p>
            <PawTrail className="my-3 h-6 w-full text-primary-300" count={8} />
            <ul className="space-y-2 text-gray-700">
              <li>🏠 Tipo de vivienda y espacio</li>
              <li>⏰ Tiempo disponible en casa</li>
              <li>🐾 Experiencia previa con animales</li>
              <li>⚡ Nivel de energía del animal</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="page pb-14">
        <div className="mb-8 text-center">
          <p className="eyebrow justify-center">lo que nos mueve</p>
          <h2 className="page-title mt-2">Nuestros valores</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valores.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border-2 border-gray-900/80 bg-white p-6 shadow-toy-sm">
              <Icon className="h-7 w-7 text-primary-600" />
              <h3 className="mt-3 font-display text-lg font-semibold text-gray-900">{title}</h3>
              <p className="mt-1 text-sm text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Aliada */}
      <section className="page pb-14">
        <div className="stitched flex flex-col items-center gap-5 p-8 text-center shadow-toy-sm sm:flex-row sm:text-left">
          <img src="/images/paelogo.png" alt="Protección Animal Ecuador" className="h-20 w-20 shrink-0 object-contain" />
          <p className="text-gray-700">
            <strong className="text-gray-900">Nuestra primera fundación aliada:</strong> Protección Animal Ecuador (PAE), organización quiteña de
            rescate y bienestar animal cuyos animales de compañía hoy buscan hogar a través de Huellitas Quiteñas. Tu fundación también puede
            sumarse; <Link to="/contact" className="font-semibold text-primary-700 underline">escríbenos</Link>.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-800 py-14 text-white">
        <div className="page text-center">
          <h2 className="font-display text-3xl font-semibold !text-white sm:text-4xl">Dale a alguien un hogar, y a ti un compañero</h2>
          <p className="mx-auto mt-3 max-w-2xl text-primary-100">
            Conoce a los animales de compañía que hoy esperan una familia.
          </p>
          <div className="mt-7 flex justify-center">
            <Button size="lg" variant="sun" onClick={() => navigate('/catalog')}>
              Conocer a los animales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
