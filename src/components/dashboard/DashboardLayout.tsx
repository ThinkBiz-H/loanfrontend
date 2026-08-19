import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, User, FileStack, Wallet, FolderOpen, Bell, Settings, LogOut,
  Menu, X, ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/lib/auth";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/applications", label: "Loan Applications", icon: FileStack },
  { to: "/dashboard/wallet", label: "Wallet", icon: Wallet },
  { to: "/dashboard/documents", label: "Documents", icon: FolderOpen },
  { to: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <Link to="/" className="flex items-center gap-2.5 px-6 py-6" aria-label="Clearpath Lending home">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 border border-white/15">
          <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2.25} />
        </span>
        <span className="font-display text-lg font-semibold text-white">
          Clearpath<span className="text-[var(--color-green)]">Lending</span>
        </span>
      </Link>

      <nav className="flex-1 flex flex-col gap-1 px-4" aria-label="Dashboard">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                isActive ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <item.icon className="h-4.5 w-4.5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 pb-6 pt-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 mb-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-green)] text-sm font-semibold text-white">
            {user ? `${user.firstName[0]}${user.lastName[0]}` : "—"}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">{user ? `${user.firstName} ${user.lastName}` : "Loading…"}</p>
            <p className="text-xs text-white/50 truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white transition-colors duration-150"
        >
          <LogOut className="h-4.5 w-4.5" /> Log Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col bg-[var(--color-navy)] z-30">
        {SidebarContent}
      </aside>

      {/* Mobile topbar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between bg-[var(--color-navy)] px-5 py-4">
        <Link to="/" className="flex items-center gap-2" aria-label="Clearpath Lending home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 border border-white/15">
            <ShieldCheck className="h-4.5 w-4.5 text-white" />
          </span>
          <span className="font-display text-base font-semibold text-white">
            Clearpath<span className="text-[var(--color-green)]">Lending</span>
          </span>
        </Link>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-white hover:bg-white/10"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-[var(--color-navy)] pt-16">
          {SidebarContent}
        </div>
      )}

      {/* Main content */}
      <main className="lg:pl-64">
        <div className="mx-auto w-full max-w-6xl px-5 py-8 md:px-8 md:py-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
