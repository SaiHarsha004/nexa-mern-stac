import React, { useState } from 'react';
import { Save, Store, Bell, Shield, Globe } from 'lucide-react';

export const AdminSettings = () => {
  const [settings, setSettings] = useState({
    storeName: 'Nexa',
    storeEmail: 'admin@nexastore.com',
    currency: 'USD',
    freeShippingThreshold: 100,
    taxRate: 8.5,
    emailNotifications: true,
    orderAlerts: true,
    stockAlerts: true,
    maintenanceMode: false,
  });

  const handleSave = () => {
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h3 className="text-lg font-semibold text-slate-800">Store Settings</h3>
        <p className="text-sm text-slate-500">Manage your store configuration</p>
      </div>

      {/* General */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><Store size={20} /></div>
          <h4 className="font-semibold text-slate-800">General</h4>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Store Name</label>
            <input type="text" value={settings.storeName} onChange={e => setSettings({...settings, storeName: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Contact Email</label>
            <input type="email" value={settings.storeEmail} onChange={e => setSettings({...settings, storeEmail: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Currency</label>
            <select value={settings.currency} onChange={e => setSettings({...settings, currency: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white">
              <option value="USD">USD ($)</option><option value="EUR">EUR (€)</option><option value="GBP">GBP (£)</option><option value="INR">INR (₹)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Tax Rate (%)</label>
            <input type="number" value={settings.taxRate} onChange={e => setSettings({...settings, taxRate: parseFloat(e.target.value)})} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Free Shipping Threshold ($)</label>
            <input type="number" value={settings.freeShippingThreshold} onChange={e => setSettings({...settings, freeShippingThreshold: parseFloat(e.target.value)})} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center"><Bell size={20} /></div>
          <h4 className="font-semibold text-slate-800">Notifications</h4>
        </div>
        <div className="space-y-4">
          {[
            { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email updates for store activity' },
            { key: 'orderAlerts', label: 'New Order Alerts', desc: 'Get notified when a new order is placed' },
            { key: 'stockAlerts', label: 'Low Stock Alerts', desc: 'Get notified when products are running low' },
          ].map(({ key, label, desc }) => (
            <div key={key} className="flex items-center justify-between py-2">
              <div><p className="text-sm font-medium text-slate-800">{label}</p><p className="text-xs text-slate-400">{desc}</p></div>
              <button onClick={() => setSettings(s => ({...s, [key]: !s[key]}))} className={`w-11 h-6 rounded-full transition-colors relative ${settings[key] ? 'bg-primary' : 'bg-slate-200'}`}>
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${settings[key] ? 'left-5.5 translate-x-0' : 'left-0.5'}`} style={{ left: settings[key] ? '22px' : '2px' }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center"><Shield size={20} /></div>
          <h4 className="font-semibold text-slate-800">Security & Access</h4>
        </div>
        <div className="flex items-center justify-between py-2">
          <div><p className="text-sm font-medium text-slate-800">Maintenance Mode</p><p className="text-xs text-slate-400">Temporarily take the store offline for maintenance</p></div>
          <button onClick={() => setSettings(s => ({...s, maintenanceMode: !s.maintenanceMode}))} className={`w-11 h-6 rounded-full transition-colors relative ${settings.maintenanceMode ? 'bg-red-500' : 'bg-slate-200'}`}>
            <span className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform" style={{ left: settings.maintenanceMode ? '22px' : '2px' }} />
          </button>
        </div>
      </div>

      {/* Save */}
      <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium shadow-sm">
        <Save size={16} /> Save Settings
      </button>
    </div>
  );
};
