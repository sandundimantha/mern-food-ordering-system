import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const OrderList = () => {
    const [orders, setOrders] = useState([]);
    const { user } = useContext(AuthContext);

    const fetchOrders = async () => {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/orders', config);
        setOrders(data);
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const deliverHandler = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status: 'Delivered' }, config);
            fetchOrders();
        } catch (error) {
            alert('Update failed');
        }
    };

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this order?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5000/api/orders/${id}`, config);
                fetchOrders();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    return (
        <div className="order-list-container">
            <h1>Order Management</h1>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>User</th>
                        <th>Total</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order._id}>
                            <td>{order.orderNumber || order._id}</td>
                            <td>{order.userId && order.userId.name}</td>
                            <td>${order.totalAmount}</td>
                            <td>{order.createdAt ? order.createdAt.substring(0, 10) : ''}</td>
                            <td>{order.orderStatus}</td>
                            <td>
                                {order.orderStatus !== 'Delivered' && (
                                    <button onClick={() => deliverHandler(order._id)}>Mark Delivered</button>
                                )}
                                <button className="btn-secondary" style={{ marginLeft: '10px' }} onClick={() => deleteHandler(order._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default OrderList;
