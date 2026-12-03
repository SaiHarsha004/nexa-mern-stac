import React, { useEffect, useState } from 'react';
import { Save, Store, Bell, Shield } from 'lucide-react';
import { apiClient } from '../../services/apiClient';
import { toast } from 'react-toastify';

export const AdminSettings = () => {
  const [settings, setSettings] = useState({
    storeName: 'Nexa',
    storeEmail: 'admin@nexastore.com',
    currency: 'USD',
    freeShippingThreshold: 100,
    taxRate: 5,
    emailNotifications: true,
    orderAlerts: true,
    stockAlerts: true,
    maintenanceMode: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get('/settings');
        if (res.data?.settings) {
          setSettings((prev) => ({ ...prev, ...res.data.settings }));
        }
      } catch {
        console.error('Failed to load settings');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await apiClient.put('/settings', settings);
      if (res.data?.settings) {
        setSettings((prev) => ({ ...prev, ...res.data.settings }));
      }
      toast.success('Store settings saved!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="py-12 text-center text-slate-500 text-sm">Loading settings...</div>;

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Store Settings</h2>
        <p className="text-sm text-slate-500">Manage your store configuration</p>
      </div>

      {/* General */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-neutral-100 text-neutral-900 flex items-center justify-center">
            <Store size={20} aria-hidden="true" />
          </div>
          <h3 className="font-semibold text-slate-900">General</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="store-name" className="block text-sm font-medium text-slate-700 mb-1.5">Store Name</label>
            <input
              id="store-name"
              type="text"
              required
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black"
            />
          </div>
          <div>
            <label htmlFor="store-email" className="block text-sm font-medium text-slate-700 mb-1.5">Contact Email</label>
            <input
              id="store-email"
              type="email"
              required
              value={settings.storeEmail}
              onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black"
            />
          </div>
          <div>
            <label htmlFor="store-currency" className="block text-sm font-medium text-slate-700 mb-1.5">Currency</label>
            <select
              id="store-currency"
              value={settings.currency}
              onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black bg-white"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </div>
          <div>
            <label htmlFor="store-tax" className="block text-sm font-medium text-slate-700 mb-1.5">Tax Rate (%)</label>
            <input
              id="store-tax"
              type="number"
              step="0.1"
              min="0"
              value={settings.taxRate}
              onChange={(e) => setSettings({ ...settings, taxRate: parseFloat(e.target.value) || 0 })}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black"
            />
          </div>
          <div>
            <label htmlFor="store-shipping" className="block text-sm font-medium text-slate-700 mb-1.5">Free Shipping Threshold ($)</label>
            <input
              id="store-shipping"
              type="number"
              min="0"
              value={settings.freeShippingThreshold}
              onChange={(e) => setSettings({ ...settings, freeShippingThreshold: parseFloat(e.target.value) || 0 })}
              className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
            <Bell size={20} aria-hidden="true" />
          </div>
          <h3 className="font-semibold text-slate-900">Notifications</h3>
        </div>
        <div className="space-y-4">
          {[
            { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email updates for store activity' },
            { key: 'orderAlerts', label: 'New Order Alerts', desc: 'Get notified when a new order is placed' },
            { key: 'stockAlerts', label: 'Low Stock Alerts', desc: 'Get notified when products are running low' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2 gap-4">
              <div>
                <p className="text-sm font-medium text-slate-800">{label}</p>
                <p className="text-xs text-slate-500">{desc}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(settings[key])}
                aria-label={label}
                onClick={() => setSettings((s) => ({ ...s, [key]: !s[key] }))}
                className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${settings[key] ? 'bg-black' : 'bg-slate-200'}`}
              >
                <span
                  className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
                  style={{ left: settings[key] ? '22px' : '2px' }}
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
            <Shield size={20} aria-hidden="true" />
          </div>
          <h3 className="font-semibold text-slate-900">Security &amp; Access</h3>
        </div>
        <div className="flex items-center justify-between py-2 gap-4">
          <div>
            <p className="text-sm font-medium text-slate-800">Maintenance Mode</p>
            <p className="text-xs text-slate-500">Temporarily take the store offline for maintenance</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={Boolean(settings.maintenanceMode)}
            aria-label="Maintenance Mode"
            onClick={() => setSettings((s) => ({ ...s, maintenanceMode: !s.maintenanceMode }))}
            className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${settings.maintenanceMode ? 'bg-red-600' : 'bg-slate-200'}`}
          >
            <span
              className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
              style={{ left: settings.maintenanceMode ? '22px' : '2px' }}
            />
          </button>
        </div>
      </div>

      {/* Save */}
      <button
        type="submit"
        disabled={saving}
        className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl hover:bg-neutral-800 disabled:opacity-50 transition-colors text-sm font-medium shadow-sm"
      >
        <Save size={16} aria-hidden="true" /> {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </form>
  );
};
