import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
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
        try {
            let query = `?keyword=${keyword}`;
            if (selectedCategory) {
                query += `&category=${selectedCategory}`;
            }
            const { data } = await axios.get(`http://localhost:5000/api/foods${query}`);
            if (data.length > 0) {
                setFoods(data);
            } else {
                let filtered = sampleFoods;
                if (keyword) {
                    filtered = filtered.filter(f => f.name.toLowerCase().includes(keyword.toLowerCase()));
                }
                if (selectedCategory) {
                    // Check both categories and sampleCategories in case of switch
                    const allCats = [...categories, ...sampleCategories];
                    const cat = allCats.find(c => c._id === selectedCategory);
                    if (cat) {
                        filtered = filtered.filter(f => f.categoryName === cat.name);
                    }
                }
                setFoods(filtered);
            }
        } catch (error) {
            console.log('Error fetching foods, using sample data');
            let filtered = sampleFoods;
            if (keyword) {
                filtered = filtered.filter(f => f.name.toLowerCase().includes(keyword.toLowerCase()));
            }
            if (selectedCategory) {
                const allCats = [...categories, ...sampleCategories];
                const cat = allCats.find(c => c._id === selectedCategory);
                if (cat) {
                    filtered = filtered.filter(f => f.categoryName === cat.name);
                }
            }
            setFoods(filtered);
        }
    };

    const sampleFoods = [
        {
            _id: '1',
            name: 'Classic Chicken Burger',
            description: 'Juicy chicken patty with cheddar cheese, lettuce, tomato, and our secret sauce.',
            price: 8.99,
            image: '/assets/food_images/burger.png',
            rating: 4.8,
            preparationTime: 15,
            categoryName: 'Burgers'
        },
        {
            _id: '2',
            name: 'Double Cheese Burger',
            description: 'Two beef patties with extra melted cheese and pickles.',
            price: 10.99,
            image: '/assets/food_images/burger.png',
            rating: 4.9,
            preparationTime: 20,
            categoryName: 'Burgers'
        },
        {
            _id: '3',
            name: 'Spicy Chicken Kottu',
            description: 'Authentic Sri Lankan kottu roti with spicy chicken curry and vegetables.',
            price: 7.99,
            image: '/assets/food_images/kottu.png',
            rating: 4.7,
            preparationTime: 25,
            categoryName: 'Kottu'
        },
        {
            _id: '4',
            name: 'Cheese Kottu',
            description: 'Creamy cheese kottu for cheese lovers.',
            price: 8.99,
            image: '/assets/food_images/kottu.png',
            rating: 4.8,
            preparationTime: 25,
            categoryName: 'Kottu'
        },
        {
            _id: '5',
            name: 'Egg Kottu',
            description: 'Standard kottu with eggs and vegetables.',
            price: 6.99,
            image: '/assets/food_images/kottu.png',
            rating: 4.5,
            preparationTime: 20,
            categoryName: 'Kottu'
        },
        {
            _id: '6',
            name: 'Chicken Fried Rice',
            description: 'Classic fried rice with grilled chicken chunks.',
            price: 9.99,
            image: '/assets/food_images/fried_rice.png',
            rating: 4.6,
            preparationTime: 20,
            categoryName: 'Rice'
        },
        {
            _id: '7',
            name: 'Seafood Fried Rice',
            description: 'Fried rice with shrimp, calamari, and fish.',
            price: 11.99,
            image: '/assets/food_images/fried_rice.png',
            rating: 4.7,
            preparationTime: 25,
            categoryName: 'Rice'
        },
        {
            _id: '8',
            name: 'Vegetable Fried Rice',
            description: 'Healthy fried rice with assorted vegetables.',
            price: 8.49,
            image: '/assets/food_images/fried_rice.png',
            rating: 4.4,
            preparationTime: 20,
            categoryName: 'Rice'
        },
        {
            _id: '9',
            name: 'Soft Boiled Egg Dish',
            description: 'Two soft boiled eggs seasoned with black pepper.',
            price: 3.99,
            image: '/assets/food_images/boiled_egg.png',
            rating: 4.9,
            preparationTime: 10,
            categoryName: 'Sides'
        },
        {
            _id: '10',
            name: 'Grilled Ribeye Steak',
            description: 'Premium ribeye steak grilled to perfection with sides.',
            price: 24.99,
            image: '/assets/food_images/steak.png',
            rating: 4.9,
            preparationTime: 30,
            categoryName: 'Steak'
        },
        {
            _id: '11',
            name: 'Pepper Steak',
            description: 'Juicy steak topped with creamy black pepper sauce.',
            price: 22.99,
            image: '/assets/food_images/steak.png',
            rating: 4.8,
            preparationTime: 30,
            categoryName: 'Steak'
        },
        {
            _id: '12',
            name: 'Classic Hotdog',
            description: 'American style hotdog with mustard and ketchup.',
            price: 5.99,
            image: '/assets/food_images/hotdog.png',
            rating: 4.5,
            preparationTime: 10,
            categoryName: 'Fast Food'
        },
        {
            _id: '13',
            name: 'Chili Cheese Dog',
            description: 'Hotdog topped with spicy chili and melted cheese.',
            price: 6.99,
            image: '/assets/food_images/hotdog.png',
            rating: 4.7,
            preparationTime: 12,
            categoryName: 'Fast Food'
        },
        {
            _id: '14',
            name: 'Fresh Orange Juice',
            description: 'Freshly squeezed orange juice with ice.',
            price: 4.49,
            image: '/assets/food_images/juice.png',
            rating: 4.8,
            preparationTime: 5,
            categoryName: 'Drinks'
        },
        {
            _id: '15',
            name: 'Mixed Fruit Juice',
            description: 'A blend of seasonal tropical fruits.',
            price: 5.49,
            image: '/assets/food_images/juice.png',
            rating: 4.9,
            preparationTime: 5,
            categoryName: 'Drinks'
        },
        {
            _id: '16',
            name: 'Mixed Grill Platter',
            description: 'Assortment of grilled meats including chicken, sausage, and steak.',
            price: 29.99,
            image: '/assets/food_images/mixed_grill.png',
            rating: 5.0,
            preparationTime: 40,
            categoryName: 'Grill'
        },
        {
            _id: '17',
            name: 'BBQ Feast',
            description: 'Large platter of BBQ ribs, chicken wings, and sides.',
            price: 27.99,
            image: '/assets/food_images/mixed_grill.png',
            rating: 4.9,
            preparationTime: 35,
            categoryName: 'Grill'
        },
        {
            _id: '18',
            name: 'Chicken Chopsy',
            description: 'Chinese style chicken chopsy with vegetables and crispy noodles.',
            price: 12.99,
            image: '/assets/food_images/chopsy.png',
            rating: 4.6,
            preparationTime: 25,
            categoryName: 'Chopsy'
        },
        {
            _id: '19',
            name: 'Pork Chopsy',
            description: 'Savory pork chopsy with thick gravy and noodles.',
            price: 13.99,
            image: '/assets/food_images/chopsy.png',
            rating: 4.7,
            preparationTime: 25,
            categoryName: 'Chopsy'
        },
        {
            _id: '20',
            name: 'Seafood Chopsy',
            description: 'Chopsy with shrimp, cuttlefish, and fish fillet.',
            price: 14.99,
            image: '/assets/food_images/chopsy.png',
            rating: 4.8,
            preparationTime: 25,
            categoryName: 'Chopsy'
        }
    ];

    useEffect(() => {
        fetchFoods();
    }, [selectedCategory]); // Fetch when category changes

    const sampleCategories = [
        { _id: '1', name: 'Burgers' },
        { _id: '2', name: 'Kottu' },
        { _id: '3', name: 'Rice' },
        { _id: '4', name: 'Sides' },
        { _id: '5', name: 'Steak' },
        { _id: '6', name: 'Fast Food' },
        { _id: '7', name: 'Drinks' },
        { _id: '8', name: 'Grill' },
        { _id: '9', name: 'Chopsy' }
    ];

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/categories');
                if (data.length > 0) {
                    setCategories(data);
                } else {
                    setCategories(sampleCategories);
                }
            } catch (error) {
                setCategories(sampleCategories);
            }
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
                        <Link to={`/food/${food._id}`}>
                            <img src={food.image} alt={food.name} />
                        </Link>
                        <div className="food-card-content">
                            <Link to={`/food/${food._id}`}>
                                <h3>{food.name}</h3>
                            </Link>
                            <div className="food-meta" style={{ display: 'flex', gap: '1rem', color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                <span>⭐ {food.rating > 0 ? food.rating : 'New'}</span>
                                <span>⏰ {food.preparationTime} mins</span>
                            </div>
                            <p className="description">{food.description.substring(0, 60)}...</p>
                            <div className="card-footer">
                                <span className="price">${food.price.toFixed(2)}</span>
                                <button className="btn-primary" onClick={() => addToCart(food)}>Add to Cart</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Menu;
