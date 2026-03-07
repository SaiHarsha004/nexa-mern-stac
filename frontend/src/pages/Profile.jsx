import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { User, Package, Heart, LogOut } from 'lucide-react';

export const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0 space-y-2">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-6 flex flex-col items-center">
             <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
               <User size={40} />
             </div>
             <h3 className="font-heading font-bold text-lg text-text-main">{user.name}</h3>
             <p className="text-slate-500 text-sm">{user.email}</p>
          </div>
          
          <nav className="flex flex-col gap-1 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left text-sm font-medium ${activeTab === 'orders' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Package size={18} /> My Orders
            </button>
            <button 
              onClick={() => setActiveTab('wishlist')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left text-sm font-medium ${activeTab === 'wishlist' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <Heart size={18} /> Wishlist
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left text-sm font-medium ${activeTab === 'settings' ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <User size={18} /> Account Settings
            </button>
            <hr className="my-2 border-slate-100" />
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left text-sm font-medium text-rose-500 hover:bg-rose-50"
            >
              <LogOut size={18} /> Sign Out
            </button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8">
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-2xl font-heading font-bold mb-6 text-text-main">Order History</h2>
              <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-100">
                <Package size={48} className="mx-auto text-slate-300 mb-4" />
                <h3 className="text-lg font-medium text-slate-700 mb-2">No orders found</h3>
                <p className="text-slate-500 mb-6 max-w-xs mx-auto text-sm">Looks like you haven't made your first purchase yet.</p>
                <Button onClick={() => navigate('/')}>Start Shopping</Button>
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <h2 className="text-2xl font-heading font-bold mb-6 text-text-main">My Wishlist</h2>
              <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-100">
                <Heart size={48} className="mx-auto text-slate-300 mb-4" />
                <h3 className="text-lg font-medium text-slate-700 mb-2">Your wishlist is empty</h3>
                <Button variant="outline" onClick={() => navigate('/')}>Discover Products</Button>
              </div>
            </div>
          )}

           {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl font-heading font-bold mb-6 text-text-main">Account Settings</h2>
              <form className="max-w-md space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input type="text" defaultValue={user.name} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input type="email" defaultValue={user.email} disabled className="w-full px-4 py-2 border border-slate-200 bg-slate-50 rounded-lg text-slate-500 cursor-not-allowed" />
                </div>
                <Button className="mt-4">Save Changes</Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
