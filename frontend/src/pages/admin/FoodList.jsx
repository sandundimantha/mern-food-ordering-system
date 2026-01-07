import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const FoodList = () => {
    const [foods, setFoods] = useState([]);
    const { user } = useContext(AuthContext);

    const fetchFoods = async () => {
        const { data } = await axios.get('http://localhost:5000/api/foods');
        setFoods(data);
    };

    useEffect(() => {
        fetchFoods();
    }, []);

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
            <button>Add New Food</button>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {foods.map((food) => (
                        <tr key={food._id}>
                            <td>{food._id}</td>
                            <td>{food.name}</td>
                            <td>${food.price}</td>
                            <td>{food.category}</td>
                            <td>
                                <button>Edit</button>
                                <button onClick={() => deleteHandler(food._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default FoodList;
