import React from 'react';
import { ShoppingBag, Clock, CheckCircle, XCircle, Truck } from 'lucide-react';

const mockOrders = [
  { id: 'ORD-2024-001', customer: 'John Smith', email: 'john@email.com', date: '2024-03-07', total: 459.99, status: 'Delivered', items: 3 },
  { id: 'ORD-2024-002', customer: 'Sarah Wilson', email: 'sarah@email.com', date: '2024-03-06', total: 1299.00, status: 'Shipped', items: 1 },
  { id: 'ORD-2024-003', customer: 'Mike Johnson', email: 'mike@email.com', date: '2024-03-06', total: 89.99, status: 'Processing', items: 2 },
  { id: 'ORD-2024-004', customer: 'Emily Davis', email: 'emily@email.com', date: '2024-03-05', total: 749.00, status: 'Delivered', items: 1 },
  { id: 'ORD-2024-005', customer: 'Alex Brown', email: 'alex@email.com', date: '2024-03-05', total: 234.50, status: 'Cancelled', items: 4 },
  { id: 'ORD-2024-006', customer: 'Lisa Chen', email: 'lisa@email.com', date: '2024-03-04', total: 599.99, status: 'Shipped', items: 2 },
  { id: 'ORD-2024-007', customer: 'David Park', email: 'david@email.com', date: '2024-03-04', total: 149.00, status: 'Processing', items: 1 },
  { id: 'ORD-2024-008', customer: 'Rachel Kim', email: 'rachel@email.com', date: '2024-03-03', total: 899.99, status: 'Delivered', items: 3 },
];

const statusConfig = {
  Delivered: { icon: CheckCircle, cls: 'text-emerald-600 bg-emerald-50' },
  Shipped: { icon: Truck, cls: 'text-blue-600 bg-blue-50' },
  Processing: { icon: Clock, cls: 'text-amber-600 bg-amber-50' },
  Cancelled: { icon: XCircle, cls: 'text-red-600 bg-red-50' },
};

export const AdminOrders = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">Order Management</h3>
          <p className="text-sm text-slate-500">{mockOrders.length} orders total</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', val: '1,234', cls: 'bg-blue-50 text-blue-600' },
          { label: 'Processing', val: '56', cls: 'bg-amber-50 text-amber-600' },
          { label: 'Shipped', val: '128', cls: 'bg-purple-50 text-purple-600' },
          { label: 'Delivered', val: '1,050', cls: 'bg-emerald-50 text-emerald-600' },
        ].map((s) => (
          <div key={s.label} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs text-slate-500 font-medium mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-slate-800">{s.val}</p>
          </div>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="text-left px-6 py-4 font-medium text-slate-500">Order ID</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Customer</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Date</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Items</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Total</th>
              <th className="text-left px-6 py-4 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => {
              const sc = statusConfig[order.status];
              const Icon = sc.icon;
              return (
                <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors cursor-pointer">
                  <td className="px-6 py-4 font-medium text-primary">{order.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800">{order.customer}</p>
                    <p className="text-xs text-slate-400">{order.email}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{order.date}</td>
                  <td className="px-6 py-4 text-slate-600">{order.items}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">${order.total.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${sc.cls}`}>
                      <Icon size={14} /> {order.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
