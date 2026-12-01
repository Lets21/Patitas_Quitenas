// Este componente ya no se usa, se reemplazó por AdminOverview
// Mantener por compatibilidad pero redirigir
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/admin', { replace: true });
  }, [navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-gray-500">Redirigiendo...</p>
    </div>
  );
}

export default AdminDashboard;
