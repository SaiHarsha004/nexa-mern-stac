import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { orderService } from '../services/orderService';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { User, Package, Heart, LogOut, ShoppingCart, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

const STATUS_BADGES = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Processing: 'bg-blue-50 text-blue-700 border-blue-200',
  Shipped: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Cancelled: 'bg-red-50 text-red-700 border-red-200',
  Refunded: 'bg-slate-100 text-slate-700 border-slate-200',
};

export const Profile = () => {
  const { user, logout, updateProfile, toggleWishlist } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [nameInput, setNameInput] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setNameInput(user.name || '');
  }, [user, navigate]);

  useEffect(() => {
    if (!user) return;
    const fetchOrders = async () => {
      try {
        setLoadingOrders(true);
        const res = await orderService.getMyOrders();
        setOrders(res.orders || []);
      } catch {
        console.error('Failed to fetch orders');
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchOrders();
  }, [user]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    if (!nameInput.trim()) {
      toast.error('Name cannot be empty');
      return;
    }
    setSavingProfile(true);
    try {
      await updateProfile({ name: nameInput.trim() });
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const wishlistItems = Array.isArray(user.wishlist) ? user.wishlist.filter((w) => w && typeof w === 'object') : [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <h1 className="sr-only">My Account</h1>
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Sidebar */}
        <aside className="w-full md:w-64 shrink-0 space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-neutral-100 text-neutral-900 rounded-full flex items-center justify-center mb-3 font-bold text-xl">
              {user.name?.charAt(0)?.toUpperCase() || <User size={28} />}
            </div>
            <h2 className="font-heading font-bold text-lg text-text-main">{user.name}</h2>
            <p className="text-slate-500 text-sm break-all">{user.email}</p>
          </div>

          <nav aria-label="Account sections" className="flex flex-col gap-1 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left text-sm font-medium ${activeTab === 'orders' ? 'bg-black text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Package size={18} aria-hidden="true" /> My Orders ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('wishlist')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left text-sm font-medium ${activeTab === 'wishlist' ? 'bg-black text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Heart size={18} aria-hidden="true" /> Wishlist ({wishlistItems.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left text-sm font-medium ${activeTab === 'settings' ? 'bg-black text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <User size={18} aria-hidden="true" /> Account Settings
            </button>
            <hr className="my-1.5 border-slate-100" />
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left text-sm font-medium text-rose-600 hover:bg-rose-50"
            >
              <LogOut size={18} aria-hidden="true" /> Sign Out
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <section className="flex-1 w-full bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-2xl font-heading font-bold mb-6 text-text-main">Order History</h2>
              {loadingOrders ? (
                <div className="py-12 text-center text-slate-500 text-sm">Loading your orders...</div>
              ) : orders.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-100">
                  <Package size={44} className="mx-auto text-slate-300 mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-medium text-slate-700 mb-2">No orders found</h3>
                  <p className="text-slate-500 mb-6 max-w-xs mx-auto text-sm">
                    Looks like you haven’t made your first purchase yet.
                  </p>
                  <Button type="button" onClick={() => navigate('/products')}>Start Shopping</Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order._id} className="p-5 rounded-xl border border-slate-200/80 bg-slate-50/40 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/70">
                        <div>
                          <p className="text-xs text-slate-500">Order ID</p>
                          <p className="text-sm font-mono font-semibold text-slate-900">{order._id}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Placed on</p>
                          <p className="text-sm font-medium text-slate-800">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500">Total</p>
                          <p className="text-sm font-bold text-slate-900">${order.totalPrice.toFixed(2)}</p>
                        </div>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${STATUS_BADGES[order.orderStatus] || 'bg-slate-100 text-slate-700'}`}>
                          {order.orderStatus}
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {order.orderItems.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between gap-3 text-sm">
                            <div className="flex items-center gap-3 min-w-0">
                              <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-white border border-slate-200 shrink-0" />
                              <div className="min-w-0">
                                <p className="font-medium text-slate-800 truncate">{item.name}</p>
                                <p className="text-xs text-slate-500">Qty: {item.qty} × ${item.price.toFixed(2)}</p>
                              </div>
                            </div>
                            <span className="font-medium text-slate-900 shrink-0">${(item.qty * item.price).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <h2 className="text-2xl font-heading font-bold mb-6 text-text-main">My Wishlist</h2>
              {wishlistItems.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-100">
                  <Heart size={44} className="mx-auto text-slate-300 mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-medium text-slate-700 mb-2">Your wishlist is empty</h3>
                  <p className="text-slate-500 mb-6 text-sm">Save products you love for later.</p>
                  <Button type="button" variant="outline" onClick={() => navigate('/products')}>Discover Products</Button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {wishlistItems.map((item) => {
                    const hasDiscount = Boolean(item.discountPrice > 0 && item.discountPrice < item.price);
                    const displayPrice = hasDiscount ? item.discountPrice : item.price;
                    return (
                      <div key={item._id} className="flex gap-4 p-4 rounded-xl border border-slate-200 bg-white">
                        <Link to={`/product/${item._id}`} className="w-20 h-20 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                          <img src={item.images?.[0]?.url} alt={item.name} className="w-full h-full object-cover" />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <Link to={`/product/${item._id}`} className="font-semibold text-sm text-slate-900 hover:underline line-clamp-1">
                              {item.name}
                            </Link>
                            <p className="text-sm font-bold text-slate-900 mt-1">${Number(displayPrice).toFixed(2)}</p>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => addToCart(item, 1)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-black text-white rounded-full hover:bg-neutral-800"
                            >
                              <ShoppingCart size={12} aria-hidden="true" /> Add to Cart
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(item._id)}
                              aria-label={`Remove ${item.name} from wishlist`}
                              className="p-1.5 text-slate-400 hover:text-red-600 rounded-full hover:bg-red-50"
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl font-heading font-bold mb-6 text-text-main">Account Settings</h2>
              <form onSubmit={handleSaveSettings} className="max-w-md space-y-4">
                <div>
                  <label htmlFor="profile-name" className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                  <input
                    id="profile-name"
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black"
                  />
                </div>
                <div>
                  <label htmlFor="profile-email" className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                  <input
                    id="profile-email"
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full px-4 py-2.5 border border-slate-200 bg-slate-50 rounded-xl text-slate-500 cursor-not-allowed"
                  />
                </div>
                <Button type="submit" disabled={savingProfile} className="mt-2">
                  {savingProfile ? 'Saving...' : 'Save Changes'}
                </Button>
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
