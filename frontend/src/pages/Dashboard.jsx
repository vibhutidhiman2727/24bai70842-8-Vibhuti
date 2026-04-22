import React, { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  useEffect(() => {
    if (!token || !user) return;

    if (user.role === 'admin') {
      fetchUsers();
    } else {
      fetchProfile();
    }
  }, [token]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/auth/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users');
      if (err.response?.status === 401 || err.response?.status === 403) {
        handleLogout();
      }
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(response.data);
    } catch (err) {
      setError('Failed to fetch profile');
      if (err.response?.status === 401) {
        handleLogout();
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="container wide">
      <div className="dashboard-header">
        <h2>
          Welcome, {user.name} 
          <span className={`badge ${user.role}`}>{user.role}</span>
        </h2>
        <button className="btn-logout" onClick={handleLogout}>Logout</button>
      </div>
      
      {error && <div className="error">{error}</div>}

      {user.role === 'admin' ? (
        <div>
          <h3>Admin Dashboard - All Users</h3>
          <ul className="user-list">
            {users.map(u => (
              <li key={u._id} className="user-item">
                <div>
                  <strong>{u.name}</strong> ({u.email})
                </div>
                <span className={`badge ${u.role}`}>{u.role}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div>
          <h3>User Dashboard - Your Profile</h3>
          {profile && (
            <div style={{ marginTop: '1rem' }}>
              <p><strong>Name:</strong> {profile.name}</p>
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Account Created:</strong> {new Date(profile.createdAt).toLocaleDateString()}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
