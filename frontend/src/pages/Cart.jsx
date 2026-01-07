import { useContext } from 'react';
import CartContext from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cartItems, removeFromCart } = useContext(CartContext);
    const navigate = useNavigate();

    const total = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    const checkoutHandler = () => {
        navigate('/checkout');
    };

    return (
        <div className="cart-container">
            <h1>Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                <>
                    {cartItems.map((item) => (
                        <div key={item._id} className="cart-item">
                            <img src={item.image} alt={item.name} width="100" />
                            <div>{item.name}</div>
                            <div>${item.price} x {item.qty}</div>
                            <button className="btn-secondary" onClick={() => removeFromCart(item._id)}>Remove</button>
                        </div>
                    ))}
                    <h2>Total: ${total.toFixed(2)}</h2>
                    <button className="btn-primary" onClick={checkoutHandler}>Proceed to Checkout</button>
                </>
            )}
        </div>
    );
};
export default Cart;
