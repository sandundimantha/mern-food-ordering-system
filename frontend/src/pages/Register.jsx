import { useState, useContext } from 'react';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [error, setError] = useState('');
    const { register } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {

            await register(name, email, password, phone, address);
            navigate('/profile');
        } catch (error) {
            setError(error.response?.data?.message || 'Registration failed');
        }


    };

    return (
        <div className="register-container">
            <h2>Register</h2>
            {error && <p className="error-message" style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
            <form onSubmit={handleSubmit}>

                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" required />
                <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" required />
                <button type="submit" className="btn-primary">Register</button>
            </form>
        </div>
    );
};
export default Register;
