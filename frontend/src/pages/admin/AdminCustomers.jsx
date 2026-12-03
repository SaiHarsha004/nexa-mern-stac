import React, { useEffect, useState } from 'react';
import { Users, Mail, ShieldCheck, UserCheck, Search } from 'lucide-react';
import { authService } from '../../services/authService';
import { toast } from 'react-toastify';

export const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const res = await authService.getAllUsers();
        setCustomers(res.users || []);
      } catch {
        toast.error('Failed to load customers');
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  const filtered = customers.filter((c) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return c.name?.toLowerCase().includes(q) || c.email?.toLowerCase().includes(q) || c.role?.toLowerCase().includes(q);
  });

  const adminCount = customers.filter((c) => c.role === 'admin' || c.role === 'manager').length;
  const buyersCount = customers.filter((c) => c.orders > 0).length;
  const totalOrders = customers.reduce((s, c) => s + (c.orders || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Customer Management</h2>
        <p className="text-sm text-slate-500">{customers.length} registered users</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', val: customers.length, icon: Users, cls: 'bg-blue-100 text-blue-700' },
          { label: 'Active Buyers', val: buyersCount, icon: UserCheck, cls: 'bg-emerald-100 text-emerald-700' },
          { label: 'Admin / Staff', val: adminCount, icon: ShieldCheck, cls: 'bg-purple-100 text-purple-700' },
          { label: 'Orders Placed', val: totalOrders, icon: Mail, cls: 'bg-amber-100 text-amber-700' },
        ].map((s) => (
          <div key={s.label} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-3.5">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${s.cls}`}>
              <s.icon size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 font-medium truncate">{s.label}</p>
              <p className="text-xl font-bold text-slate-900">{s.val}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <label htmlFor="admin-customer-search" className="visually-hidden">Search customers</label>
        <input
          id="admin-customer-search"
          type="search"
          placeholder="Search by name, email, or role..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black"
        />
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div tabIndex={0} role="region" aria-label="Customer directory table" className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Customer</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Joined</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Orders</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Total Spent</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Role</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-400">Loading users...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-400">No users found</td></tr>
              ) : filtered.map((c) => (
                <tr key={c._id} className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-neutral-100 text-neutral-900 flex items-center justify-center text-sm font-bold shrink-0">
                        {c.name?.charAt(0)?.toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900">{c.name}</p>
                        <p className="text-xs text-slate-500">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                    {new Date(c.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3.5 text-slate-700 whitespace-nowrap">{c.orders}</td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                    ${Number(c.spent || 0).toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
                      c.role === 'admin' ? 'bg-red-50 text-red-700' : c.role === 'manager' ? 'bg-purple-50 text-purple-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {c.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
