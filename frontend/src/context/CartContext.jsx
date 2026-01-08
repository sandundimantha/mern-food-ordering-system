import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useContext(AuthContext);

    // Load cart from server if logged in, else local storage
    useEffect(() => {
        if (user && user.token) {
            const fetchServerCart = async () => {
                try {
                    const config = { headers: { Authorization: `Bearer ${user.token}` } };
                    const { data } = await axios.get('http://localhost:5000/api/cart', config);
                    // Map server items to frontend format if needed
                    const mappedItems = data.items.map(item => {
                        if (!item.foodId) return null; // Handle deleted food items
                        return {
                            _id: item.foodId._id,
                            name: item.foodId.name,
                            price: item.foodId.price,
                            image: item.foodId.image,
                            qty: item.quantity
                        };
                    }).filter(item => item !== null);
                    setCartItems(mappedItems);

                } catch (error) {
                    console.error("Failed to fetch server cart", error);
                }
            }
            fetchServerCart();
        } else {
            const storedCart = localStorage.getItem('cartItems');
            if (storedCart) {
                setCartItems(JSON.parse(storedCart));
            }
        }
    }, [user]);

    // Save to local storage only if NOT logged in
    useEffect(() => {
        if (!user) {
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
        }
    }, [cartItems, user]);

    const addToCart = async (item) => {
        if (user && user.token) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.post('http://localhost:5000/api/cart', {
                    foodId: item._id,
                    quantity: 1,
                    price: item.price
                }, config);

                // Update local state with server response (which returns full populated cart)
                const mappedItems = data.items.map(i => {
                    if (!i.foodId) return null;
                    return {
                        _id: i.foodId._id,
                        name: i.foodId.name,
                        price: i.foodId.price,
                        image: i.foodId.image,
                        qty: i.quantity
                    };
                }).filter(i => i !== null);
                setCartItems(mappedItems);
                alert("Item added to cart successfully!");
            } catch (error) {

                alert('Failed to add to server cart');
            }
        } else {
            const existItem = cartItems.find((x) => x._id === item._id);
            if (existItem) {
                setCartItems(
                    cartItems.map((x) =>
                        x._id === item._id ? { ...existItem, qty: existItem.qty + 1 } : x
                    )
                );
            } else {
                setCartItems([...cartItems, { ...item, qty: 1 }]);
            }
            alert("Item added to cart successfully!");
        }

    };

    const removeFromCart = async (id) => {
        if (user && user.token) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.delete(`http://localhost:5000/api/cart/${id}`, config);
                const mappedItems = data.items.map(i => ({
                    _id: i.foodId._id,
                    name: i.foodId.name,
                    price: i.foodId.price,
                    image: i.foodId.image,
                    qty: i.quantity
                }));
                setCartItems(mappedItems);
            } catch (error) {
                console.error("Failed to remove from server cart", error);
            }
        } else {
            setCartItems(cartItems.filter((item) => item._id !== id));
        }
    };

    const clearCart = async () => {
        if (user && user.token) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete('http://localhost:5000/api/cart', config);
                setCartItems([]);
            } catch (error) {
                console.error("Failed to clear server cart", error);
            }
        } else {
            setCartItems([]);
        }
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
