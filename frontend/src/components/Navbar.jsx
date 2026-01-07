import { Link } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);

    return (
        <nav className="navbar">
            <Link to="/" className="logo">HungryHub</Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/cart">Cart ({cartItems.length})</Link>

                {user ? (
                    <>
                        <span>{user.name}</span>
                        <Link to="/profile">Profile</Link>
                        <Link to="/myorders">My Orders</Link>
                        {user.role === 'admin' && <Link to="/admin/dashboard">Dashboard</Link>}
                        <button onClick={logout} className="btn-logout" style={{ background: 'none', border: 'none', color: '#ff6b6b', cursor: 'pointer', fontSize: '1rem' }}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
