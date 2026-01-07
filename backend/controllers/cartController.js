const Cart = require('../models/Cart');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user._id }).populate('items.foodId', 'name price image');
        if (!cart) {
            cart = await Cart.create({ userId: req.user._id, items: [] });
        }
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
    const { foodId, quantity, price } = req.body; // quantity default 1

    try {
        let cart = await Cart.findOne({ userId: req.user._id });

        if (!cart) {
            cart = new Cart({ userId: req.user._id, items: [] });
        }

        const itemIndex = cart.items.findIndex(item => item.foodId.toString() === foodId);

        if (itemIndex > -1) {
            // Product exists in cart, update quantity
            cart.items[itemIndex].quantity += quantity || 1;
        } else {
            // Product does not exist in cart, add new item
            cart.items.push({ foodId, quantity: quantity || 1, price });
        }

        // Calculate totals
        cart.totalItems = cart.items.reduce((acc, item) => acc + item.quantity, 0);
        cart.totalAmount = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);

        await cart.save();
        // Return fully populated cart for frontend to sync
        const fullCart = await Cart.findById(cart._id).populate('items.foodId', 'name price image');
        res.json(fullCart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:foodId
// @access  Private
const removeFromCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user._id });

        if (cart) {
            cart.items = cart.items.filter(item => item.foodId.toString() !== req.params.foodId);

            // Recalculate totals
            cart.totalItems = cart.items.reduce((acc, item) => acc + item.quantity, 0);
            cart.totalAmount = cart.items.reduce((acc, item) => acc + item.quantity * item.price, 0);

            await cart.save();
            const fullCart = await Cart.findById(cart._id).populate('items.foodId', 'name price image');
            res.json(fullCart);
        } else {
            res.status(404).json({ message: 'Cart not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user._id });
        if (cart) {
            cart.items = [];
            cart.totalItems = 0;
            cart.totalAmount = 0;
            await cart.save();
            res.json(cart);
        } else {
            res.json({ message: 'Cart already empty' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = { getCart, addToCart, removeFromCart, clearCart };
