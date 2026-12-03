const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  storeName: { type: String, default: 'Nexa' },
  storeEmail: { type: String, default: 'admin@nexastore.com' },
  currency: { type: String, default: 'USD' },
  freeShippingThreshold: { type: Number, default: 100 },
  taxRate: { type: Number, default: 5 },
  emailNotifications: { type: Boolean, default: true },
  orderAlerts: { type: Boolean, default: true },
  stockAlerts: { type: Boolean, default: true },
  maintenanceMode: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
