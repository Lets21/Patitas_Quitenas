import { Outlet } from "react-router-dom";
import ScrollToTop from "@/components/common/ScrollToTop";
import { AdminHeader } from "@/components/admin/AdminHeader";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <ScrollToTop />
      <AdminHeader />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
