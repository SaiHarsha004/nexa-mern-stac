import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Users, Package, ShoppingBag } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { Link } from 'react-router-dom';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        setLoading(true);
        const res = await orderService.getDashboardStats();
        setStats(res.stats);
      } catch (err) {
        console.error('Failed to load dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const cards = [
    {
      label: 'Total Revenue',
      value: loading ? '—' : `$${(stats?.totalRevenue || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      cls: 'bg-emerald-100 text-emerald-700',
    },
    {
      label: 'Total Orders',
      value: loading ? '—' : String(stats?.totalOrders ?? 0),
      icon: ShoppingBag,
      cls: 'bg-blue-100 text-blue-700',
    },
    {
      label: 'Registered Users',
      value: loading ? '—' : String(stats?.totalCustomers ?? 0),
      icon: Users,
      cls: 'bg-purple-100 text-purple-700',
    },
    {
      label: 'In-Stock Products',
      value: loading ? '—' : String(stats?.activeProducts ?? 0),
      icon: Package,
      cls: 'bg-amber-100 text-amber-700',
    },
  ];

  const chartData = stats?.chartData?.length ? stats.chartData : [{ name: 'Current', revenue: 0 }];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => (
          <div key={card.label} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.cls}`}>
              <card.icon size={22} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-slate-500 font-medium">{card.label}</p>
              <p className="text-2xl font-bold text-slate-900 truncate">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-heading font-bold text-slate-800">Revenue Overview</h2>
          <span className="text-xs text-slate-500">Live MongoDB metrics</span>
        </div>
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#111111" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#111111" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dx={-6} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <Tooltip
                formatter={(v) => [`$${Number(v).toFixed(2)}`, 'Revenue']}
                contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#111111" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-heading font-bold text-slate-800">Recent Orders</h2>
          <Link to="/admin/orders" className="text-sm font-medium text-slate-700 hover:text-black hover:underline">
            View all →
          </Link>
        </div>
        {!stats?.recentOrders?.length ? (
          <p className="text-sm text-slate-500 py-6 text-center">No orders placed yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {stats.recentOrders.map((o) => (
              <div key={o._id} className="py-3 flex items-center justify-between gap-4 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-slate-900 truncate">{o.user?.name || 'Customer'}</p>
                  <p className="text-xs text-slate-500 font-mono truncate">{o._id}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-semibold text-slate-900">${Number(o.totalPrice || 0).toFixed(2)}</p>
                  <p className="text-xs text-slate-500">{o.orderStatus}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
