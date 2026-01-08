import { Link, useLocation } from 'react-router-dom';

import { useContext, useState } from 'react';

import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const location = useLocation();
    const [showDropdown, setShowDropdown] = useState(false);


    const isActive = (path) => location.pathname === path ? 'active-link' : '';


    return (
        <nav className="navbar">
            <Link to="/" className="logo">HungryHub</Link>
            <div className="nav-links">
                <Link to="/" className={isActive('/')}>Home</Link>
                <Link to="/menu" className={isActive('/menu')}>Menu</Link>
                <Link to="/cart" className={isActive('/cart')}>Cart ({cartItems.length})</Link>

                {user ? (
                    <div className="profile-dropdown-container" onClick={() => setShowDropdown(!showDropdown)}>
                        <div className={`nav-profile-link ${isActive('/profile')}`}>
                            {user.profileImage ? (
                                <img src={user.profileImage} alt="Profile" className="nav-profile-img" />
                            ) : (
                                <div className="nav-profile-placeholder">{user.name.charAt(0).toUpperCase()}</div>
                            )}
                            <span>{user.name}</span>
                        </div>
                        {showDropdown && (
                            <div className="profile-dropdown-menu">
                                <Link to="/profile" className="dropdown-item">Profile</Link>
                                <Link to="/myorders" className="dropdown-item">My Orders</Link>
                                {user.role === 'admin' && <Link to="/admin/dashboard" className="dropdown-item">Dashboard</Link>}
                                <button onClick={logout} className="dropdown-item" style={{ border: 'none', background: 'none', width: '100%', textAlign: 'left', color: '#ff6b6b' }}>Logout</button>
                            </div>
                        )}
                    </div>

                ) : (
                    <>
                        <Link to="/login" className={isActive('/login')}>Login</Link>
                        <Link to="/register" className={isActive('/register')}>Register</Link>
                    </>
                )}
            </div>

        </nav>
    );
};

export default Navbar;
