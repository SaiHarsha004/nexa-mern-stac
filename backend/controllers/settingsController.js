const Settings = require('../models/Settings');

const getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.json({ success: true, settings });
  } catch (error) {
    next(error);
  }
};

const updateSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings();
    }

    const allowedFields = [
      'storeName',
      'storeEmail',
      'currency',
      'freeShippingThreshold',
      'taxRate',
      'emailNotifications',
      'orderAlerts',
      'stockAlerts',
      'maintenanceMode',
    ];
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        settings[key] = req.body[key];
      }
    }

    const saved = await settings.save();
    res.json({ success: true, settings: saved });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSettings, updateSettings };
