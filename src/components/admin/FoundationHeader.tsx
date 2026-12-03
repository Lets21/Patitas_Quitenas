import { LayoutDashboard, Dog, ClipboardList, BarChart3, Bell } from "lucide-react";
import { useAuthStore } from "@/lib/auth";
import RoleShell from "@/components/shell/RoleShell";

const PAE_LOGO = "/images/paelogo.png";

/** Navegación del panel de Fundación (barra lateral verde bosque) */
export default function FoundationHeader() {
  const { user } = useAuthStore();
  const orgName = String((user as any)?.organization?.name ?? "PAE").trim() || "PAE";

  return (
    <RoleShell
      theme="foundation"
      logo={PAE_LOGO}
      orgName={orgName}
      roleLabel="Panel de fundación"
      homeTo="/fundacion"
      groups={[
        {
          title: "Gestión",
          items: [
            { to: "/fundacion", label: "Animales de compañía registrados", icon: LayoutDashboard, end: true },
            { to: "/fundacion/solicitudes", label: "Solicitudes de adopción", icon: ClipboardList },
            { to: "/fundacion/estadisticas", label: "Datos estadísticos", icon: BarChart3 },
            { to: "/fundacion/animales", label: "Galería y edición", icon: Dog },
          ],
        },
        {
          title: "Comunicación",
          items: [{ to: "/notificaciones", label: "Notificaciones", icon: Bell }],
        },
      ]}
    />
  );
}
