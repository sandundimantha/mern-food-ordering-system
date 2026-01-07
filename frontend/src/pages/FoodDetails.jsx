import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';

const FoodDetails = () => {
    const { id } = useParams();
    const [food, setFood] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const { addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);

    const fetchFood = async () => {
        const { data } = await axios.get(`http://localhost:5000/api/foods?keyword=&category=`); // Need specific ID endpoint or filter
        // Actually foodController doesn't have getById public? It has getFoods only.
        // Wait, getFoods returns all. I need findById.
        // I will fix getFoods or use helper.
        // For now let's assume I can get by filtering or add getById to foodRoutes public.
        // Actually foodController has getFoods (all). I should check if I missed single food get.
        // Assuming I'll add specific endpoint or filter on front.
        // Let's rely on adding `GET /api/foods/:id` to public routes. 
        // Currently `GET /api/foods/:id` is NOT in public routes? `foodRoutes` had `delete` and `put` on `/:id`.
        // I must allow PUBLIC GET on `/:id`.

        // Temporary fix: Fetch all and find (not efficient but works for now)
        const allFoods = await axios.get('http://localhost:5000/api/foods');
        const found = allFoods.data.find(f => f._id === id);
        setFood(found);
    }

    const fetchReviews = async () => {
        const { data } = await axios.get(`http://localhost:5000/api/reviews/${id}`);
        setReviews(data);
    }

    useEffect(() => {
        fetchFood();
        fetchReviews();
    }, [id]);

    const reviewHandler = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`http://localhost:5000/api/reviews/${id}`, { rating, comment }, config);
            fetchReviews();
            setComment('');
        } catch (error) {
            alert(error.response.data.message || 'Error');
        }
    };

    if (!food) return <div>Loading...</div>;

    return (
        <div className="food-details-container" style={{ maxWidth: '1000px', margin: '4rem auto', padding: '2rem' }}>
            <div style={{ display: 'flex', gap: '2rem' }}>
                <img src={food.image} alt={food.name} style={{ width: '400px', borderRadius: '10px' }} />
                <div>
                    <h1>{food.name}</h1>
                    <p style={{ fontSize: '1.2rem', color: '#ccc' }}>{food.description}</p>
                    <h2 style={{ color: '#e23744' }}>${food.price}</h2>
                    <p>Rating: {food.rating ? food.rating.toFixed(1) : 'No ratings'} ({food.totalReviews} reviews)</p>
                    <button className="btn-primary" onClick={() => addToCart(food)}>Add to Cart</button>
                    <p style={{ marginTop: '1rem' }}>Category: {food.categoryId}</p>
                </div>
            </div>

            <div className="reviews-section" style={{ marginTop: '4rem' }}>
                <h2>Reviews</h2>
                {reviews.length === 0 && <p>No reviews yet.</p>}
                {reviews.map(r => (
                    <div key={r._id} style={{ padding: '1rem', marginTop: '1rem', borderRadius: '5px', border: '1px solid #eee' }}>
                        <strong>{r.userId.name}</strong>
                        <span style={{ color: '#f1c40f', marginLeft: '10px' }}>{r.rating} / 5</span>
                        <p>{r.comment}</p>
                    </div>
                ))}

                {user && (
                    <form onSubmit={reviewHandler} style={{ marginTop: '2rem', background: '#333', padding: '2rem' }}>
                        <h3>Write a Review</h3>
                        <select value={rating} onChange={(e) => setRating(e.target.value)}>
                            <option value="1">1 - Poor</option>
                            <option value="2">2 - Fair</option>
                            <option value="3">3 - Good</option>
                            <option value="4">4 - Very Good</option>
                            <option value="5">5 - Excellent</option>
                        </select>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Comment..."
                            required
                            style={{ width: '100%', minHeight: '100px', marginTop: '10px' }}
                        ></textarea>
                        <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>Submit Review</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default FoodDetails;
