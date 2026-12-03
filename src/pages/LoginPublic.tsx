// src/pages/LoginPublic.tsx
import React, { useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { PawHeart, DogDoodle, CatDoodle, Ball } from "@/components/pet/Doodles";
import { apiClient } from "@/lib/api";
import { useAuthStore, getRedirectPath, type Role } from "@/lib/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email requerido')
    .email('Email inválido')
    .toLowerCase(),
  password: z
    .string()
    .min(1, 'Contraseña requerida')
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPublicPage() {
  const nav = useNavigate();
  const [searchParams] = useSearchParams();
  const doLogin = useAuthStore((s) => s.login);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange'
  });

  const onSubmit = async (data: LoginForm) => {
    try {
      setLoading(true);
      setErr("");

      const { user, token } = await apiClient.login(data.email, data.password);

      // Este login es exclusivo para ADOPTANTE
      if (user.role !== "ADOPTANTE") {
        setErr("Este acceso es solo para adoptantes. Usa el login de administración.");
        return;
      }

      // Guarda en el store y redirige
      doLogin(user, token);
      
      // Si hay un parámetro 'next' en la URL, redirigir allí, sino usar getRedirectPath
      const nextPath = searchParams.get("next");
      if (nextPath) {
        nav(nextPath, { replace: true });
      } else {
        nav(getRedirectPath(user.role as Role), { replace: true });
      }
    } catch (e: any) {
      setErr(e?.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  const disabled = loading;

  return (
    <div className="page grid min-h-[calc(100vh-6rem)] items-center gap-10 py-10 lg:grid-cols-2 lg:gap-16">
      {/* Lado ilustrado */}
      <aside className="relative hidden h-full min-h-[560px] overflow-hidden rounded-[2.5rem] border-2 border-gray-900 bg-sun-300 p-10 shadow-toy lg:block">
        <div className="absolute inset-0 bg-paws opacity-60" />
        <p className="relative font-hand text-3xl font-bold text-accent-700">¡qué bueno verte!</p>
        <h2 className="relative mt-2 max-w-sm text-5xl leading-[1.05] text-gray-900">Alguien te está esperando con la cola moviéndose</h2>
        <div className="absolute bottom-10 left-10 right-10 h-64">
          <figure className="polaroid absolute bottom-0 left-0 w-[46%] -rotate-6">
            <span className="tape -top-3 left-1/2 -translate-x-1/2" />
            <div className="aspect-square overflow-hidden bg-surface-200">
              <img src="/images/shasta.jpg" alt="" className="h-full w-full scale-[1.75] object-cover object-[74%_62%]" />
            </div>
            <figcaption className="mt-1.5 text-center font-hand text-2xl font-bold leading-none">Shasta</figcaption>
          </figure>
          <figure className="polaroid absolute bottom-6 right-0 w-[46%] rotate-[5deg]">
            <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-6" />
            <div className="aspect-square overflow-hidden bg-surface-200">
              <img src="/images/shanon.jpg" alt="" className="h-full w-full scale-[1.75] object-cover object-[74%_62%]" />
            </div>
            <figcaption className="mt-1.5 text-center font-hand text-2xl font-bold leading-none">Shanon</figcaption>
          </figure>
          <Ball className="absolute -top-6 left-[44%] h-12 w-12 animate-hop text-primary-500" />
        </div>
      </aside>

      {/* Formulario */}
      <div className="mx-auto w-full max-w-md">
        <div className="relative rounded-[2rem] border-2 border-gray-900 bg-white p-8 shadow-toy sm:p-10">
          <div aria-hidden className="absolute -top-[4.4rem] right-8 flex items-end text-gray-900">
            <CatDoodle className="h-16 w-16" />
            <DogDoodle className="-ml-3 h-20 w-20" />
          </div>
          <div className="mb-8">
            <p className="eyebrow">
              <PawHeart className="h-6 w-6" /> adoptantes
            </p>
            <h1 className="mt-1 text-4xl">Iniciar sesión</h1>
            <p className="mt-2 text-gray-500">Entra para ver tus coincidencias y seguir tu solicitud.</p>
          </div>

          {/* Error banner */}
          {err && (
            <div
              role="alert"
              className="mb-5 rounded-2xl border-2 border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            >
              {err}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
            <Input
              {...register('email')}
              label="Email"
              type="email"
              placeholder="adoptante@demo.com"
              autoComplete="email"
              error={errors.email?.message}
              aria-invalid={!!errors.email}
              enterKeyHint="next"
            />

            <div className="relative">
              <Input
                {...register('password')}
                label="Contraseña"
                type={show ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                error={errors.password?.message}
                aria-invalid={!!errors.password}
                enterKeyHint="done"
              />
              <button
                type="button"
                className="absolute right-4 top-[44px] rounded-md text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-300"
                onClick={() => setShow((v) => !v)}
                aria-pressed={show}
                aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <Link
                to="/olvide"
                className="text-sm font-medium text-primary-600 hover:text-primary-500"
              >
                ¿Olvidaste tu contraseña?
              </Link>
              <span className="text-xs text-gray-500">Solo adoptantes</span>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={disabled} loading={loading}>
              Ingresar
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              ¿Aún no tienes cuenta?{" "}
              <Link to="/register" className="font-medium text-primary-600 hover:text-primary-500">
                Crear cuenta
              </Link>
            </p>
            <p className="mt-2 text-sm text-gray-600">
              ¿Eres Fundación, Clínica o Admin?{" "}
              <Link to="/admin/login" className="font-medium text-primary-600 hover:text-primary-500">
                Accede aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
