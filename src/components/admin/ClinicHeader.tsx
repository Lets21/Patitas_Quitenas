import { Stethoscope, ClipboardList, CalendarDays, Bell } from "lucide-react";
import RoleShell from "@/components/shell/RoleShell";

const UDLA_LOGO = "/images/udlalogo.jpg"; // Clínica UDLA

/** Navegación del panel de Clínica veterinaria (barra lateral turquesa) */
export default function ClinicHeader() {
  return (
    <RoleShell
      theme="clinic"
      logo={UDLA_LOGO}
      orgName="UDLA Clínica"
      roleLabel="Clínica veterinaria"
      homeTo="/clinica"
      groups={[
        {
          title: "Atención",
          items: [
            {
              to: "/clinica",
              label: "Fichas clínicas",
              icon: Stethoscope,
              end: true,
              alsoActive: (p) => p.startsWith("/clinica/animals/"),
            },
            { to: "/clinica/citas", label: "Citas", icon: CalendarDays },
            { to: "/clinica/solicitudes", label: "Solicitudes de adopción", icon: ClipboardList },
          ],
        },
        {
          title: "Comunicación",
          items: [{ to: "/clinica/notificaciones", label: "Notificaciones", icon: Bell }],
        },
      ]}
    />
  );
}
