const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    orderItems: [{
        name: { type: String, required: true },
        qty: { type: Number, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        food: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Food' },
    }],
    shippingAddress: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    totalPrice: { type: Number, required: true },
    status: {
        type: String,
        required: true,
        default: 'Pending',
        enum: ['Pending', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled']
    },
    isPaid: { type: Boolean, default: false },
    paidAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
