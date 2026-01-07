import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const CategoryList = () => {
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState('');
    const { user } = useContext(AuthContext);

    const fetchCategories = async () => {
        const { data } = await axios.get('http://localhost:5000/api/categories');
        setCategories(data);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const addCategoryHandler = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/categories', { name: newCategory }, config);
            setNewCategory('');
            fetchCategories();
        } catch (error) {
            alert('Failed to add category');
        }
    };

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5000/api/categories/${id}`, config);
                fetchCategories();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    return (
        <div className="category-list-container">
            <h1>Category Management</h1>
            <form onSubmit={addCategoryHandler}>
                <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="New Category Name"
                />
                <button type="submit">Add Category</button>
            </form>
            <ul>
                {categories.map((category) => (
                    <li key={category._id}>
                        {category.name}
                        <button onClick={() => deleteHandler(category._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};
export default CategoryList;
