import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import CartContext from '../context/CartContext';

const Menu = () => {
    const [foods, setFoods] = useState([]);
    const [categories, setCategories] = useState([]);
    const { addToCart } = useContext(CartContext);

    // Filter State
    const [keyword, setKeyword] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    const fetchFoods = async () => {
        let query = `?keyword=${keyword}`;
        if (selectedCategory) {
            query += `&category=${selectedCategory}`;
        }
        const { data } = await axios.get(`http://localhost:5000/api/foods${query}`);
        setFoods(data);
    };

    useEffect(() => {
        fetchFoods();
    }, [selectedCategory]); // Fetch when category changes

    useEffect(() => {
        const fetchCategories = async () => {
            const { data } = await axios.get('http://localhost:5000/api/categories');
            setCategories(data);
        };
        fetchCategories();
    }, []);

    const searchHandler = (e) => {
        e.preventDefault();
        fetchFoods();
    }

    return (
        <div className="menu-container">
            <h1>Menu</h1>

            {/* Search and Filter Bar */}
            <div className="filter-bar" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '2rem' }}>
                <form onSubmit={searchHandler} style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                        type="text"
                        placeholder="Search food..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        style={{ marginBottom: 0 }}
                    />
                    <button type="submit" className="btn-primary">Search</button>
                </form>

                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    style={{ marginBottom: 0, width: '200px' }}
                >
                    <option value="">All Categories</option>
                    {categories.map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                </select>
            </div>

            <div className="food-grid">
                {foods.length === 0 ? <p>No items found.</p> : foods.map((food) => (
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
