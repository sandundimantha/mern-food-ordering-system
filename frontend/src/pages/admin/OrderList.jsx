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

    return (
        <div className="order-list-container">
            <h1>Order Management</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => (
                        <tr key={order._id}>
                            <td>{order._id}</td>
                            <td>{order.user && order.user.name}</td>
                            <td>{order.createdAt.substring(0, 10)}</td>
                            <td>${order.totalPrice}</td>
                            <td>{order.status}</td>
                            <td>
                                {order.status !== 'Delivered' && (
                                    <button onClick={() => deliverHandler(order._id)}>Mark Delivered</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default OrderList;
