import { useState, useContext, useEffect } from 'react';

import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('Cash');
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        } else if (cartItems.length === 0) {
            navigate('/menu');
        }
    }, [user, cartItems, navigate]);


    const total = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    const submitHandler = async (e) => {
        e.preventDefault();

        const orderData = {
            orderItems: cartItems.map(item => ({
                name: item.name,
                quantity: item.qty,
                image: item.image,
                price: item.price,
                foodId: item._id
            })),
            shippingAddress: address,
            phone,
            paymentMethod,
            totalPrice: total
        };

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };
            await axios.post('http://localhost:5000/api/orders', orderData, config);
            clearCart();
            alert('Order Placed Successfully!');
            navigate('/');
        } catch (error) {
            alert('Order Failed');
        }
    };

    return (
        <div className="checkout-container">
            <h1>Checkout</h1>
            <form onSubmit={submitHandler}>
                <h3>Delivery Address</h3>
                <input
                    type="text"
                    placeholder="Enter your address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                />

                <h3>Phone Number</h3>
                <input
                    type="text"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                />


                <h3>Payment Method</h3>
                <div className="payment-options">
                    <div
                        className={`payment-card ${paymentMethod === 'Card' ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod('Card')}
                    >
                        <span>💳</span> Credit Card
                    </div>
                    <div
                        className={`payment-card ${paymentMethod === 'PayPal' ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod('PayPal')}
                    >
                        <span>🅿️</span> PayPal
                    </div>
                    <div
                        className={`payment-card ${paymentMethod === 'Cash' ? 'selected' : ''}`}
                        onClick={() => setPaymentMethod('Cash')}
                    >
                        <span>💵</span> Cash on Delivery
                    </div>
                </div>

                <h2>Total: ${total.toFixed(2)}</h2>
                <button type="submit" className="btn-primary">Place Order</button>
            </form>
        </div>
    );
};
export default Checkout;
