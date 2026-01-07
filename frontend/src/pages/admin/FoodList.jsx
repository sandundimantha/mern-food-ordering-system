import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const FoodList = () => {
    const [foods, setFoods] = useState([]);
    const [categories, setCategories] = useState([]);
    const { user } = useContext(AuthContext);

    // Form State
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [image, setImage] = useState('');
    const [showForm, setShowForm] = useState(false);

    const fetchFoods = async () => {
        const { data } = await axios.get('http://localhost:5000/api/foods');
        setFoods(data);
    };

    const fetchCategories = async () => {
        const { data } = await axios.get('http://localhost:5000/api/categories');
        setCategories(data);
    };

    useEffect(() => {
        fetchFoods();
        fetchCategories();
    }, []);

    const addFoodHandler = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const foodData = {
                name, description, price, categoryId, image
            };
            await axios.post('http://localhost:5000/api/foods', foodData, config);
            setShowForm(false);
            fetchFoods();
            // Reset form
            setName(''); setDescription(''); setPrice(''); setCategoryId(''); setImage('');
        } catch (error) {
            alert('Failed to add food');
        }
    };

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5000/api/foods/${id}`, config);
                fetchFoods();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    return (
        <div className="food-list-container">
            <h1>Food Management</h1>
            <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Cancel' : 'Add New Food'}
            </button>

            {showForm && (
                <form onSubmit={addFoodHandler} className="add-food-form" style={{ margin: '1rem 0', padding: '1rem', background: '#333' }}>
                    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                    <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
                    <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
                    <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} required />
                    <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
                        <option value="">Select Category</option>
                        {categories.map(c => (
                            <option key={c._id} value={c._id}>{c.name}</option>
                        ))}
                    </select>
                    <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Save Food</button>
                </form>
            )}

            <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid #555' }}>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {foods.map((food) => (
                        <tr key={food._id} style={{ borderBottom: '1px solid #333' }}>
                            <td>{food.name}</td>
                            <td>${food.price}</td>
                            <td>{food.categoryId}</td>
                            <td>
                                <button className="btn-secondary" onClick={() => deleteHandler(food._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default FoodList;
