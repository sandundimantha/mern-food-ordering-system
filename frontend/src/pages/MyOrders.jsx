import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { Link } from 'react-router-dom';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const { user } = useContext(AuthContext);

    const fetchOrders = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
            setOrders(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, [user]);

    const cancelHandler = async (id) => {
        if (window.confirm('Are you sure you want to cancel this order?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.put(`http://localhost:5000/api/orders/${id}/cancel`, {}, config);
                fetchOrders();
                alert('Order Cancelled');
            } catch (error) {
                alert(error.response.data.message || 'Cancellation failed');
            }
        }
    };

    return (
        <div className="my-orders-container" style={{ maxWidth: '800px', margin: '4rem auto', padding: '2rem', backgroundColor: '#16213e', borderRadius: '15px' }}>
            <h1>My Orders</h1>
            {orders.length === 0 ? <p>No orders found.</p> : (
                <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '2px solid #333' }}>
                            <th style={{ padding: '1rem' }}>Order ID</th>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Total</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order._id} style={{ borderBottom: '1px solid #333' }}>
                                <td style={{ padding: '1rem' }}>{order.orderNumber || order._id}</td>
                                <td style={{ padding: '1rem' }}>{order.createdAt.substring(0, 10)}</td>
                                <td style={{ padding: '1rem' }}>${order.totalAmount}</td>
                                <td style={{ padding: '1rem', color: order.orderStatus === 'Cancelled' ? 'red' : order.orderStatus === 'Delivered' ? 'green' : 'orange' }}>
                                    {order.orderStatus}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {order.orderStatus === 'Pending' && (
                                        <button className="btn-secondary" style={{ backgroundColor: 'red' }} onClick={() => cancelHandler(order._id)}>
                                            Cancel
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default MyOrders;
