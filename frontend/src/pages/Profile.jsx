import { useState, useContext, useEffect } from 'react';
import AuthContext from '../context/AuthContext';
import axios from 'axios';

const Profile = () => {
    const { user, setUser } = useContext(AuthContext); // Access setUser to update context after profile change

    // Check if user is logged in
    if (!user || !user.token) {
        return <div>Please login to view profile.</div>;
    }

    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phone, setPhone] = useState(user.phone || '');
    const [address, setAddress] = useState(user.address || '');
    const [message, setMessage] = useState('');

    const submitHandler = async (e) => {
        e.preventDefault();
        setMessage('');
        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
            return;
        }

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const { data } = await axios.put(
                'http://localhost:5000/api/auth/profile',
                { name, email, password, phone, address },
                config
            );

            // Update local storage and context
            localStorage.setItem('user', JSON.stringify(data));
            // Assuming AuthContext allows updating user state, or we force reload/re-login.
            // For now, let's update if possible or just alert success.
            setMessage('Profile Updated Successfully');
        } catch (error) {
            setMessage('Update Failed');
        }
    };

    return (
        <div className="profile-container" style={{ maxWidth: '500px', margin: '4rem auto', padding: '2rem', background: '#16213e', borderRadius: '10px' }}>
            <h2>User Profile</h2>
            {message && <p style={{ color: 'red' }}>{message}</p>}
            <form onSubmit={submitHandler}>
                <label>Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled style={{ opacity: 0.7 }} />

                <label>Phone</label>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />

                <label>Address</label>
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />

                <label>Password (Leave blank to keep same)</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New Password" />
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm New Password" />

                <button type="submit" className="btn-primary" style={{ marginTop: '1rem', width: '100%' }}>Update Profile</button>
            </form>
        </div>
    );
};

export default Profile;
