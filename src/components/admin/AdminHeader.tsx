import { LayoutDashboard, Users, Settings, Mail, BarChart3, HeartHandshake, Stethoscope } from "lucide-react";
import RoleShell from "@/components/shell/RoleShell";

const ADMIN_LOGO = "/images/adminlogo.jpg";

/** Navegación del panel de Administración (barra lateral noche andina) */
export function AdminHeader() {
  return (
    <RoleShell
      theme="admin"
      logo={ADMIN_LOGO}
      orgName="Huellitas Quiteñas"
      roleLabel="Administración"
      homeTo="/admin"
      groups={[
        {
          title: "Plataforma",
          items: [
            { to: "/admin", label: "Resumen", icon: LayoutDashboard, end: true },
            { to: "/analitica", label: "Analítica", icon: BarChart3 },
            { to: "/admin/usuarios", label: "Usuarios", icon: Users },
            { to: "/admin/contactos", label: "Mensajes", icon: Mail },
            { to: "/admin/sistema", label: "Sistema", icon: Settings },
          ],
        },
        {
          title: "Supervisar paneles",
          items: [
            { to: "/fundacion", label: "Panel de fundación", icon: HeartHandshake },
            { to: "/clinica", label: "Panel de clínica", icon: Stethoscope },
          ],
        },
      ]}
    />
  );
}

export default AdminHeader;
