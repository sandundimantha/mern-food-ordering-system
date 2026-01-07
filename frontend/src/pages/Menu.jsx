import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import CartContext from '../context/CartContext';

const Menu = () => {
    const [foods, setFoods] = useState([]);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchFoods = async () => {
            const { data } = await axios.get('http://localhost:5000/api/foods');
            setFoods(data);
        };
        fetchFoods();
    }, []);

    return (
        <div className="menu-container">
            <h1>Menu</h1>
            <div className="food-grid">
                {foods.map((food) => (
                    <div key={food._id} className="food-card">
                        <img src={food.image} alt={food.name} width="200" />
                        <h3>{food.name}</h3>
                        <p>{food.description}</p>
                        <p className="price">${food.price}</p>
                        <button className="btn-primary" onClick={() => addToCart(food)}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Menu;
