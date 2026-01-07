const mongoose = require('mongoose');

const settingsSchema = mongoose.Schema({
    siteName: { type: String, default: 'Online Food Ordering System' },
    deliveryFee: { type: Number, default: 0 },
    taxPercentage: { type: Number, default: 0 },
    currency: { type: String, default: 'LKR' },
    isOnline: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
