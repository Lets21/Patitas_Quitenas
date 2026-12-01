import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";
import { Home, RotateCcw } from "lucide-react";

/** Pantalla de error para cualquier ruta (errorElement del router) */
export default function RouteError() {
  const err = useRouteError();
  const status = isRouteErrorResponse(err) ? err.status : undefined;
  if (err) console.error("[RouteError]", err);

  return (
    <div className="grid min-h-dvh place-items-center bg-surface-100 bg-paws px-6">
      <div className="max-w-md rounded-[2rem] border border-gray-200/70 bg-white p-10 text-center shadow-lift">
        <img src="/images/logo-256.png" alt="" className="mx-auto h-20 w-20 animate-wag" />
        <p className="eyebrow mt-6 justify-center">{status ? `Error ${status}` : "Algo salió mal"}</p>
        <h1 className="mt-3 text-3xl font-semibold">Se nos escapó la correa</h1>
        <p className="mt-3 text-gray-500">
          Ocurrió un problema al mostrar esta página. Intenta de nuevo; si continúa, vuelve al inicio.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary-600 px-5 font-semibold text-white hover:bg-primary-700"
          >
            <RotateCcw className="h-4 w-4" /> Reintentar
          </button>
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gray-100 px-5 font-semibold text-gray-800 hover:bg-gray-200"
          >
            <Home className="h-4 w-4" /> Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
