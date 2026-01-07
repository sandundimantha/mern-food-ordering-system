const mongoose = require('mongoose');

const adminLogSchema = mongoose.Schema({
    adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true }, // e.g., 'Deleted Food'
    targetId: { type: mongoose.Schema.Types.ObjectId }, // ID of affected record
}, { timestamps: true });

module.exports = mongoose.model('AdminLog', adminLogSchema);
