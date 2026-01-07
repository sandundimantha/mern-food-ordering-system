const Settings = require('../models/Settings');

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
const getSettings = async (req, res) => {
    try {
        // Assume single settings document
        let settings = await Settings.findOne();
        if (!settings) {
            settings = await Settings.create({});
        }
        res.json(settings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private/Admin
const updateSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) {
            settings = new Settings();
        }

        settings.siteName = req.body.siteName || settings.siteName;
        settings.currency = req.body.currency || settings.currency;
        settings.deliveryFee = req.body.deliveryFee !== undefined ? req.body.deliveryFee : settings.deliveryFee;
        settings.taxRate = req.body.taxRate !== undefined ? req.body.taxRate : settings.taxRate;

        const updatedSettings = await settings.save();
        res.json(updatedSettings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getSettings, updateSettings };
