import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';

const DashboardLayout = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);         // clear login state
    navigate('/login');    // redirect to login page
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <p>Welcome, {user.username}!</p>

      {/* Navigation links for nested routes */}
      <nav style={{ marginBottom: '1rem' }}>
        <Link to="profile" style={{ marginRight: '1rem' }}>Profile</Link>
        <Link to="students">Students</Link>
      </nav>

      {/* Logout button */}
      <button onClick={handleLogout} style={{ marginBottom: '2rem' }}>
        Logout
      </button>

      {/* Nested routes render here */}
      <Outlet />
    </div>
  );
};

export default DashboardLayout;
