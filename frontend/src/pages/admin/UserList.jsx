import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [keyword, setKeyword] = useState('');
    const { user } = useContext(AuthContext);

    const fetchUsers = async (search = '') => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get(`http://localhost:5000/api/auth/users?keyword=${search}`, config);
            setUsers(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [user.token]);

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.delete(`http://localhost:5000/api/auth/users/${id}`, config);
                fetchUsers(keyword);
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    const toggleBlockHandler = async (u) => {
        if (window.confirm(`Are you sure you want to ${u.isBlocked ? 'Unblock' : 'Block'} this user?`)) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.put(`http://localhost:5000/api/auth/users/${u._id}`, { isBlocked: !u.isBlocked }, config);
                fetchUsers(keyword);
            } catch (error) {
                alert('Update failed');
            }
        }
    }

    const searchHandler = (e) => {
        e.preventDefault();
        fetchUsers(keyword);
    }

    return (
        <div className="user-list-container">
            <h1>User Management</h1>

            <form onSubmit={searchHandler} style={{ marginBottom: '1rem', display: 'flex', gap: '10px' }}>
                <input
                    type="text"
                    placeholder="Search users..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    style={{ marginBottom: 0 }}
                />
                <button type="submit" className="btn-primary">Search</button>
            </form>

            <table>
                <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #333' }}>
                        <th style={{ padding: '1rem' }}>Name</th>
                        <th style={{ padding: '1rem' }}>Email</th>
                        <th style={{ padding: '1rem' }}>Role</th>
                        <th style={{ padding: '1rem' }}>Status</th>
                        <th style={{ padding: '1rem' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u._id}>
                            <td>{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.role}</td>
                            <td style={{ color: u.isBlocked ? 'red' : 'green' }}>{u.isBlocked ? 'Blocked' : 'Active'}</td>
                            <td>
                                <button className="btn-secondary" style={{ marginRight: '10px', backgroundColor: u.isBlocked ? 'green' : 'orange' }} onClick={() => toggleBlockHandler(u)}>
                                    {u.isBlocked ? 'Unblock' : 'Block'}
                                </button>
                                <button className="btn-secondary" onClick={() => deleteHandler(u._id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
export default UserList;
