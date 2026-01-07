const mongoose = require('mongoose');

const paymentSchema = mongoose.Schema({
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    paymentMethod: { type: String, required: true }, // Card / Cash
    transactionId: { type: String }, // Dummy ID
    amount: { type: Number, required: true },
    paymentStatus: { type: String, default: 'Success' }, // Success / Failed
    paidAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
