import React from 'react';
import { Users, Mail, ShieldCheck, UserCheck } from 'lucide-react';

const mockCustomers = [
  { id: 1, name: 'John Smith', email: 'john@email.com', joined: '2024-01-15', orders: 12, spent: 2459.50, role: 'user', status: 'Active' },
  { id: 2, name: 'Sarah Wilson', email: 'sarah@email.com', joined: '2024-02-03', orders: 8, spent: 1899.00, role: 'user', status: 'Active' },
  { id: 3, name: 'Mike Johnson', email: 'mike@email.com', joined: '2024-01-20', orders: 3, spent: 459.99, role: 'user', status: 'Active' },
  { id: 4, name: 'Emily Davis', email: 'emily@email.com', joined: '2024-03-01', orders: 1, spent: 749.00, role: 'admin', status: 'Active' },
  { id: 5, name: 'Alex Brown', email: 'alex@email.com', joined: '2023-12-10', orders: 25, spent: 5234.50, role: 'user', status: 'Active' },
  { id: 6, name: 'Lisa Chen', email: 'lisa@email.com', joined: '2024-02-15', orders: 6, spent: 1120.00, role: 'user', status: 'Inactive' },
  { id: 7, name: 'David Park', email: 'david@email.com', joined: '2024-01-05', orders: 15, spent: 3800.00, role: 'manager', status: 'Active' },
];

export const AdminCustomers = () => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-800">Customer Management</h3>
        <p className="text-sm text-slate-500">{mockCustomers.length} registered users</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Customers', val: '1,290', icon: Users, cls: 'bg-blue-100 text-blue-600' },
          { label: 'Active Users', val: '1,156', icon: UserCheck, cls: 'bg-emerald-100 text-emerald-600' },
          { label: 'Admin Users', val: '4', icon: ShieldCheck, cls: 'bg-purple-100 text-purple-600' },
          { label: 'New This Month', val: '+56', icon: Mail, cls: 'bg-amber-100 text-amber-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.cls}`}><s.icon size={20} /></div>
            <div><p className="text-xs text-slate-500 font-medium">{s.label}</p><p className="text-xl font-bold text-slate-800">{s.val}</p></div>
          </div>
        ))}
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left px-6 py-4 font-medium text-slate-500">Customer</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Joined</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Orders</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Total Spent</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Role</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockCustomers.map((c) => (
              <tr key={c.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">{c.name.charAt(0)}</div>
                    <div><p className="font-medium text-slate-800">{c.name}</p><p className="text-xs text-slate-400">{c.email}</p></div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{c.joined}</td>
                <td className="px-6 py-4 text-slate-600">{c.orders}</td>
                <td className="px-6 py-4 font-semibold text-slate-800">${c.spent.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                    c.role === 'admin' ? 'bg-red-50 text-red-600' : c.role === 'manager' ? 'bg-purple-50 text-purple-600' : 'bg-slate-100 text-slate-600'
                  }`}>{c.role}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${c.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>{c.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
