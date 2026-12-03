import React, { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Users, ShoppingBag, Settings, LogOut, Store, Menu, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!user || (user.role !== 'admin' && user.role !== 'manager')) {
      navigate('/login?redirect=/admin');
    }
  }, [user, navigate]);

  if (!user || (user.role !== 'admin' && user.role !== 'manager')) return null;

  const links = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Products', icon: Package, path: '/admin/products' },
    { name: 'Orders', icon: ShoppingBag, path: '/admin/orders' },
    { name: 'Customers', icon: Users, path: '/admin/customers' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  const activeTitle = links.find((l) => l.path === location.pathname)?.name || 'Dashboard';

  return (
    <div className="min-h-dvh bg-slate-50 flex">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-dvh w-60 shrink-0 bg-slate-950 text-slate-300 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800/80">
          <Link to="/admin" className="font-heading font-bold text-lg text-white tracking-tight">
            Nexa <span className="text-slate-400 font-normal">Admin</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden text-slate-400 hover:text-white p-1"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {links.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-colors text-sm font-medium ${
                  active
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <link.icon size={18} aria-hidden="true" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800/80 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3.5 py-2.5 w-full rounded-xl text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors text-sm font-medium"
          >
            <Store size={18} aria-hidden="true" />
            <span>View Storefront</span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-3 px-3.5 py-2.5 w-full text-left rounded-xl text-slate-300 hover:bg-slate-800/80 hover:text-red-400 transition-colors text-sm font-medium"
          >
            <LogOut size={18} aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <h1 className="text-xl font-heading font-semibold text-slate-900">{activeTitle}</h1>
          </div>
          <div className="text-xs sm:text-sm text-slate-500">
            Signed in as <span className="font-semibold text-slate-800">{user.name}</span>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 flex-1 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
