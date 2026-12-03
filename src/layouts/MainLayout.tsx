import { Outlet } from "react-router-dom";
import ScrollToTop from "@/components/common/ScrollToTop";
// Usa tus propios componentes
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function MainLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-surface-100 text-gray-800">
      {/* Tu header existente */}
      <ScrollToTop />
      <Header />

      {/* Contenido de cada página */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Tu footer existente */}
      <Footer />
    </div>
  );
}
