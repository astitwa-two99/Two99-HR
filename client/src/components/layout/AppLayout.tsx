import { Bell, Search } from "lucide-react";
import { Link, Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

const nav = [
  ["Dashboard", "/dashboard"],
  ["Employees", "/employees"],
  ["Attendance & Leave", "/attendance/daily"],
  ["Payroll", "/payroll/run"],
  ["Recruitment", "/recruitment/jobs"],
  ["Performance", "/performance/goals"],
  ["Training", "/training"],
  ["Reports", "/reports"],
  ["Settings", "/settings"]
];

export function AppLayout() {
  const { user, logout } = useAuthStore();

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[250px_1fr]">
      <aside className="border-r border-border bg-primary p-4">
        <h1 className="font-heading text-2xl font-bold text-accent">Two99</h1>
        <p className="mb-6 text-sm text-slate-300">HR Software Suite</p>
        <nav className="space-y-2">
          {nav.map(([label, path]) => {
            if (label === "Settings" && user.role !== "ADMIN") return null;
            return (
              <Link key={path} to={path} className="block rounded-md bg-secondary px-3 py-2 text-sm hover:bg-surface">
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="bg-background">
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2 rounded-md bg-card px-3 py-2 text-sm text-slate-300">
            <Search size={16} /> Global Search
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell size={18} />
              <span className="absolute -right-2 -top-2 rounded-full bg-accent px-1 text-xs">3</span>
            </div>
            <span className="text-sm">{user.email}</span>
            <button className="rounded-md bg-accent px-3 py-1 text-sm" onClick={logout}>Logout</button>
          </div>
        </header>
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
