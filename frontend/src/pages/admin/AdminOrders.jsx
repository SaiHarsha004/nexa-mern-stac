import React, { useEffect, useState } from 'react';
import { Clock, CheckCircle, XCircle, Truck } from 'lucide-react';
import { orderService } from '../../services/orderService';
import { Modal } from '../../components/Modal';
import { toast } from 'react-toastify';

const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'];

const statusConfig = {
  Pending: { icon: Clock, cls: 'text-amber-700 bg-amber-50' },
  Processing: { icon: Clock, cls: 'text-blue-700 bg-blue-50' },
  Shipped: { icon: Truck, cls: 'text-indigo-700 bg-indigo-50' },
  Delivered: { icon: CheckCircle, cls: 'text-emerald-700 bg-emerald-50' },
  Cancelled: { icon: XCircle, cls: 'text-red-700 bg-red-50' },
  Refunded: { icon: XCircle, cls: 'text-slate-700 bg-slate-100' },
};

export const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const res = await orderService.getAllOrders();
      setOrders(res.orders || []);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, nextStatus) => {
    try {
      const res = await orderService.updateOrderStatus(orderId, nextStatus);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, orderStatus: res.order.orderStatus } : o)));
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder((prev) => ({ ...prev, orderStatus: res.order.orderStatus }));
      }
      toast.success(`Order updated to ${nextStatus}`);
    } catch {
      toast.error('Failed to update order status');
    }
  };

  const countByStatus = (status) => orders.filter((o) => o.orderStatus === status).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Order Management</h2>
          <p className="text-sm text-slate-500">{orders.length} orders total</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', val: orders.length },
          { label: 'Pending / Processing', val: countByStatus('Pending') + countByStatus('Processing') },
          { label: 'Shipped', val: countByStatus('Shipped') },
          { label: 'Delivered', val: countByStatus('Delivered') },
        ].map((s) => (
          <div key={s.label} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs text-slate-500 font-medium mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-slate-900">{s.val}</p>
          </div>
        ))}
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div tabIndex={0} role="region" aria-label="Orders table" className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50">
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Order ID</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Customer</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Date</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Items</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Total</th>
                <th scope="col" className="text-left px-4 py-3.5 font-medium text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center py-12 text-slate-400">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-slate-400">No orders placed yet.</td></tr>
              ) : orders.map((order) => {
                const sc = statusConfig[order.orderStatus] || statusConfig.Pending;
                const Icon = sc.icon;
                return (
                  <tr
                    key={order._id}
                    onClick={() => setSelectedOrder(order)}
                    className="border-b border-slate-50 hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3.5 font-mono text-xs font-medium text-slate-900 whitespace-nowrap">
                      {order._id.slice(-8).toUpperCase()}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-slate-900 whitespace-nowrap">{order.user?.name || 'Customer'}</p>
                      <p className="text-xs text-slate-500">{order.user?.email || ''}</p>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                      {order.orderItems?.reduce((sum, i) => sum + i.qty, 0) || 0}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                      ${Number(order.totalPrice || 0).toFixed(2)}
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-2">
                        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${sc.cls}`}>
                          <Icon size={12} aria-hidden="true" /> {order.orderStatus}
                        </span>
                        <select
                          aria-label={`Update status for order ${order._id.slice(-8)}`}
                          value={order.orderStatus}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          className="text-xs border border-slate-200 rounded-lg px-2 py-1 bg-white text-slate-700"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Order #${selectedOrder._id.slice(-8).toUpperCase()}` : 'Order Details'}
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs space-y-1">
              <p><span className="font-semibold text-slate-800">Customer:</span> {selectedOrder.user?.name} ({selectedOrder.user?.email})</p>
              <p><span className="font-semibold text-slate-800">Shipping:</span> {selectedOrder.shippingAddress?.address}, {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.postalCode}, {selectedOrder.shippingAddress?.country}</p>
              <p><span className="font-semibold text-slate-800">Payment:</span> {selectedOrder.paymentMethod}</p>
            </div>
            <div className="space-y-2.5">
              {selectedOrder.orderItems?.map((item, i) => (
                <div key={i} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-slate-900 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500">Qty {item.qty} × ${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-slate-900">${(item.qty * item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
              <span className="font-semibold text-slate-700">Total</span>
              <span className="font-bold text-lg text-slate-900">${Number(selectedOrder.totalPrice || 0).toFixed(2)}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
