import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <nav className="admin-nav">
                <ul>
                    <li><Link to="/admin/foods">Food Management</Link></li>
                    <li><Link to="/admin/categories">Category Management</Link></li>
                    <li><Link to="/admin/orders">Order Management</Link></li>
                    <li><Link to="/admin/users">User Management</Link></li>
                    <li><Link to="/admin/settings">Website Settings</Link></li>
                </ul>
            </nav>
        </div>
    );
};
export default AdminDashboard;
