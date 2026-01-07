import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/auth/users', config);
                setUsers(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchUsers();
    }, [user.token]);

    return (
        <div className="user-list-container" style={{ maxWidth: '1000px', margin: '4rem auto', padding: '2rem', backgroundColor: '#16213e', borderRadius: '15px' }}>
            <h1>User Management</h1>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white' }}>
                <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #333' }}>
                        <th style={{ padding: '1rem' }}>ID</th>
                        <th style={{ padding: '1rem' }}>Name</th>
                        <th style={{ padding: '1rem' }}>Email</th>
                        <th style={{ padding: '1rem' }}>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u._id} style={{ borderBottom: '1px solid #333' }}>
                            <td style={{ padding: '1rem' }}>{u._id}</td>
                            <td style={{ padding: '1rem' }}>{u.name}</td>
                            <td style={{ padding: '1rem' }}>{u.email}</td>
                            <td style={{ padding: '1rem' }}>{u.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default UserList;
