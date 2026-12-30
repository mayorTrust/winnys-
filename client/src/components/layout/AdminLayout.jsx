import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  UtensilsCrossed,
  ShoppingCart,
  MessageSquare,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { WinnysLogo } from '../../assets/icons/WinnysLogo';
import { useAuth } from '../../context/AuthContext';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Mart Products', icon: Package },
  { to: '/admin/meals', label: "Meals Menu", icon: UtensilsCrossed },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
];

export function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-20 items-center justify-between border-b border-winnys-border px-5">
        <Link to="/admin">
          <WinnysLogo showSubtitle />
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-winnys-muted hover:bg-winnys-ivory lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 py-3 border-b border-winnys-border bg-winnys-ivory/50">
        <p className="text-xs font-bold uppercase tracking-wider text-winnys-red">
          Admin Console
        </p>
        <p className="mt-0.5 truncate text-sm font-semibold text-winnys-charcoal">
          {admin?.fullName}
        </p>
        <p className="truncate text-xs text-winnys-muted capitalize">
          {admin?.role} · {admin?.email}
        </p>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {ADMIN_LINKS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-winnys-red text-white shadow-subtle'
                    : 'text-winnys-charcoal hover:bg-winnys-ivory'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-winnys-border p-3">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-winnys-muted hover:bg-winnys-ivory hover:text-winnys-charcoal"
        >
          <ExternalLink className="h-4 w-4" />
          <span>View Public Website</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-winnys-red hover:bg-winnys-red-soft"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-winnys-ivory/50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-winnys-border bg-white lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-winnys-charcoal/40"
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-white shadow-elevated">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Panel */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-winnys-border bg-white px-4 sm:px-6 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open admin menu"
            className="rounded-lg p-2 text-winnys-charcoal hover:bg-winnys-ivory"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display text-sm font-bold text-winnys-charcoal">
            WINNYS Admin
          </span>
          <div className="w-9" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
