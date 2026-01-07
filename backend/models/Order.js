const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    orderNumber: { type: String, required: true, unique: true }, // Unique Order ID
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    items: [{
        foodId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Food' },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
    }],
    subtotal: { type: Number, required: true },
    deliveryFee: { type: Number, required: true, default: 0 },
    totalAmount: { type: Number, required: true },
    deliveryAddress: { type: String, required: true },
    phone: { type: String, required: true },
    paymentMethod: { type: String, required: true }, // Cash / Card
    paymentStatus: { type: String, required: true, default: 'Pending' }, // Paid / Pending
    orderStatus: {
        type: String,
        required: true,
        default: 'Pending',
        enum: ['Pending', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled']
    },
    orderedAt: { type: Date, default: Date.now },
    deliveredAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
